package backtest

import (
	"context"
	"encoding/json"
	"log"
	"math"
	"sync"
	"time"

	"github.com/ieasydevops/QuantAI/quantai-backend/internal/pkg/cache"
	"github.com/ieasydevops/QuantAI/quantai-backend/internal/pkg/database"
)

// BacktestEngine 回测引擎
type BacktestEngine struct {
	postgresDB    *database.PostgresDB
	redisCache    *cache.RedisCache
	strategies    map[string]*Strategy
	mutex         sync.RWMutex
	context       context.Context
	cancel        context.CancelFunc
}

// Strategy 策略结构
type Strategy struct {
	ID          string                 `json:"id"`
	Name        string                 `json:"name"`
	Description string                 `json:"description"`
	Parameters  map[string]interface{} `json:"parameters"`
	CreatedAt   time.Time              `json:"created_at"`
	UpdatedAt   time.Time              `json:"updated_at"`
	Status      string                 `json:"status"` // active, inactive, draft
}

// BacktestResult 回测结果
type BacktestResult struct {
	ID                string    `json:"id"`
	StrategyID        string    `json:"strategy_id"`
	StartDate         time.Time `json:"start_date"`
	EndDate           time.Time `json:"end_date"`
	InitialBalance    float64   `json:"initial_balance"`
	FinalBalance      float64   `json:"final_balance"`
	TotalReturn       float64   `json:"total_return"`
	AnnualReturn      float64   `json:"annual_return"`
	MaxDrawdown       float64   `json:"max_drawdown"`
	SharpeRatio       float64   `json:"sharpe_ratio"`
	SortinoRatio      float64   `json:"sortino_ratio"`
	WinRate           float64   `json:"win_rate"`
	AvgWin            float64   `json:"avg_win"`
	AvgLoss           float64   `json:"avg_loss"`
	Trades            int       `json:"trades"`
	Positions         []Position `json:"positions"`
	EquityCurve       []EquityPoint `json:"equity_curve"`
	CreatedAt         time.Time `json:"created_at"`
}

// Position 交易头寸
type Position struct {
	ID          string    `json:"id"`
	Symbol      string    `json:"symbol"`
	Direction   string    `json:"direction"` // long, short
	EntryPrice  float64   `json:"entry_price"`
	ExitPrice   float64   `json:"exit_price"`
	Quantity    float64   `json:"quantity"`
	EntryTime   time.Time `json:"entry_time"`
	ExitTime    time.Time `json:"exit_time"`
	PnL         float64   `json:"pnl"`
	Status      string    `json:"status"` // open, closed
}

// EquityPoint 权益曲线点
type EquityPoint struct {
	Timestamp   time.Time `json:"timestamp"`
	Balance     float64   `json:"balance"`
	Drawdown    float64   `json:"drawdown"`
}

// NewBacktestEngine 创建新的回测引擎
func NewBacktestEngine(
	postgresDB *database.PostgresDB,
	redisCache *cache.RedisCache,
) *BacktestEngine {
	ctx, cancel := context.WithCancel(context.Background())

	return &BacktestEngine{
		postgresDB: postgresDB,
		redisCache: redisCache,
		strategies: make(map[string]*Strategy),
		context:    ctx,
		cancel:     cancel,
	}
}

// Start 启动回测引擎
func (be *BacktestEngine) Start() error {
	log.Println("Backtest engine started successfully")
	return nil
}

// Stop 停止回测引擎
func (be *BacktestEngine) Stop() error {
	be.cancel()
	log.Println("Backtest engine stopped successfully")
	return nil
}

// CreateStrategy 创建策略
func (be *BacktestEngine) CreateStrategy(ctx context.Context, strategy *Strategy) error {
	be.mutex.Lock()
	defer be.mutex.Unlock()

	strategy.ID = generateID()
	strategy.CreatedAt = time.Now()
	strategy.UpdatedAt = time.Now()
	strategy.Status = "draft"

	be.strategies[strategy.ID] = strategy

	// 存储到数据库
	if be.postgresDB != nil {
		if err := be.postgresDB.SaveStrategy(strategy); err != nil {
			log.Printf("Failed to save strategy to database: %v", err)
		}
	}

	log.Printf("Strategy created: %s", strategy.Name)
	return nil
}

