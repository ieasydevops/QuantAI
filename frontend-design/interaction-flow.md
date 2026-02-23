# QuantAI 核心功能交互流程图

## 一、信号处理流程

### 1. 信号生成与分发流程

```mermaid
flowchart TD
    A[数据源<br/>Market Data API] -->|实时数据| B[信号引擎<br/>Signal Engine]
    C[算法插件<br/>Algorithm Plugins] -->|策略逻辑| B
    D[大模型分析<br/>LLM Analysis] -->|市场预测| B
    B -->|生成信号| E[信号分发器<br/>Signal Distributor]
    E -->|WebSocket| F[前端实时展示<br/>Real-time Display]
    E -->|Kafka| G[策略执行引擎<br/>Strategy Execution]
    E -->|Redis| H[信号缓存<br/>Signal Cache]
    F -->|用户操作| I[信号详情查看<br/>Signal Details]
    I -->|历史信号| J[信号历史记录<br/>Signal History]
```

### 2. 信号筛选与排序流程

```mermaid
flowchart TD
    A[用户访问<br/>Signal Monitor] -->|加载页面| B[获取信号列表<br/>Fetch Signal List]
    B -->|展示初始信号| C[信号列表展示<br/>Signal List Display]
    C -->|应用筛选| D[筛选条件设置<br/>Filter Settings]
    D -->|执行筛选| E[筛选信号<br/>Filter Signals]
    E -->|更新列表| C
    C -->|应用排序| F[排序条件设置<br/>Sort Settings]
    F -->|执行排序| G[排序信号<br/>Sort Signals]
    G -->|更新列表| C
    C -->|点击信号| H[信号详情查看<br/>Signal Details]
```

## 二、策略管理流程

### 1. 策略创建与配置流程

```mermaid
flowchart TD
    A[用户访问<br/>Strategy System] -->|点击创建策略| B[策略类型选择<br/>Strategy Type Selection]
    B -->|选择策略类型| C[策略参数配置<br/>Parameter Configuration]
    C -->|设置参数| D[策略回测<br/>Strategy Backtest]
    D -->|执行回测| E[回测结果展示<br/>Backtest Results]
    E -->|调整参数| C
    E -->|保存策略| F[策略保存<br/>Save Strategy]
    F -->|策略列表更新| G[策略管理列表<br/>Strategy Management List]
```

### 2. 策略执行与监控流程

```mermaid
flowchart TD
    A[用户访问<br/>Strategy System] -->|选择策略| B[策略详情查看<br/>Strategy Details]
    B -->|点击执行| C[执行参数设置<br/>Execution Settings]
    C -->|确认执行| D[策略执行引擎<br/>Strategy Execution Engine]
    D -->|执行中| E[执行状态监控<br/>Execution Status Monitor]
    E -->|执行完成| F[执行结果展示<br/>Execution Results]
    F -->|历史记录| G[策略执行历史<br/>Execution History]
    E -->|异常处理| H[错误提示<br/>Error Handling]
```

## 三、择时系统流程

### 1. 市场情绪分析流程

```mermaid
flowchart TD
    A[用户访问<br/>Timing System] -->|加载页面| B[获取市场数据<br/>Fetch Market Data]
    B -->|实时数据| C[情绪指标计算<br/>Sentiment Indicator Calculation]
    D[大模型分析<br/>LLM Analysis] -->|市场情绪预测| C
    C -->|生成情绪指数| E[情绪指数展示<br/>Sentiment Index Display]
    E -->|趋势分析| F[情绪趋势图表<br/>Sentiment Trend Chart]
    F -->|阈值设置| G[情绪阈值配置<br/>Sentiment Threshold Settings]
    G -->|更新阈值| E
```

### 2. 择时信号生成流程

