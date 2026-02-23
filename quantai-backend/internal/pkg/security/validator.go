package security

import (
	"regexp"
	"strings"
)

// Validator 验证器
type Validator struct {
	patterns map[string]*regexp.Regexp
}

// NewValidator 创建新的验证器
func NewValidator() *Validator {
	return &Validator{
		patterns: map[string]*regexp.Regexp{
			"email":    regexp.MustCompile(`^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$`),
			"username": regexp.MustCompile(`^[a-zA-Z0-9_-]{3,20}$`),
			"password": regexp.MustCompile(`^.{8,}$`),
			"url":      regexp.MustCompile(`^(http|https):\/\/[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/[^\s]*)?$`),
			"ip":       regexp.MustCompile(`^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$`),
		},
	}
}

// ValidateEmail 验证邮箱
func (v *Validator) ValidateEmail(email string) bool {
	return v.patterns["email"].MatchString(email)
}

// ValidateUsername 验证用户名
func (v *Validator) ValidateUsername(username string) bool {
	return v.patterns["username"].MatchString(username)
}

// ValidatePassword 验证密码
func (v *Validator) ValidatePassword(password string) bool {
	return v.patterns["password"].MatchString(password)
}

// ValidateURL 验证URL
func (v *Validator) ValidateURL(url string) bool {
	return v.patterns["url"].MatchString(url)
}

// ValidateIP 验证IP地址
func (v *Validator) ValidateIP(ip string) bool {
	return v.patterns["ip"].MatchString(ip)
}

// SanitizeInput 清理输入，防止SQL注入和XSS
func (v *Validator) SanitizeInput(input string) string {
	// 移除SQL注入相关字符
	sanitized := strings.ReplaceAll(input, "'", "''")
	sanitized = strings.ReplaceAll(sanitized, "\"", "\\\"")
	sanitized = strings.ReplaceAll(sanitized, ";", "")
	sanitized = strings.ReplaceAll(sanitized, "--", "")
	sanitized = strings.ReplaceAll(sanitized, "/*", "")
	sanitized = strings.ReplaceAll(sanitized, "*/", "")

	// 移除XSS相关字符
	sanitized = strings.ReplaceAll(sanitized, "<", "&lt;")
	sanitized = strings.ReplaceAll(sanitized, ">", "&gt;")
	sanitized = strings.ReplaceAll(sanitized, "&", "&amp;")
	sanitized = strings.ReplaceAll(sanitized, "\"", "&quot;")
	sanitized = strings.ReplaceAll(sanitized, "'", "&#39;")

	return sanitized
}

// ValidateJSON 验证JSON格式
func (v *Validator) ValidateJSON(json string) bool {
	// 简单的JSON格式验证
	json = strings.TrimSpace(json)
	if len(json) < 2 {
		return false
	}
	if json[0] != '{' || json[len(json)-1] != '}' {
		if json[0] != '[' || json[len(json)-1] != ']' {
			return false
		}
	}
	return true
}

// ValidateNumber 验证数字
func (v *Validator) ValidateNumber(input string) bool {
	for _, char := range input {
		if (char < '0' || char > '9') && char != '.' && char != '-' {
			return false
		}
	}
	return true
}

// ValidateAlphanumeric 验证字母数字
func (v *Validator) ValidateAlphanumeric(input string) bool {
	for _, char := range input {
		if (char < 'a' || char > 'z') && (char < 'A' || char > 'Z') && (char < '0' || char > '9') {
			return false
		}
	}
	return true
}
