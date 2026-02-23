FROM golang:1.20-alpine as build

WORKDIR /app

# 复制go.mod和go.sum
COPY go.mod go.sum ./

# 下载依赖
RUN go mod download

# 复制源代码
COPY . .

# 构建应用
RUN go build -o quantai-backend ./cmd/server

# 使用alpine作为基础镜像
FROM alpine:latest

# 安装必要的依赖
RUN apk add --no-cache ca-certificates

WORKDIR /app

# 复制构建产物
COPY --from=build /app/quantai-backend .

# 复制配置文件
COPY configs/ /app/configs/

# 暴露8000端口
EXPOSE 8000

# 启动应用
CMD ["./quantai-backend"]
