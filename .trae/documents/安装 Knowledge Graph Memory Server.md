# Knowledge Graph Memory Server 安装计划

## 项目分析
当前项目是一个智能量化交易终端（QuantAI），包含前端和后端服务，使用 Docker Compose 进行容器化部署。

## 安装方案
选择在现有的 `docker-compose.yml` 文件中添加 Memory Server 服务，这样可以与现有服务无缝集成。

## 实施步骤

### 步骤 1: 修改 docker-compose.yml 文件
- 在 `services` 部分添加 `memory-server` 服务
- 配置服务使用 `mcp/memory` 镜像
- 挂载数据卷以持久化存储
- 加入 `quantai-network` 网络
- 配置适当的端口映射（如果需要）

### 步骤 2: 验证配置
- 检查 `docker-compose.yml` 文件语法是否正确
- 确保服务名称和配置参数符合项目规范

### 步骤 3: 启动服务
- 运行 `docker-compose up -d` 命令启动所有服务，包括新添加的 memory-server
- 验证服务是否正常运行

### 步骤 4: 测试功能
- 检查 Memory Server 的 API 是否可访问
- 验证服务是否能够正常处理请求

## 技术细节

### 服务配置
```yaml
memory-server:
  image: mcp/memory
  volumes:
    - claude-memory:/app/dist
  networks:
    - quantai-network
  restart: unless-stopped
```

### 数据持久化
使用 Docker 卷 `claude-memory` 来持久化存储知识图谱数据，确保数据不会丢失。

### 网络集成
将 Memory Server 加入现有的 `quantai-network` 网络，使其能够与其他服务通信。

## 预期结果
安装完成后，Knowledge Graph Memory Server 将作为项目的一部分运行，提供知识图谱存储和检索功能，支持 Claude 记忆用户信息。