package interfaces

import (
	"context"
)

// LLMService 大模型服务接口
type LLMService interface {
	// Chat 聊天完成
	Chat(ctx context.Context, messages []Message) (*ChatResponse, error)

	// Complete 文本完成
	Complete(ctx context.Context, prompt string) (*CompleteResponse, error)

	// Embedding 生成文本嵌入
	Embedding(ctx context.Context, text string) (*EmbeddingResponse, error)

	// AnalyzeMarket 分析市场数据
	AnalyzeMarket(ctx context.Context, marketData map[string]interface{}) (*MarketAnalysisResponse, error)

	// RecognizePattern 识别市场模式
	RecognizePattern(ctx context.Context, data map[string]interface{}) (*PatternRecognitionResponse, error)

	// GenerateStrategy 生成交易策略
	GenerateStrategy(ctx context.Context, params map[string]interface{}) (*StrategyGenerationResponse, error)

	// HealthCheck 健康检查
	HealthCheck(ctx context.Context) (bool, error)
}

// Message 聊天消息
type Message struct {
	Role    string `json:"role"`    // system, user, assistant
	Content string `json:"content"` // 消息内容
}

// ChatResponse 聊天响应
type ChatResponse struct {
	Content   string  `json:"content"`   // 响应内容
	FinishReason string `json:"finish_reason"` // 完成原因
	Usage     Usage   `json:"usage"`     //  usage
}

// CompleteResponse 文本完成响应
type CompleteResponse struct {
	Text      string `json:"text"`      // 完成文本
	FinishReason string `json:"finish_reason"` // 完成原因
	Usage     Usage   `json:"usage"`     //  usage
}

// EmbeddingResponse 嵌入响应
type EmbeddingResponse struct {
	Embedding []float64 `json:"embedding"` // 嵌入向量
	Usage     Usage     `json:"usage"`     //  usage
}

// Usage 使用情况
type Usage struct {
	PromptTokens     int `json:"prompt_tokens"`     // 提示词令牌数
	CompletionTokens int `json:"completion_tokens"` // 完成令牌数
	TotalTokens      int `json:"total_tokens"`      // 总令牌数
}

// MarketAnalysisResponse 市场分析响应
type MarketAnalysisResponse struct {
	Analysis    string             `json:"analysis"`    // 分析结果
	Trend       string             `json:"trend"`       // 趋势判断
	Confidence  float64            `json:"confidence"`  // 置信度
	Recommendations []string           `json:"recommendations"` // 建议
	RiskLevel   string             `json:"risk_level"` // 风险等级
}

// PatternRecognitionResponse 模式识别响应
type PatternRecognitionResponse struct {
	Patterns    []Pattern           `json:"patterns"`    // 识别到的模式
	Confidence  float64             `json:"confidence"`  // 置信度
	Description string              `json:"description"` // 描述
}

// Pattern 市场模式
type Pattern struct {
	Name        string  `json:"name"`        // 模式名称
	Description string  `json:"description"` // 模式描述
	Confidence  float64 `json:"confidence"`  // 置信度
	StartTime   int64   `json:"start_time"` // 开始时间
	EndTime     int64   `json:"end_time"`   // 结束时间
}

// StrategyGenerationResponse 策略生成响应
type StrategyGenerationResponse struct {
	Strategy    string             `json:"strategy"`    // 策略描述
	Parameters  map[string]interface{} `json:"parameters"`  // 策略参数
	BacktestResult *BacktestResult      `json:"backtest_result"` // 回测结果
	RiskLevel   string             `json:"risk_level"` // 风险等级
}

// BacktestResult 回测结果
type BacktestResult struct {
	ReturnRate  float64 `json:"return_rate"`  // 收益率
	MaxDrawdown float64 `json:"max_drawdown"` // 最大回撤
	SharpeRatio float64 `json:"sharpe_ratio"` // 夏普比率
	WinRate     float64 `json:"win_rate"`     // 胜率
	Trades      int     `json:"trades"`      // 交易次数
}
