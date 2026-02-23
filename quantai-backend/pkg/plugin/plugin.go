package plugin

import (
	"context"
)

// PluginInterface 插件接口定义
type PluginInterface interface {
	// Name 获取插件名称
	Name() string

	// Version 获取插件版本
	Version() string

	// Description 获取插件描述
	Description() string

	// Initialize 初始化插件
	Initialize(ctx context.Context, config map[string]interface{}) error

	// Process 处理数据并返回结果
	Process(ctx context.Context, input *PluginInput) (*PluginOutput, error)

	// HealthCheck 健康检查
	HealthCheck(ctx context.Context) (bool, error)

	// Destroy 销毁插件
	Destroy(ctx context.Context)

	// GetConfigurableParams 获取可配置参数列表
	GetConfigurableParams() []ConfigParam
}

// PluginInput 插件输入数据
type PluginInput struct {
	// 数据类型
	DataType string `json:"data_type"`

	// 原始数据
	Data interface{} `json:"data"`

	// 插件参数
	Parameters map[string]interface{} `json:"parameters"`

	// 上下文信息
	Context map[string]interface{} `json:"context"`
}

// PluginOutput 插件输出结果
type PluginOutput struct {
	// 结果状态
	Status string `json:"status"` // success, error, warning

	// 结果数据
	Result interface{} `json:"result"`

	// 错误信息
	Error string `json:"error,omitempty"`

	// 警告信息
	Warning string `json:"warning,omitempty"`

	// 置信度
	Confidence float64 `json:"confidence,omitempty"`

	// 执行时间（毫秒）
	ExecutionTime int64 `json:"execution_time,omitempty"`
}

// ConfigParam 可配置参数
type ConfigParam struct {
	// 参数名称
	Name string `json:"name"`

	// 参数类型
	Type string `json:"type"` // string, number, boolean, array, object

	// 参数默认值
	Default interface{} `json:"default,omitempty"`

	// 参数描述
	Description string `json:"description"`

	// 是否必填
	Required bool `json:"required"`

	// 可选值（如果是枚举类型）
	Options []interface{} `json:"options,omitempty"`
}

// PluginInfo 插件信息
type PluginInfo struct {
	// 插件名称
	Name string `json:"name"`

	// 插件版本
	Version string `json:"version"`

	// 插件描述
	Description string `json:"description"`

	// 插件类型
	Type string `json:"type"`

	// 可配置参数
	ConfigurableParams []ConfigParam `json:"configurable_params"`

	// 健康状态
	Healthy bool `json:"healthy"`

	// 最后更新时间
	LastUpdated string `json:"last_updated"`
}