```mermaid
flowchart TD
    A[用户访问<br/>Timing System] -->|加载页面| B[获取市场数据<br/>Fetch Market Data]
    B -->|实时数据| C[技术指标计算<br/>Technical Indicator Calculation]
    D[大模型分析<br/>LLM Analysis] -->|市场趋势预测| C
    C -->|生成择时信号| E[择时信号展示<br/>Timing Signal Display]
    E -->|信号详情| F[信号详情查看<br/>Signal Details]
    F -->|历史信号| G[择时信号历史<br/>Timing Signal History]
    E -->|一键执行| H[策略执行<br/>Strategy Execution]
```

## 四、市场分析流程

### 1. 市场概览流程

```mermaid
flowchart TD
    A[用户访问<br/>Market Overview] -->|加载页面| B[获取主要指数<br/>Fetch Major Indices]
    B -->|实时数据| C[指数数据展示<br/>Index Data Display]
    B -->|板块数据| D[板块涨跌榜<br/>Sector Performance]
    B -->|个股数据| E[个股异动<br/>Stock Anomalies]
    C -->|点击指数| F[指数详情<br/>Index Details]
    D -->|点击板块| G[板块详情<br/>Sector Details]
    E -->|点击个股| H[个股详情<br/>Stock Details]
```

### 2. 个股分析流程

```mermaid
flowchart TD
    A[用户访问<br/>Stock Analysis] -->|输入股票代码| B[获取股票数据<br/>Fetch Stock Data]
    B -->|基本面数据| C[基本面分析<br/>Fundamental Analysis]
    B -->|技术面数据| D[技术面分析<br/>Technical Analysis]
    B -->|资金流向| E[资金流向分析<br/>Fund Flow Analysis]
    C -->|大模型分析| F[AI 分析报告<br/>AI Analysis Report]
    D -->|大模型分析| F
    E -->|大模型分析| F
    F -->|生成报告| G[分析报告展示<br/>Report Display]
    G -->|历史数据| H[历史分析记录<br/>Historical Analysis Records]
```

## 五、回测系统流程

### 1. 回测配置与执行流程

```mermaid
flowchart TD
    A[用户访问<br/>Backtest] -->|点击创建回测| B[策略选择<br/>Strategy Selection]
    B -->|选择策略| C[回测参数配置<br/>Backtest Settings]
    C -->|设置时间范围| D[时间范围选择<br/>Time Range Selection]
    C -->|设置资金规模| E[资金规模设置<br/>Capital Settings]
    C -->|设置交易成本| F[交易成本设置<br/>Cost Settings]
    D -->|确认配置| G[执行回测<br/>Execute Backtest]
    E -->|确认配置| G
    F -->|确认配置| G
    G -->|执行中| H[回测进度监控<br/>Backtest Progress Monitor]
    H -->|执行完成| I[回测结果展示<br/>Backtest Results Display]
    I -->|性能指标| J[性能指标分析<br/>Performance Metrics]
    I -->|交易记录| K[交易记录查看<br/>Transaction Records]
    I -->|净值曲线| L[净值曲线分析<br/>Equity Curve Analysis]
```

## 六、预警管理流程

### 1. 预警创建与配置流程

```mermaid
flowchart TD
    A[用户访问<br/>Alert Management] -->|点击创建预警| B[预警类型选择<br/>Alert Type Selection]
    B -->|选择类型| C[预警参数配置<br/>Alert Parameter Configuration]
    C -->|设置触发条件| D[触发条件设置<br/>Trigger Condition Settings]
    C -->|设置通知方式| E[通知方式设置<br/>Notification Settings]
    D -->|确认配置| F[保存预警<br/>Save Alert]
    E -->|确认配置| F
    F -->|预警列表更新| G[预警管理列表<br/>Alert Management List]
```

### 2. 预警触发与处理流程

```mermaid
flowchart TD
    A[市场数据更新<br/>Market Data Update] -->|实时数据| B[预警条件检测<br/>Alert Condition Detection]
    B -->|条件满足| C[触发预警<br/>Trigger Alert]
    C -->|WebSocket| D[前端实时通知<br/>Real-time Notification]
    C -->|Email| E[邮件通知<br/>Email Notification]
    C -->|SMS| F[SMS通知<br/>SMS Notification]
    D -->|用户点击| G[预警详情查看<br/>Alert Details]
    G -->|处理预警| H[预警处理记录<br/>Alert Handling Records]
```

