package config

import (
	"errors"
	"os"
	"strconv"
)

// Config 应用配置结构体
type Config struct {
	// 基本配置
	Environment string
	Port        int

	// 数据库配置
	DatabaseURL string

	// Redis配置
	RedisURL string

	// Kafka配置
	KafkaBrokers string

	// 插件配置
	PluginDir string

	// 大模型配置
	LLMAPIKey     string
	LLMBaseURL    string
	LLMModelName  string

	// JWT配置
	JWTSecret string
	JWTExpiry int
}

// LoadConfig 加载配置
func LoadConfig() (*Config, error) {
	port, err := strconv.Atoi(getEnv("PORT", "8080"))
	if err != nil {
		return nil, errors.New("invalid PORT")
	}

	jwtExpiry, err := strconv.Atoi(getEnv("JWT_EXPIRY", "86400"))
	if err != nil {
		return nil, errors.New("invalid JWT_EXPIRY")
	}

	return &Config{
		Environment:  getEnv("ENVIRONMENT", "development"),
		Port:         port,
		DatabaseURL:  getEnv("DATABASE_URL", "postgres://postgres:postgres@localhost:5432/quantai?sslmode=disable"),
		RedisURL:     getEnv("REDIS_URL", "redis://localhost:6379/0"),
		KafkaBrokers: getEnv("KAFKA_BROKERS", "localhost:9092"),
		PluginDir:    getEnv("PLUGIN_DIR", "./plugins"),
		LLMAPIKey:    getEnv("LLM_API_KEY", ""),
		LLMBaseURL:   getEnv("LLM_BASE_URL", "https://api.openai.com/v1"),
		LLMModelName: getEnv("LLM_MODEL_NAME", "gpt-4"),
		JWTSecret:    getEnv("JWT_SECRET", "your-secret-key"),
		JWTExpiry:    jwtExpiry,
	}, nil
}

// getEnv 获取环境变量，如果不存在则返回默认值
func getEnv(key, defaultValue string) string {
	if value, exists := os.LookupEnv(key); exists {
		return value
	}
	return defaultValue
}
