package impl

import (
	"context"
	"fmt"
	"log"

	"github.com/ieasydevops/QuantAI/quantai-backend/internal/service/interfaces"
)

// ModelManager 模型管理器
type ModelManager struct {
	models map[string]interfaces.LLMService
	defaultModel string
}

// NewModelManager 创建新的模型管理器
func NewModelManager() *ModelManager {
	return &ModelManager{
		models: make(map[string]interfaces.LLMService),
		defaultModel: "openai",
	}
}

// RegisterModel 注册模型服务
func (mm *ModelManager) RegisterModel(name string, service interfaces.LLMService) {
	mm.models[name] = service
	log.Printf("Model %s registered successfully", name)
}

// GetModel 获取模型服务
func (mm *ModelManager) GetModel(name string) (interfaces.LLMService, error) {
	model, exists := mm.models[name]
	if !exists {
		return nil, fmt.Errorf("model %s not found", name)
	}

	return model, nil
}

// GetDefaultModel 获取默认模型服务
func (mm *ModelManager) GetDefaultModel() (interfaces.LLMService, error) {
	return mm.GetModel(mm.defaultModel)
}

// SetDefaultModel 设置默认模型
func (mm *ModelManager) SetDefaultModel(name string) error {
	_, exists := mm.models[name]
	if !exists {
		return fmt.Errorf("model %s not found", name)
	}

	mm.defaultModel = name
	log.Printf("Default model set to %s", name)
	return nil
}

// ListModels 列出所有模型
func (mm *ModelManager) ListModels() []string {
	var modelNames []string
	for name := range mm.models {
		modelNames = append(modelNames, name)
	}

	return modelNames
}

// HealthCheck 健康检查
func (mm *ModelManager) HealthCheck(ctx context.Context) map[string]bool {
	results := make(map[string]bool)

	for name, model := range mm.models {
		healthy, err := model.HealthCheck(ctx)
		if err != nil {
			log.Printf("Health check failed for model %s: %v", name, err)
			results[name] = false
			continue
		}

		results[name] = healthy
		if healthy {
			log.Printf("Model %s is healthy", name)
		} else {
			log.Printf("Model %s is unhealthy", name)
		}
	}

	return results
}

// Chat 聊天完成（使用默认模型）
func (mm *ModelManager) Chat(ctx context.Context, messages []interfaces.Message) (*interfaces.ChatResponse, error) {
	model, err := mm.GetDefaultModel()
	if err != nil {
		return nil, err
	}

	return model.Chat(ctx, messages)
}

// ChatWithModel 聊天完成（使用指定模型）
func (mm *ModelManager) ChatWithModel(ctx context.Context, modelName string, messages []interfaces.Message) (*interfaces.ChatResponse, error) {
	model, err := mm.GetModel(modelName)
	if err != nil {
		return nil, err
	}

	return model.Chat(ctx, messages)
}

// Complete 文本完成（使用默认模型）
func (mm *ModelManager) Complete(ctx context.Context, prompt string) (*interfaces.CompleteResponse, error) {
	model, err := mm.GetDefaultModel()
	if err != nil {
		return nil, err
	}

	return model.Complete(ctx, prompt)
}

// CompleteWithModel 文本完成（使用指定模型）
func (mm *ModelManager) CompleteWithModel(ctx context.Context, modelName string, prompt string) (*interfaces.CompleteResponse, error) {
	model, err := mm.GetModel(modelName)
	if err != nil {
		return nil, err
	}

	return model.Complete(ctx, prompt)
}

// AnalyzeMarket 分析市场数据（使用默认模型）
func (mm *ModelManager) AnalyzeMarket(ctx context.Context, marketData map[string]interface{}) (*interfaces.MarketAnalysisResponse, error) {
	model, err := mm.GetDefaultModel()
	if err != nil {
		return nil, err
	}

	return model.AnalyzeMarket(ctx, marketData)
}

// RecognizePattern 识别市场模式（使用默认模型）
func (mm *ModelManager) RecognizePattern(ctx context.Context, data map[string]interface{}) (*interfaces.PatternRecognitionResponse, error) {
	model, err := mm.GetDefaultModel()
	if err != nil {
		return nil, err
	}

	return model.RecognizePattern(ctx, data)
}

// GenerateStrategy 生成交易策略（使用默认模型）
func (mm *ModelManager) GenerateStrategy(ctx context.Context, params map[string]interface{}) (*interfaces.StrategyGenerationResponse, error) {
	model, err := mm.GetDefaultModel()
	if err != nil {
		return nil, err
	}

	return model.GenerateStrategy(ctx, params)
}