## 七、用户中心流程

### 1. 个人信息管理流程

```mermaid
flowchart TD
    A[用户访问<br/>User Center] -->|加载页面| B[获取个人信息<br/>Fetch Personal Info]
    B -->|展示信息| C[个人信息展示<br/>Personal Info Display]
    C -->|点击编辑| D[编辑个人信息<br/>Edit Personal Info]
    D -->|保存修改| E[更新个人信息<br/>Update Personal Info]
    E -->|更新成功| C
    C -->|账户安全| F[账户安全设置<br/>Account Security Settings]
    F -->|修改密码| G[密码修改<br/>Password Change]
    F -->|绑定手机| H[手机绑定<br/>Phone Binding]
    F -->|绑定邮箱| I[邮箱绑定<br/>Email Binding]
```

### 2. 订阅管理流程

```mermaid
flowchart TD
    A[用户访问<br/>User Center] -->|点击订阅管理| B[获取订阅信息<br/>Fetch Subscription Info]
    B -->|展示订阅| C[订阅信息展示<br/>Subscription Display]
    C -->|订阅套餐| D[套餐选择<br/>Plan Selection]
    D -->|确认订阅| E[支付流程<br/>Payment Process]
    E -->|支付成功| F[更新订阅状态<br/>Update Subscription Status]
    F -->|更新成功| C
    C -->|取消订阅| G[取消订阅确认<br/>Cancel Subscription Confirmation]
    G -->|确认取消| H[更新订阅状态<br/>Update Subscription Status]
    H -->|更新成功| C
```

## 八、WebSocket 实时通信流程

```mermaid
flowchart TD
    A[用户打开页面<br/>Open Page] -->|建立连接| B[WebSocket 连接<br/>WebSocket Connection]
    B -->|连接成功| C[订阅信号通道<br/>Subscribe to Signal Channel]
    C -->|实时信号| D[信号推送接收<br/>Receive Signal Push]
    D -->|更新界面| E[实时数据展示<br/>Real-time Data Display]
    E -->|用户操作| F[发送请求<br/>Send Request]
    F -->|WebSocket| G[服务器处理<br/>Server Processing]
    G -->|响应数据| E
    B -->|连接断开| H[重连机制<br/>Reconnection Mechanism]
    H -->|尝试重连| B
```

## 九、策略执行流程

```mermaid
flowchart TD
    A[用户选择策略<br/>Select Strategy] -->|点击执行| B[执行参数设置<br/>Execution Parameters]
    B -->|确认执行| C[策略执行引擎<br/>Strategy Execution Engine]
    C -->|获取市场数据| D[市场数据获取<br/>Market Data Fetch]
    D -->|执行策略逻辑| E[策略逻辑执行<br/>Strategy Logic Execution]
    E -->|生成交易信号| F[交易信号生成<br/>Trade Signal Generation]
    F -->|执行交易| G[模拟交易执行<br/>Simulated Trade Execution]
    G -->|更新持仓| H[持仓管理<br/>Position Management]
    H -->|计算收益| I[收益计算<br/>Profit Calculation]
    I -->|生成报告| J[执行结果报告<br/>Execution Result Report]
    J -->|展示结果| K[结果展示<br/>Result Display]
```

## 十、大模型分析流程

```mermaid
flowchart TD
    A[用户触发分析<br/>Trigger Analysis] -->|选择分析类型| B[分析参数设置<br/>Analysis Parameters]
    B -->|确认分析| C[大模型请求<br/>LLM Request]
    C -->|API调用| D[大模型服务<br/>LLM Service]
    D -->|处理请求| E[市场数据输入<br/>Market Data Input]
    E -->|执行分析| F[分析处理<br/>Analysis Processing]
    F -->|生成结果| G[分析结果返回<br/>Analysis Result Return]
    G -->|展示结果| H[分析报告展示<br/>Analysis Report Display]
    H -->|保存报告| I[历史分析记录<br/>Historical Analysis Records]
```

