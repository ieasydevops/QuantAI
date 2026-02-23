package impl

import (
	"context"
	"encoding/json"
	"log"
	"sync"
	"time"

	"github.com/ieasydevops/QuantAI/quantai-backend/internal/pkg/cache"
	"github.com/ieasydevops/QuantAI/quantai-backend/internal/pkg/kafka"
	"github.com/ieasydevops/QuantAI/quantai-backend/pkg/plugin"
)

// SignalEngine 信号引擎
type SignalEngine struct {
	pluginManager   *plugin.PluginManager
	modelManager    *ModelManager
	redisCache      *cache.RedisCache
	kafkaProducer   *kafka.KafkaProducer
	kafkaConsumer   *kafka.KafkaConsumer
	signals         map[string][]Signal
	mutex           sync.RWMutex
	context         context.Context
	cancel          context.CancelFunc
	websocketHub    *WebSocketHub
}

// Signal 信号结构
type Signal struct {
	ID          string                 `json:"id"`
	Type        string                 `json:"type"`                 // zhuan, kong, duo, qi, bian
	Symbol      string                 `json:"symbol"`               // 相关标的
	Confidence  float64                `json:"confidence"`           // 置信度
	Description string                 `json:"description"`          // 描述
	Indicators  map[string]interface{} `json:"indicators"`           // 技术指标
	Timestamp   int64                  `json:"timestamp"`            // 时间戳
	Source      string                 `json:"source"`              // 信号来源
	Priority    string                 `json:"priority"`            // high, medium, low
	Status      string                 `json:"status"`              // active, expired, confirmed
}

// NewSignalEngine 创建新的信号引擎
func NewSignalEngine(
	pluginManager *plugin.PluginManager,
	modelManager *ModelManager,
	redisCache *cache.RedisCache,
	kafkaProducer *kafka.KafkaProducer,
	kafkaConsumer *kafka.KafkaConsumer,
) *SignalEngine {
	ctx, cancel := context.WithCancel(context.Background())

	return &SignalEngine{
		pluginManager:   pluginManager,
		modelManager:    modelManager,
		redisCache:      redisCache,
		kafkaProducer:   kafkaProducer,
		kafkaConsumer:   kafkaConsumer,
		signals:         make(map[string][]Signal),
		context:         ctx,
		cancel:          cancel,
		websocketHub:    NewWebSocketHub(),
	}
}

// Start 启动信号引擎
func (se *SignalEngine) Start() error {
	// 启动WebSocket Hub
	go se.websocketHub.Run()

	// 启动Kafka消费者
	go se.consumeKafkaMessages()

	// 启动信号清理器
	go se.cleanupExpiredSignals()

	log.Println("Signal engine started successfully")
	return nil
}

// Stop 停止信号引擎
func (se *SignalEngine) Stop() error {
	se.cancel()

	// 停止WebSocket Hub
	se.websocketHub.Stop()

	log.Println("Signal engine stopped successfully")
	return nil
}

// GenerateSignal 生成信号
func (se *SignalEngine) GenerateSignal(ctx context.Context, pluginName string, input *plugin.PluginInput) (*Signal, error) {
	// 执行插件
	output, err := se.pluginManager.ExecutePlugin(ctx, pluginName, input)
	if err != nil {
		return nil, err
	}

	// 解析插件输出
	result, ok := output.Result.(map[string]interface{})
	if !ok {
		return nil, err
	}

	// 生成信号
	signals := result["signals"].([]map[string]interface{})
	if len(signals) == 0 {
		return nil, nil
	}

	// 处理第一个信号
	signalData := signals[0]
	signal := Signal{
		ID:          generateID(),
		Type:        signalData["type"].(string),
		Confidence:  signalData["confidence"].(float64),
		Description: signalData["description"].(string),
		Timestamp:   signalData["timestamp"].(int64),
		Source:      pluginName,
		Priority:    se.calculatePriority(signalData["confidence"].(float64)),
		Status:      "active",
	}

	// 添加技术指标
	if indicators, exists := result["indicators"]; exists {
		signal.Indicators = indicators.(map[string]interface{})
	}

	// 存储信号
	se.storeSignal(&signal)

	// 分发信号
	se.distributeSignal(&signal)

	return &signal, nil
}

// GetSignals 获取信号列表
func (se *SignalEngine) GetSignals(ctx context.Context, filters map[string]interface{}) ([]Signal, error) {
	se.mutex.RLock()
	defer se.mutex.RUnlock()

	var result []Signal
	for _, signals := range se.signals {
		result = append(result, signals...)
	}

	// 应用过滤器
	result = se.applyFilters(result, filters)

	return result, nil
}

