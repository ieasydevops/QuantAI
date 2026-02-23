package kafka

import (
	"context"
	"encoding/json"
	"log"
	"strings"

	"github.com/segmentio/kafka-go"
)

// KafkaProducer Kafka生产者
type KafkaProducer struct {
	Writer *kafka.Writer
}

// KafkaConsumer Kafka消费者
type KafkaConsumer struct {
	Reader *kafka.Reader
}

// NewKafkaProducer 创建新的Kafka生产者
func NewKafkaProducer(brokers string, topic string) *KafkaProducer {
	writer := &kafka.Writer{
		Addr:     kafka.TCP(strings.Split(brokers, ",")...),
		Topic:    topic,
		Balancer: &kafka.LeastBytes{},
	}

	log.Println("Successfully created Kafka producer")

	return &KafkaProducer{
		Writer: writer,
	}
}

// Close 关闭Kafka生产者
func (p *KafkaProducer) Close() error {
	return p.Writer.Close()
}

// Send 发送消息
func (p *KafkaProducer) Send(message interface{}) error {
	data, err := json.Marshal(message)
	if err != nil {
		return err
	}

	return p.Writer.WriteMessages(context.Background(),
		kafka.Message{
			Value: data,
		},
	)
}

// NewKafkaConsumer 创建新的Kafka消费者
func NewKafkaConsumer(brokers string, topic string, groupID string) *KafkaConsumer {
	reader := kafka.NewReader(kafka.ReaderConfig{
		Brokers:  strings.Split(brokers, ","),
		Topic:    topic,
		GroupID:  groupID,
		MinBytes: 10e3, // 10KB
		MaxBytes: 10e6, // 10MB
	})

	log.Println("Successfully created Kafka consumer")

	return &KafkaConsumer{
		Reader: reader,
	}
}

// Close 关闭Kafka消费者
func (c *KafkaConsumer) Close() error {
	return c.Reader.Close()
}

// Read 读取消息
func (c *KafkaConsumer) Read() (interface{}, error) {
	msg, err := c.Reader.ReadMessage(context.Background())
	if err != nil {
		return nil, err
	}

	var message interface{}
	if err := json.Unmarshal(msg.Value, &message); err != nil {
		return nil, err
	}

	return message, nil
}

// ReadJSON 读取JSON消息并解析到指定结构体
func (c *KafkaConsumer) ReadJSON(v interface{}) error {
	msg, err := c.Reader.ReadMessage(context.Background())
	if err != nil {
		return err
	}

	return json.Unmarshal(msg.Value, v)
}
