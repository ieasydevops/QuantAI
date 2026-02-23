package logger

import (
	"os"
	"time"

	"github.com/sirupsen/logrus"
)

// Logger 日志管理器
type Logger struct {
	log *logrus.Logger
}

// NewLogger 创建新的日志管理器
func NewLogger() *Logger {
	log := logrus.New()

	// 设置输出
	log.SetOutput(os.Stdout)

	// 设置日志格式
	log.SetFormatter(&logrus.TextFormatter{
		FullTimestamp:   true,
		TimestampFormat: time.RFC3339,
		DisableColors:   false,
		ForceColors:     true,
	})

	return &Logger{
		log: log,
	}
}

// SetLevel 设置日志级别
func (l *Logger) SetLevel(level string) {
	switch level {
	case "debug":
		l.log.SetLevel(logrus.DebugLevel)
	case "info":
		l.log.SetLevel(logrus.InfoLevel)
	case "warn":
		l.log.SetLevel(logrus.WarnLevel)
	case "error":
		l.log.SetLevel(logrus.ErrorLevel)
	default:
		l.log.SetLevel(logrus.InfoLevel)
	}
}

// Debug 调试日志
func (l *Logger) Debug(args ...interface{}) {
	l.log.Debug(args...)
}

// Debugf 格式化调试日志
func (l *Logger) Debugf(format string, args ...interface{}) {
	l.log.Debugf(format, args...)
}

// Info 信息日志
func (l *Logger) Info(args ...interface{}) {
	l.log.Info(args...)
}

// Infof 格式化信息日志
func (l *Logger) Infof(format string, args ...interface{}) {
	l.log.Infof(format, args...)
}

// Warn 警告日志
func (l *Logger) Warn(args ...interface{}) {
	l.log.Warn(args...)
}

// Warnf 格式化警告日志
func (l *Logger) Warnf(format string, args ...interface{}) {
	l.log.Warnf(format, args...)
}

// Error 错误日志
func (l *Logger) Error(args ...interface{}) {
	l.log.Error(args...)
}

// Errorf 格式化错误日志
func (l *Logger) Errorf(format string, args ...interface{}) {
	l.log.Errorf(format, args...)
}

// Fatal 致命错误日志
func (l *Logger) Fatal(args ...interface{}) {
	l.log.Fatal(args...)
}

// Fatalf 格式化致命错误日志
func (l *Logger) Fatalf(format string, args ...interface{}) {
	l.log.Fatalf(format, args...)
}

// WithFields 添加字段
func (l *Logger) WithFields(fields map[string]interface{}) *logrus.Entry {
	return l.log.WithFields(logrus.Fields(fields))
}