// UpdateStrategy 更新策略
func (be *BacktestEngine) UpdateStrategy(ctx context.Context, strategy *Strategy) error {
	be.mutex.Lock()
	defer be.mutex.Unlock()

	if _, exists := be.strategies[strategy.ID]; !exists {
		return nil
	}

	strategy.UpdatedAt = time.Now()
	be.strategies[strategy.ID] = strategy

	// 更新数据库
	if be.postgresDB != nil {
		if err := be.postgresDB.UpdateStrategy(strategy); err != nil {
			log.Printf("Failed to update strategy in database: %v", err)
		}
	}

	log.Printf("Strategy updated: %s", strategy.Name)
	return nil
}

// GetStrategy 获取策略
func (be *BacktestEngine) GetStrategy(ctx context.Context, strategyID string) (*Strategy, error) {
	be.mutex.RLock()
	defer be.mutex.RUnlock()

	strategy, exists := be.strategies[strategyID]
	if !exists {
		// 从数据库加载
		if be.postgresDB != nil {
			var err error
			strategy, err = be.postgresDB.GetStrategy(strategyID)
			if err != nil {
				return nil, err
			}
			if strategy != nil {
				be.strategies[strategyID] = strategy
			}
		}
	}

	return strategy, nil
}

// ListStrategies 列出策略
func (be *BacktestEngine) ListStrategies(ctx context.Context, filters map[string]interface{}) ([]*Strategy, error) {
	be.mutex.RLock()
	defer be.mutex.RUnlock()

	var result []*Strategy
	for _, strategy := range be.strategies {
		result = append(result, strategy)
	}

	// 如果内存中没有，从数据库加载
	if len(result) == 0 && be.postgresDB != nil {
		var err error
		result, err = be.postgresDB.ListStrategies(filters)
		if err != nil {
			return nil, err
		}
		// 缓存到内存
		for _, strategy := range result {
			be.strategies[strategy.ID] = strategy
		}
	}

	return result, nil
}

// DeleteStrategy 删除策略
func (be *BacktestEngine) DeleteStrategy(ctx context.Context, strategyID string) error {
	be.mutex.Lock()
	defer be.mutex.Unlock()

	delete(be.strategies, strategyID)

	// 从数据库删除
	if be.postgresDB != nil {
		if err := be.postgresDB.DeleteStrategy(strategyID); err != nil {
			log.Printf("Failed to delete strategy from database: %v", err)
		}
	}

	log.Printf("Strategy deleted: %s", strategyID)
	return nil
}

// RunBacktest 运行回测
func (be *BacktestEngine) RunBacktest(ctx context.Context, strategyID string, params map[string]interface{}) (*BacktestResult, error) {
	// 获取策略
	strategy, err := be.GetStrategy(ctx, strategyID)
	if err != nil {
		return nil, err
	}

	// 解析回测参数
	startDate, _ := params["start_date"].(time.Time)
	endDate, _ := params["end_date"].(time.Time)
	initialBalance, _ := params["initial_balance"].(float64)
	if initialBalance <= 0 {
		initialBalance = 1000000
	}

	log.Printf("Starting backtest for strategy: %s (from %s to %s)", strategy.Name, startDate, endDate)

	// 初始化回测结果
	result := &BacktestResult{
		ID:             generateID(),
		StrategyID:     strategyID,
		StartDate:      startDate,
		EndDate:        endDate,
		InitialBalance: initialBalance,
		FinalBalance:   initialBalance,
		Positions:      []Position{},
		EquityCurve:    []EquityPoint{},
		CreatedAt:      time.Now(),
	}

	// 模拟回测过程
	// 这里应该根据策略逻辑和历史数据进行实际回测
	// 为了演示，我们使用模拟数据
	result = be.simulateBacktest(result, strategy)

	// 计算性能指标
	be.calculateMetrics(result)

	// 存储回测结果
	if be.postgresDB != nil {
		if err := be.postgresDB.SaveBacktestResult(result); err != nil {
			log.Printf("Failed to save backtest result to database: %v", err)
		}
	}

	// 缓存到Redis
	if be.redisCache != nil {
		key := "backtest:" + result.ID
		resultJSON, _ := json.Marshal(result)
		be.redisCache.Set(key, string(resultJSON), 24*time.Hour)
	}

	log.Printf("Backtest completed for strategy: %s, total return: %.2f%%", strategy.Name, result.TotalReturn*100)
	return result, nil
}