// GetSignalByID 根据ID获取信号
func (se *SignalEngine) GetSignalByID(ctx context.Context, id string) (*Signal, error) {
	se.mutex.RLock()
	defer se.mutex.RUnlock()

	for _, signals := range se.signals {
		for _, signal := range signals {
			if signal.ID == id {
				return &signal, nil
			}
		}
	}

	return nil, nil
}

// storeSignal 存储信号
func (se *SignalEngine) storeSignal(signal *Signal) {
	se.mutex.Lock()
	defer se.mutex.Unlock()

	// 按类型存储信号
	se.signals[signal.Type] = append(se.signals[signal.Type], *signal)

	// 限制每个类型的信号数量
	if len(se.signals[signal.Type]) > 100 {
		se.signals[signal.Type] = se.signals[signal.Type][len(se.signals[signal.Type])-100:]
	}

	// 缓存到Redis
	if se.redisCache != nil {
		signalJSON, err := json.Marshal(signal)
		if err == nil {
			key := "signal:" + signal.ID
			se.redisCache.Set(key, string(signalJSON), 24*time.Hour)
		}
	}
}

// distributeSignal 分发信号
func (se *SignalEngine) distributeSignal(signal *Signal) {
	// 发送到Kafka
	if se.kafkaProducer != nil {
		if err := se.kafkaProducer.Send(signal); err != nil {
			log.Printf("Failed to send signal to Kafka: %v", err)
		}
	}

	// 广播到WebSocket
	if se.websocketHub != nil {
		se.websocketHub.Broadcast(signal)
	}

	log.Printf("Signal distributed: %s - %s (confidence: %.2f)", signal.Type, signal.Description, signal.Confidence)
}

// applyFilters 应用过滤器
func (se *SignalEngine) applyFilters(signals []Signal, filters map[string]interface{}) []Signal {
	var result []Signal

	for _, signal := range signals {
		match := true

		// 按类型过滤
		if signalType, exists := filters["type"]; exists {
			if signal.Type != signalType {
				match = false
			}
		}

		// 按优先级过滤
		if priority, exists := filters["priority"]; exists {
			if signal.Priority != priority {
				match = false
			}
		}

		// 按状态过滤
		if status, exists := filters["status"]; exists {
			if signal.Status != status {
				match = false
			}
		}

		// 按时间范围过滤
		if startTime, exists := filters["start_time"]; exists {
			if signal.Timestamp < startTime.(int64) {
				match = false
			}
		}

		if endTime, exists := filters["end_time"]; exists {
			if signal.Timestamp > endTime.(int64) {
				match = false
			}
		}

		if match {
			result = append(result, signal)
		}
	}

	return result
}

// cleanupExpiredSignals 清理过期信号
func (se *SignalEngine) cleanupExpiredSignals() {
	ticker := time.NewTicker(1 * time.Hour)
	defer ticker.Stop()

	for {
		select {
		case <-ticker.C:
			se.mutex.Lock()
			for signalType, signals := range se.signals {
				var activeSignals []Signal
				for _, signal := range signals {
					// 检查信号是否过期（24小时）
					if time.Now().Unix()-signal.Timestamp < 24*3600 {
						activeSignals = append(activeSignals, signal)
					} else {
						signal.Status = "expired"
						activeSignals = append(activeSignals, signal)
					}
				}
				se.signals[signalType] = activeSignals
			}
			se.mutex.Unlock()
		case <-se.context.Done():
			return
		}
	}
}

// consumeKafkaMessages 消费Kafka消息
func (se *SignalEngine) consumeKafkaMessages() {
	for {
		select {
		case <-se.context.Done():
			return
		default:
			if se.kafkaConsumer != nil {
				message, err := se.kafkaConsumer.ReadJSON(&Signal{})
				if err != nil {
					log.Printf("Failed to read Kafka message: %v", err)
					continue
				}

				signal, ok := message.(*Signal)
				if ok {
					se.storeSignal(signal)
					se.websocketHub.Broadcast(signal)
				}
			}
		}
	}
}

// generateID 生成唯一ID
func generateID() string {
	return time.Now().Format("20060102150405") + "-" + randomString(8)
}

// randomString 生成随机字符串
func randomString(length int) string {
	const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
	result := make([]byte, length)
	for i := range result {
		result[i] = charset[time.Now().UnixNano()%int64(len(charset))]
		time.Sleep(1 * time.Nanosecond)
	}
	return string(result)
}

// calculatePriority 计算信号优先级
func (se *SignalEngine) calculatePriority(confidence float64) string {
	if confidence >= 0.8 {
		return "high"
	} else if confidence >= 0.5 {
		return "medium"
	} else {
		return "low"
	}
}
