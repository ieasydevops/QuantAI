package cache

import (
	"context"
	"encoding/json"
	"log"
	"time"

	"github.com/go-redis/redis/v8"
)

// RedisCache Redis缓存管理
type RedisCache struct {
	Client *redis.Client
	Ctx    context.Context
}

// NewRedisCache 创建新的Redis缓存客户端
func NewRedisCache(redisURL string) (*RedisCache, error) {
	opts, err := redis.ParseURL(redisURL)
	if err != nil {
		return nil, err
	}

	client := redis.NewClient(opts)
	ctx := context.Background()

	// 测试连接
	if err := client.Ping(ctx).Err(); err != nil {
		return nil, err
	}

	log.Println("Successfully connected to Redis server")

	return &RedisCache{
		Client: client,
		Ctx:    ctx,
	}, nil
}

// Close 关闭Redis连接
func (r *RedisCache) Close() error {
	return r.Client.Close()
}

// Set 设置缓存
func (r *RedisCache) Set(key string, value interface{}, expiration time.Duration) error {
	data, err := json.Marshal(value)
	if err != nil {
		return err
	}

	return r.Client.Set(r.Ctx, key, data, expiration).Err()
}

// Get 获取缓存
func (r *RedisCache) Get(key string, dest interface{}) error {
	data, err := r.Client.Get(r.Ctx, key).Bytes()
	if err != nil {
		return err
	}

	return json.Unmarshal(data, dest)
}

// Delete 删除缓存
func (r *RedisCache) Delete(key string) error {
	return r.Client.Del(r.Ctx, key).Err()
}

// Exists 检查缓存是否存在
func (r *RedisCache) Exists(key string) (bool, error) {
	result, err := r.Client.Exists(r.Ctx, key).Result()
	if err != nil {
		return false, err
	}

	return result > 0, nil
}

// Incr 自增
func (r *RedisCache) Incr(key string) (int64, error) {
	return r.Client.Incr(r.Ctx, key).Result()
}

// Decr 自减
func (r *RedisCache) Decr(key string) (int64, error) {
	return r.Client.Decr(r.Ctx, key).Result()
}

// HashSet 设置哈希表字段
func (r *RedisCache) HashSet(key, field string, value interface{}) error {
	data, err := json.Marshal(value)
	if err != nil {
		return err
	}

	return r.Client.HSet(r.Ctx, key, field, data).Err()
}

// HashGet 获取哈希表字段
func (r *RedisCache) HashGet(key, field string, dest interface{}) error {
	data, err := r.Client.HGet(r.Ctx, key, field).Bytes()
	if err != nil {
		return err
	}

	return json.Unmarshal(data, dest)
}

// Publish 发布消息
func (r *RedisCache) Publish(channel string, message interface{}) error {
	data, err := json.Marshal(message)
	if err != nil {
		return err
	}

	return r.Client.Publish(r.Ctx, channel, data).Err()
}

// Subscribe 订阅频道
func (r *RedisCache) Subscribe(channel string) *redis.PubSub {
	return r.Client.Subscribe(r.Ctx, channel)
}