// simulateBacktest 模拟回测过程
func (be *BacktestEngine) simulateBacktest(result *BacktestResult, strategy *Strategy) *BacktestResult {
	// 模拟数据 - 实际实现中应该使用真实历史数据
	currentBalance := result.InitialBalance
	currentDate := result.StartDate
	endDate := result.EndDate

	var maxBalance float64 = currentBalance
	var maxDrawdown float64 = 0

	// 生成模拟交易
	tradeCount := 0
	winCount := 0
	totalWin := 0.0
	totalLoss := 0.0

	for currentDate.Before(endDate) {
		// 模拟价格波动
		priceChange := (randFloat(-0.02, 0.02))
		newBalance := currentBalance * (1 + priceChange)
		currentBalance = newBalance

		// 更新最大余额和计算回撤
		if currentBalance > maxBalance {
			maxBalance = currentBalance
		}
		currentDrawdown := (maxBalance - currentBalance) / maxBalance
		if currentDrawdown > maxDrawdown {
			maxDrawdown = currentDrawdown
		}

		// 每5天模拟一次交易
		if tradeCount%5 == 0 {
			tradeCount++
			position := Position{
				ID:          generateID(),
				Symbol:      "AAPL",
				Direction:   "long",
				EntryPrice:  150.0 + randFloat(-10, 10),
				ExitPrice:   150.0 + randFloat(-10, 10),
				Quantity:    100,
				EntryTime:   currentDate,
				ExitTime:    currentDate.Add(24 * time.Hour),
				PnL:         (150.0 + randFloat(-10, 10)) - (150.0 + randFloat(-10, 10)),
				Status:      "closed",
			}

			result.Positions = append(result.Positions, position)

			if position.PnL > 0 {
				winCount++
				totalWin += position.PnL
			} else {
				totalLoss += position.PnL
			}
		}

		// 更新权益曲线
		result.EquityCurve = append(result.EquityCurve, EquityPoint{
			Timestamp: currentDate,
			Balance:   currentBalance,
			Drawdown:  maxDrawdown,
		})

		currentDate = currentDate.Add(24 * time.Hour)
	}

	result.FinalBalance = currentBalance
	result.Trades = tradeCount
	result.MaxDrawdown = maxDrawdown

	// 计算胜率和平均盈亏
	if tradeCount > 0 {
		result.WinRate = float64(winCount) / float64(tradeCount)
		if winCount > 0 {
			result.AvgWin = totalWin / float64(winCount)
		}
		if tradeCount-winCount > 0 {
			result.AvgLoss = totalLoss / float64(tradeCount-winCount)
		}
	}

	return result
}

// calculateMetrics 计算性能指标
func (be *BacktestEngine) calculateMetrics(result *BacktestResult) {
	// 计算总收益率
	result.TotalReturn = (result.FinalBalance - result.InitialBalance) / result.InitialBalance

	// 计算年化收益率
	duration := result.EndDate.Sub(result.StartDate).Hours() / (24 * 365)
	if duration > 0 {
		result.AnnualReturn = math.Pow(1+result.TotalReturn, 1/duration) - 1
	}

	// 计算夏普比率（假设无风险利率为2%）
	// 这里简化计算，实际应该使用每日收益率的标准差
	riskFreeRate := 0.02
	excessReturn := result.AnnualReturn - riskFreeRate
	if excessReturn > 0 {
		// 假设波动率为20%
		result.SharpeRatio = excessReturn / 0.2
	}

	// 计算索提诺比率
	// 这里简化计算，实际应该使用下行波动率
	result.SortinoRatio = excessReturn / 0.15
}

// GetBacktestResult 获取回测结果
func (be *BacktestEngine) GetBacktestResult(ctx context.Context, resultID string) (*BacktestResult, error) {
	// 从缓存获取
	if be.redisCache != nil {
		key := "backtest:" + resultID
		resultJSON, err := be.redisCache.Get(key)
		if err == nil && resultJSON != "" {
			var result BacktestResult
			if json.Unmarshal([]byte(resultJSON), &result) == nil {
				return &result, nil
			}
		}
	}

	// 从数据库获取
	if be.postgresDB != nil {
		result, err := be.postgresDB.GetBacktestResult(resultID)
		if err == nil && result != nil {
			// 缓存到Redis
			if be.redisCache != nil {
				key := "backtest:" + resultID
				resultJSON, _ := json.Marshal(result)
				be.redisCache.Set(key, string(resultJSON), 24*time.Hour)
			}
			return result, nil
		}
	}

	return nil, nil
}

// ListBacktestResults 列出回测结果
func (be *BacktestEngine) ListBacktestResults(ctx context.Context, strategyID string) ([]*BacktestResult, error) {
	if be.postgresDB != nil {
		results, err := be.postgresDB.ListBacktestResults(strategyID)
		if err == nil {
			return results, nil
		}
	}

	return []*BacktestResult{}, nil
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

// randFloat 生成随机浮点数
func randFloat(min, max float64) float64 {
	return min + (max-min)*float64(time.Now().UnixNano()%1000)/1000
}
