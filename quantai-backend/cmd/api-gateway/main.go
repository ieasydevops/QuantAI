package main

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/ieasydevops/QuantAI/quantai-backend/internal/pkg/config"
	"github.com/ieasydevops/QuantAI/quantai-backend/internal/pkg/middleware"
	"github.com/joho/godotenv"
)

func main() {
	// 加载环境变量
	if err := godotenv.Load(); err != nil {
		log.Println("Warning: .env file not found")
	}

	// 初始化配置
	cfg, err := config.LoadConfig()
	if err != nil {
		log.Fatalf("Failed to load config: %v", err)
	}

	// 设置Gin模式
	if cfg.Environment == "production" {
		gin.SetMode(gin.ReleaseMode)
	}

	// 创建Gin引擎
	r := gin.New()

	// 添加中间件
	r.Use(gin.Logger())
	r.Use(gin.Recovery())
	r.Use(middleware.CORS())
	r.Use(middleware.RateLimit())

	// 注册路由
	registerRoutes(r)

	// 创建HTTP服务器
	srv := &http.Server{
		Addr:    fmt.Sprintf(":%d", cfg.Port),
		Handler: r,
	}

	// 启动服务器
	go func() {
		log.Printf("API Gateway starting on port %d", cfg.Port)
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("Failed to start server: %v", err)
		}
	}()

	// 等待中断信号
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit
	log.Println("Shutting down server...")

	// 优雅关闭
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	if err := srv.Shutdown(ctx); err != nil {
		log.Fatalf("Server forced to shutdown: %v", err)
	}

	log.Println("Server exiting")
}

func registerRoutes(r *gin.Engine) {
	// 健康检查
	r.GET("/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"status": "ok",
			"timestamp": time.Now().Unix(),
		})
	})

	// API路由组
	api := r.Group("/api/v1")
	{
		// 市场数据路由
		market := api.Group("/market")
		{
			market.GET("/index", func(c *gin.Context) {
				c.JSON(http.StatusOK, gin.H{
					"data": map[string]interface{}{
						"shIndex": 3250.00,
						"shChange": 0.85,
						"szIndex": 10500.00,
						"szChange": 1.20,
						"cybIndex": 2100.00,
						"cybChange": 1.50,
					},
				})
			})
			market.GET("/sector", func(c *gin.Context) {
				c.JSON(http.StatusOK, gin.H{
					"data": []map[string]interface{}{
						{"name": "半导体", "inflow": 12.5, "change": 2.8},
						{"name": "人工智能", "inflow": 9.8, "change": 3.2},
						{"name": "新能源", "inflow": 7.2, "change": 1.5},
					},
				})
			})
		}

		// 信号路由
		signal := api.Group("/signal")
		{
			signal.GET("/timing", func(c *gin.Context) {
				c.JSON(http.StatusOK, gin.H{
					"data": []map[string]interface{}{
						{
							"type": "zhuan",
							"confidence": 0.75,
							"description": "市场方向可能转变",
						},
						{
							"type": "kong",
							"confidence": 0.82,
							"description": "下跌风险增加",
						},
					},
				})
			})
			signal.GET("/emotion", func(c *gin.Context) {
				c.JSON(http.StatusOK, gin.H{
					"data": map[string]interface{}{
						"score": 75,
						"status": "neutral",
					},
				})
			})
		}

		// 策略路由
		strategy := api.Group("/strategy")
		{
			strategy.GET("/list", func(c *gin.Context) {
				c.JSON(http.StatusOK, gin.H{
					"data": []map[string]interface{}{
						{"id": "1", "name": "首板套利", "winRate": 68},
						{"id": "2", "name": "低位套利", "winRate": 72},
						{"id": "3", "name": "突破模式", "winRate": 58},
					},
				})
			})
		}

		// 用户路由
		user := api.Group("/user")
		{
			user.POST("/login", func(c *gin.Context) {
				c.JSON(http.StatusOK, gin.H{
					"data": map[string]interface{}{
						"token": "mock-token",
						"user": map[string]interface{}{
							"id": "1",
							"username": "admin",
						},
					},
				})
			})
		}
	}
}
