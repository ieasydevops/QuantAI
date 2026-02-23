package security

import (
	"fmt"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/ulule/limiter/v3"
	"github.com/ulule/limiter/v3/drivers/store/memory"
)

// SecurityMiddleware 安全中间件
type SecurityMiddleware struct {
	authService *AuthService
	validator   *Validator
	limiter     *limiter.Limiter
}

// NewSecurityMiddleware 创建新的安全中间件
func NewSecurityMiddleware(authService *AuthService) *SecurityMiddleware {
	// 创建内存存储的速率限制器
	store := memory.NewStore()
	limiterIns := limiter.New(store, limiter.WithRate(limiter.Rate{Period: 1 * time.Minute, Limit: 60}))

	return &SecurityMiddleware{
		authService: authService,
		validator:   NewValidator(),
		limiter:     limiterIns,
	}
}

// CORS 跨域资源共享中间件
func (m *SecurityMiddleware) CORS() gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Header("Access-Control-Allow-Origin", "*")
		c.Header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		c.Header("Access-Control-Allow-Headers", "Origin, Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization")
		c.Header("Access-Control-Expose-Headers", "Content-Length")
		c.Header("Access-Control-Allow-Credentials", "true")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(http.StatusNoContent)
			return
		}

		c.Next()
	}
}

// RateLimit 速率限制中间件
func (m *SecurityMiddleware) RateLimit() gin.HandlerFunc {
	return func(c *gin.Context) {
		ip := c.ClientIP()
		limiterCtx, err := m.limiter.Get(c, ip)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Internal server error"})
			c.Abort()
			return
		}

		c.Header("X-RateLimit-Limit", limiterCtx.Limit.String())
		c.Header("X-RateLimit-Remaining", limiterCtx.Remaining.String())
		c.Header("X-RateLimit-Reset", limiterCtx.Reset.String())

		if limiterCtx.Reached {
			c.JSON(http.StatusTooManyRequests, gin.H{"error": "Too many requests"})
			c.Abort()
			return
		}

		c.Next()
	}
}

// Auth 认证中间件
func (m *SecurityMiddleware) Auth() gin.HandlerFunc {
	return func(c *gin.Context) {
		authHeader := c.GetHeader("Authorization")
		if authHeader == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header required"})
			c.Abort()
			return
		}

		tokenString, err := m.authService.ExtractTokenFromHeader(authHeader)
		if err != nil {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid authorization header format"})
			c.Abort()
			return
		}

		claims, err := m.authService.ValidateToken(tokenString)
		if err != nil {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid or expired token"})
			c.Abort()
			return
		}

		// 将用户信息存储到上下文中
		c.Set("user_id", claims.UserID)
		c.Set("username", claims.Username)
		c.Set("role", claims.Role)

		c.Next()
	}
}

// AdminAuth 管理员认证中间件
func (m *SecurityMiddleware) AdminAuth() gin.HandlerFunc {
	return func(c *gin.Context) {
		// 先执行普通认证
		authMiddleware := m.Auth()
		authMiddleware(c)

		// 如果认证失败，直接返回
		if c.IsAborted() {
			return
		}

		// 检查用户角色
		role, exists := c.Get("role")
		if !exists || role != "admin" {
			c.JSON(http.StatusForbidden, gin.H{"error": "Admin access required"})
			c.Abort()
			return
		}

		c.Next()
	}
}

// InputValidation 输入验证中间件
func (m *SecurityMiddleware) InputValidation() gin.HandlerFunc {
	return func(c *gin.Context) {
		// 清理查询参数
		for key, values := range c.Request.URL.Query() {
			for i, value := range values {
				c.Request.URL.Query()[key][i] = m.validator.SanitizeInput(value)
			}
		}

		// 清理表单数据
		if c.Request.Method == "POST" || c.Request.Method == "PUT" {
			if err := c.Request.ParseForm(); err == nil {
				for key, values := range c.Request.Form {
					for i, value := range values {
						c.Request.Form[key][i] = m.validator.SanitizeInput(value)
					}
				}
			}
		}

		c.Next()
	}
}

// SecureHeaders 安全头部中间件
func (m *SecurityMiddleware) SecureHeaders() gin.HandlerFunc {
	return func(c *gin.Context) {
		// 设置安全相关的HTTP头部
		c.Header("X-Content-Type-Options", "nosniff")
		c.Header("X-Frame-Options", "DENY")
		c.Header("X-XSS-Protection", "1; mode=block")
		c.Header("Strict-Transport-Security", "max-age=31536000; includeSubDomains")
		c.Header("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:")

		c.Next()
	}
}

// Logger 日志中间件
func (m *SecurityMiddleware) Logger() gin.HandlerFunc {
	return func(c *gin.Context) {
		// 开始时间
		startTime := time.Now()

		// 处理请求
		c.Next()

		// 结束时间
		endTime := time.Now()
		// 执行时间
		latency := endTime.Sub(startTime)

		// 请求方法
		method := c.Request.Method
		// 请求路由
		path := c.Request.URL.Path
		// 状态码
		statusCode := c.Writer.Status()
		// 请求IP
		clientIP := c.ClientIP()

		// 日志格式
		gin.DefaultWriter.Write([]byte(fmt.Sprintf("[GIN] %s | %3d | %13v | %15s | %s\n",
			endTime.Format("2006/01/02 - 15:04:05"),
			statusCode,
			latency,
			clientIP,
			method+" "+path,
		)))
	}
}