## 十一、响应式设计交互流程

```mermaid
flowchart TD
    A[用户访问网站<br/>Access Website] -->|检测设备| B[设备类型判断<br/>Device Type Detection]
    B -->|桌面端| C[桌面布局加载<br/>Desktop Layout Load]
    B -->|平板端| D[平板布局加载<br/>Tablet Layout Load]
    B -->|移动端| E[移动布局加载<br/>Mobile Layout Load]
    C -->|窗口 resize| F[响应式调整<br/>Responsive Adjustment]
    D -->|窗口 resize| F
    E -->|窗口 resize| F
    F -->|更新布局| C
    F -->|更新布局| D
    F -->|更新布局| E
    C -->|交互操作| G[桌面端交互<br/>Desktop Interaction]
    D -->|交互操作| H[平板端交互<br/>Tablet Interaction]
    E -->|交互操作| I[移动端交互<br/>Mobile Interaction]
```

## 十二、核心交互流程图总结

### 1. 关键交互节点

| 交互节点 | 描述 | 涉及页面 | 技术实现 |
|---------|------|---------|----------|
| 信号实时推送 | 通过 WebSocket 实现信号的实时推送和展示 | 信号监控台 | WebSocket + React 状态管理 |
| 策略回测执行 | 异步执行策略回测，展示执行进度和结果 | 回测界面 | 异步请求 + 进度条组件 |
| 大模型分析 | 调用大模型 API 进行市场分析和预测 | 个股分析、择时系统 | API 调用 + 结果展示 |
| 预警触发通知 | 当预警条件满足时，通过多种方式通知用户 | 预警管理 | WebSocket 推送 + 邮件/SMS 通知 |
| 响应式布局调整 | 根据设备类型和窗口大小自动调整布局 | 所有页面 | Tailwind CSS 响应式类 |

### 2. 交互设计原则

1. **实时性**：通过 WebSocket 实现信号、预警等信息的实时推送，确保用户及时获取市场动态
2. **直观性**：使用图表、颜色编码等视觉元素，使复杂数据和分析结果更加直观易懂
3. **流畅性**：优化页面加载和交互响应速度，确保用户操作流畅无卡顿
4. **一致性**：保持各页面交互方式的一致性，减少用户学习成本
5. **可访问性**：遵循 WCAG 标准，确保所有用户都能便捷使用系统功能
6. **容错性**：提供清晰的错误提示和处理机制，确保系统稳定运行
7. **可扩展性**：设计模块化的交互组件，便于后续功能扩展和维护

### 3. 技术实现要点

1. **WebSocket 连接管理**：实现 WebSocket 连接的建立、维护和重连机制，确保实时数据传输的可靠性
2. **异步操作处理**：使用 Promise、async/await 等技术处理异步操作，确保界面响应流畅
3. **状态管理**：使用 React Context API 或 Redux 管理全局状态，确保数据一致性
4. **性能优化**：实现虚拟滚动、按需加载等技术，优化大数据量页面的性能
5. **错误处理**：实现全局错误处理机制，确保系统稳定性和用户体验
6. **国际化支持**：设计支持多语言的界面和交互，满足国际化需求
7. **安全认证**：实现 JWT 认证机制，确保用户数据和操作的安全性

## 十三、总结

本交互流程图文档详细描述了 QuantAI 平台的核心功能交互流程，包括信号处理、策略管理、择时系统、市场分析、回测系统、预警管理、用户中心等功能模块的交互流程。通过这些流程图，开发团队可以更好地理解系统的交互逻辑，确保前端实现与后端逻辑的一致性，从而构建一个用户体验良好、功能完善的量化交易平台。