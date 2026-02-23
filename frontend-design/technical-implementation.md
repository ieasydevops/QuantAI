# QuantAI 前端技术实现方案

## 一、技术栈选择

### 1. 核心技术栈

| 技术 | 版本 | 用途 | 选型理由 |
|------|------|------|----------|
| React | 18.2.0 | 前端框架 | 生态成熟，性能优异，支持并发渲染 |
| TypeScript | 5.0.0+ | 类型系统 | 提供类型安全，减少运行时错误 |
| Ant Design Pro | 5.0.0+ | UI 框架 | 提供丰富的组件，开发效率高 |
| Tailwind CSS | 3.0.0+ | 样式方案 | 原子化 CSS，开发效率高，维护性好 |
| ECharts | 5.4.0+ | 数据可视化 | 功能强大，支持多种图表类型 |
| WebSocket | - | 实时通信 | 用于信号实时推送，市场数据更新 |
| Axios | 1.0.0+ | HTTP 客户端 | 功能丰富，支持拦截器，错误处理 |
| React Router | 6.0.0+ | 路由管理 | 声明式路由，支持嵌套路由，导航守卫 |
| Zustand | 4.0.0+ | 状态管理 | 轻量级，API 简洁，性能优异 |
| Framer Motion | 10.0.0+ | 动画库 | 声明式动画，性能优异，API 简洁 |
| Vite | 4.0.0+ | 构建工具 | 快速的开发服务器，优化的构建输出 |

### 2. 辅助工具

| 工具 | 版本 | 用途 |
|------|------|------|
| ESLint | 8.0.0+ | 代码质量检查 |
| Prettier | 3.0.0+ | 代码格式化 |
| Husky | 8.0.0+ | Git 钩子 |
| Lint-Staged | 13.0.0+ | 暂存区代码检查 |
| Jest | 29.0.0+ | 单元测试 |
| React Testing Library | 14.0.0+ | 组件测试 |
| Playwright | 1.30.0+ | E2E 测试 |

## 二、项目结构设计

### 1. 目录结构

```
quantai-frontend/
├── public/                 # 静态资源
│   ├── favicon.ico         # 网站图标
│   └── robots.txt          # 爬虫协议
├── src/
│   ├── assets/             # 图片、图标等资源
│   │   ├── images/         # 图片文件
│   │   ├── icons/          # 图标文件
│   │   └── fonts/          # 字体文件
│   ├── components/         # 公共组件
│   │   ├── common/         # 通用组件
│   │   │   ├── Button/     # 按钮组件
│   │   │   ├── Card/       # 卡片组件
│   │   │   ├── Input/      # 输入框组件
│   │   │   └── Table/      # 表格组件
│   │   ├── charts/         # 图表组件
│   │   │   ├── KLineChart/ # K 线图组件
│   │   │   ├── LineChart/  # 折线图组件
│   │   │   └── BarChart/   # 柱状图组件
│   │   ├── market/         # 市场组件
│   │   │   ├── IndexCard/  # 指数卡片组件
│   │   │   ├── SectorRank/ # 板块涨跌榜组件
│   │   │   └── StockAnomaly/ # 个股异动组件
│   │   ├── signal/         # 信号组件
│   │   │   ├── SignalCard/ # 信号卡片组件
│   │   │   ├── SignalList/ # 信号列表组件
│   │   │   └── SignalFilter/ # 信号筛选组件
│   │   ├── strategy/       # 策略组件
│   │   │   ├── StrategyCard/ # 策略卡片组件
│   │   │   ├── StrategyEditor/ # 策略编辑器组件
│   │   │   └── StrategyBacktest/ # 策略回测组件
│   │   └── layout/         # 布局组件
│   │       ├── Header/     # 头部组件
│   │       ├── Sidebar/    # 侧边栏组件
│   │       └── Footer/     # 底部组件
│   ├── pages/              # 页面
│   │   ├── dashboard/      # 仪表盘
│   │   │   ├── index.tsx   # 页面入口
│   │   │   ├── components/ # 页面组件
│   │   │   └── hooks/      # 页面钩子
│   │   ├── timingSystem/   # 择时系统
│   │   ├── strategySystem/ # 策略系统
│   │   ├── signalMonitor/  # 信号监控台
│   │   ├── marketOverview/ # 市场概览
│   │   ├── stockAnalysis/  # 个股分析
│   │   ├── backtest/       # 回测界面
│   │   ├── alert/          # 预警管理
│   │   └── user/           # 用户中心
│   ├── services/           # API 服务
│   │   ├── api/            # API 接口
│   │   │   ├── auth.ts     # 认证相关
│   │   │   ├── market.ts   # 市场数据相关
│   │   │   ├── signal.ts   # 信号相关
│   │   │   ├── strategy.ts # 策略相关
│   │   │   └── user.ts     # 用户相关
│   │   ├── websocket/      # WebSocket 服务
│   │   │   └── index.ts    # WebSocket 连接管理
│   │   └── llm/            # 大模型服务
│   │       └── index.ts    # 大模型 API 调用
│   ├── stores/             # 状态管理
│   │   ├── auth.ts         # 认证状态
│   │   ├── market.ts       # 市场数据状态
│   │   ├── signal.ts       # 信号状态
│   │   ├── strategy.ts     # 策略状态
│   │   └── user.ts         # 用户状态
│   ├── hooks/              # 自定义 Hooks
│   │   ├── useWebSocket.ts # WebSocket 钩子
│   │   ├── useChart.ts     # 图表钩子
│   │   └── useDebounce.ts  # 防抖钩子
│   ├── utils/              # 工具函数
│   │   ├── format.ts       # 格式化工具
│   │   ├── validate.ts     # 验证工具
│   │   └── storage.ts      # 存储工具
│   ├── types/              # 类型定义
│   │   ├── market.ts       # 市场数据类型
│   │   ├── signal.ts       # 信号类型
│   │   ├── strategy.ts     # 策略类型
│   │   └── user.ts         # 用户类型
│   ├── styles/             # 全局样式
│   │   ├── global.css      # 全局 CSS
│   │   └── theme.ts        # 主题配置
│   ├── routes/             # 路由配置
│   │   └── index.tsx        # 路由定义
│   ├── App.tsx             # 应用入口
│   ├── main.tsx            # 渲染入口
│   └── vite-env.d.ts       # Vite 类型声明
├── .eslintrc.cjs           # ESLint 配置
├── .prettierrc.cjs         # Prettier 配置
├── tailwind.config.js      # Tailwind CSS 配置
├── tsconfig.json           # TypeScript 配置
├── vite.config.ts          # Vite 配置
├── package.json            # 项目依赖
└── README.md               # 项目说明
```

### 2. 模块划分

| 模块 | 主要职责 | 文件位置 | 依赖关系 |
|------|---------|----------|----------|
| 认证模块 | 用户登录、注册、权限管理 | src/services/api/auth.ts, src/stores/auth.ts | 依赖 Axios, Zustand |
| 市场模块 | 市场数据获取、展示 | src/services/api/market.ts, src/stores/market.ts | 依赖 Axios, ECharts |
| 信号模块 | 信号获取、展示、筛选 | src/services/api/signal.ts, src/stores/signal.ts | 依赖 Axios, WebSocket |
| 策略模块 | 策略管理、回测、执行 | src/services/api/strategy.ts, src/stores/strategy.ts | 依赖 Axios, ECharts |
| 用户模块 | 用户信息管理、设置 | src/services/api/user.ts, src/stores/user.ts | 依赖 Axios, Zustand |
| 实时通信模块 | WebSocket 连接管理 | src/services/websocket/index.ts | 依赖 WebSocket API |
| 大模型模块 | 大模型 API 调用 | src/services/llm/index.ts | 依赖 Axios |

## 三、核心功能实现方案

### 1. 实时数据推送

#### 1.1 WebSocket 连接管理

```typescript
// src/services/websocket/index.ts
import { create } from 'zustand';

interface WebSocketState {
  connection: WebSocket | null;
  isConnected: boolean;
  messages: any[];
  connect: (url: string) => void;
  disconnect: () => void;
  send: (message: any) => void;
  subscribe: (channel: string) => void;
  unsubscribe: (channel: string) => void;
}

export const useWebSocketStore = create<WebSocketState>((set, get) => ({
  connection: null,
  isConnected: false,
  messages: [],
  
  connect: (url) => {
    const { connection } = get();
    if (connection) {
      connection.close();
    }
    
    const ws = new WebSocket(url);
    
    ws.onopen = () => {
      set({ isConnected: true, connection: ws });
    };
    
    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      set((state) => ({
        messages: [...state.messages, message]
      }));
    };
    
    ws.onclose = () => {
      set({ isConnected: false, connection: null });
    };
    
    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
      set({ isConnected: false, connection: null });
    };
  },
  
  disconnect: () => {
    const { connection } = get();
    if (connection) {
      connection.close();
      set({ isConnected: false, connection: null });
    }
  },
  
  send: (message) => {
    const { connection, isConnected } = get();
    if (connection && isConnected) {
      connection.send(JSON.stringify(message));
    }
  },
  
  subscribe: (channel) => {
    const { send } = get();
    send({ type: 'subscribe', channel });
  },
  
  unsubscribe: (channel) => {
    const { send } = get();
    send({ type: 'unsubscribe', channel });
  },
}));
```

#### 1.2 信号实时推送

```typescript
// src/hooks/useWebSocket.ts
import { useEffect } from 'react';
import { useWebSocketStore } from '../services/websocket';

export const useWebSocket = (url: string, channels: string[]) => {
  const { connect, disconnect, subscribe, isConnected } = useWebSocketStore();
  
  useEffect(() => {
    connect(url);
    
    return () => {
      disconnect();
    };
  }, [url, connect, disconnect]);
  
  useEffect(() => {
    if (isConnected) {
      channels.forEach(channel => {
        subscribe(channel);
      });
    }
  }, [isConnected, channels, subscribe]);
  
  return { isConnected };
};
```

### 2. 数据可视化

#### 2.1 图表组件封装

```typescript
// src/components/charts/LineChart/index.tsx
import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface LineChartProps {
  data: {
    xAxis: string[];
    series: {
      name: string;
      data: number[];
      color?: string;
    }[];
  };
  options?: echarts.EChartsOption;
  style?: React.CSSProperties;
  className?: string;
}

export const LineChart: React.FC<LineChartProps> = ({
  data,
  options = {},
  style = { height: '400px' },
  className = '',
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!chartRef.current) return;
    
    const chart = echarts.init(chartRef.current);
    
    const defaultOptions: echarts.EChartsOption = {
      tooltip: {
        trigger: 'axis',
      },
      legend: {
        data: data.series.map(item => item.name),
        top: 0,
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: data.xAxis,
      },
      yAxis: {
        type: 'value',
      },
      series: data.series.map(item => ({
        name: item.name,
        type: 'line',
        stack: 'Total',
        data: item.data,
        lineStyle: {
          color: item.color,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: item.color ? `${item.color}80` : '#1890ff80',
            },
            {
              offset: 1,
              color: item.color ? `${item.color}10` : '#1890ff10',
            },
          ]),
        },
      })),
    };
    
    chart.setOption({ ...defaultOptions, ...options });
    
    const handleResize = () => {
      chart.resize();
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      chart.dispose();
    };
  }, [data, options]);
  
  return (
    <div
      ref={chartRef}
      style={style}
      className={className}
    />
  );
};
```

#### 2.2 K 线图实现

```typescript
// src/components/charts/KLineChart/index.tsx
import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import 'echarts/lib/chart/candlestick';

interface KLineChartProps {
  data: number[][]; // [open, close, low, high]
  options?: echarts.EChartsOption;
  style?: React.CSSProperties;
  className?: string;
}

export const KLineChart: React.FC<KLineChartProps> = ({
  data,
  options = {},
  style = { height: '400px' },
  className = '',
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!chartRef.current) return;
    
    const chart = echarts.init(chartRef.current);
    
    const defaultOptions: echarts.EChartsOption = {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'cross',
        },
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: data.map((_, index) => `Day ${index + 1}`),
      },
      yAxis: {
        type: 'value',
        scale: true,
      },
      series: [{
        name: 'K Line',
        type: 'candlestick',
        data: data,
        itemStyle: {
          color: '#52c41a',
          color0: '#f5222d',
          borderColor: '#52c41a',
          borderColor0: '#f5222d',
        },
      }],
    };
    
    chart.setOption({ ...defaultOptions, ...options });
    
    const handleResize = () => {
      chart.resize();
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      chart.dispose();
    };
  }, [data, options]);
  
  return (
    <div
      ref={chartRef}
      style={style}
      className={className}
    />
  );
};
```

### 3. 状态管理

#### 3.1 信号状态管理

```typescript
// src/stores/signal.ts
import { create } from 'zustand';
import { SignalType } from '../types/signal';
import { signalApi } from '../services/api/signal';

interface SignalState {
  signals: SignalType[];
  loading: boolean;
  error: string | null;
  fetchSignals: () => Promise<void>;
  getSignalById: (id: string) => SignalType | undefined;
  filterSignals: (filters: any) => SignalType[];
}

export const useSignalStore = create<SignalState>((set, get) => ({
  signals: [],
  loading: false,
  error: null,
  
  fetchSignals: async () => {
    set({ loading: true, error: null });
    try {
      const data = await signalApi.getSignals();
      set({ signals: data, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch signals', loading: false });
    }
  },
  
  getSignalById: (id) => {
    const { signals } = get();
    return signals.find(signal => signal.id === id);
  },
  
  filterSignals: (filters) => {
    const { signals } = get();
    return signals.filter(signal => {
      // 应用筛选逻辑
      return true;
    });
  },
}));
```

#### 3.2 策略状态管理

```typescript
// src/stores/strategy.ts
import { create } from 'zustand';
import { StrategyType } from '../types/strategy';
import { strategyApi } from '../services/api/strategy';

interface StrategyState {
  strategies: StrategyType[];
  currentStrategy: StrategyType | null;
  loading: boolean;
  error: string | null;
  fetchStrategies: () => Promise<void>;
  getStrategyById: (id: string) => Promise<void>;
  createStrategy: (strategy: Omit<StrategyType, 'id'>) => Promise<void>;
  updateStrategy: (id: string, strategy: Partial<StrategyType>) => Promise<void>;
  deleteStrategy: (id: string) => Promise<void>;
  runBacktest: (id: string, params: any) => Promise<any>;
}

export const useStrategyStore = create<StrategyState>((set, get) => ({
  strategies: [],
  currentStrategy: null,
  loading: false,
  error: null,
  
  fetchStrategies: async () => {
    set({ loading: true, error: null });
    try {
      const data = await strategyApi.getStrategies();
      set({ strategies: data, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch strategies', loading: false });
    }
  },
  
  getStrategyById: async (id) => {
    set({ loading: true, error: null });
    try {
      const data = await strategyApi.getStrategyById(id);
      set({ currentStrategy: data, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch strategy', loading: false });
    }
  },
  
  createStrategy: async (strategy) => {
    set({ loading: true, error: null });
    try {
      const data = await strategyApi.createStrategy(strategy);
      set((state) => ({
        strategies: [...state.strategies, data],
        loading: false,
      }));
    } catch (error) {
      set({ error: 'Failed to create strategy', loading: false });
    }
  },
  
  updateStrategy: async (id, strategy) => {
    set({ loading: true, error: null });
    try {
      const data = await strategyApi.updateStrategy(id, strategy);
      set((state) => ({
        strategies: state.strategies.map(s => s.id === id ? data : s),
        currentStrategy: state.currentStrategy?.id === id ? data : state.currentStrategy,
        loading: false,
      }));
    } catch (error) {
      set({ error: 'Failed to update strategy', loading: false });
    }
  },
  
  deleteStrategy: async (id) => {
    set({ loading: true, error: null });
    try {
      await strategyApi.deleteStrategy(id);
      set((state) => ({
        strategies: state.strategies.filter(s => s.id !== id),
        loading: false,
      }));
    } catch (error) {
      set({ error: 'Failed to delete strategy', loading: false });
    }
  },
  
  runBacktest: async (id, params) => {
    set({ loading: true, error: null });
    try {
      const data = await strategyApi.runBacktest(id, params);
      set({ loading: false });
      return data;
    } catch (error) {
      set({ error: 'Failed to run backtest', loading: false });
      throw error;
    }
  },
}));
```

### 4. 大模型集成

#### 4.1 大模型服务

```typescript
// src/services/llm/index.ts
import axios from 'axios';

interface LLMRequest {
  prompt: string;
  model: string;
  temperature?: number;
  max_tokens?: number;
}

interface LLMResponse {
  text: string;
  tokens: number;
  time: number;
}

class LLMService {
  private apiKey: string;
  private baseUrl: string;
  
  constructor() {
    this.apiKey = process.env.REACT_APP_LLM_API_KEY || '';
    this.baseUrl = process.env.REACT_APP_LLM_API_URL || 'https://api.openai.com/v1';
  }
  
  async generate(request: LLMRequest): Promise<LLMResponse> {
    try {
      const response = await axios.post(
        `${this.baseUrl}/completions`,
        {
          model: request.model,
          prompt: request.prompt,
          temperature: request.temperature || 0.7,
          max_tokens: request.max_tokens || 1000,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.apiKey}`,
          },
        }
      );
      
      return {
        text: response.data.choices[0].text,
        tokens: response.data.usage.total_tokens,
        time: Date.now(),
      };
    } catch (error) {
      console.error('LLM API error:', error);
      throw new Error('Failed to generate text from LLM');
    }
  }
  
  async analyzeMarket(data: any): Promise<string> {
    const prompt = `Analyze the following market data and provide insights:\n${JSON.stringify(data, null, 2)}`;
    
    const response = await this.generate({
      prompt,
      model: 'gpt-3.5-turbo-instruct',
      temperature: 0.5,
      max_tokens: 500,
    });
    
    return response.text;
  }
  
  async analyzeStock(stockData: any): Promise<string> {
    const prompt = `Analyze the following stock data and provide investment insights:\n${JSON.stringify(stockData, null, 2)}`;
    
    const response = await this.generate({
      prompt,
      model: 'gpt-3.5-turbo-instruct',
      temperature: 0.5,
      max_tokens: 500,
    });
    
    return response.text;
  }
}

export const llmService = new LLMService();
```

### 5. 路由配置

```typescript
// src/routes/index.tsx
import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout } from '../components/layout';
import { Dashboard } from '../pages/dashboard';
import { TimingSystem } from '../pages/timingSystem';
import { StrategySystem } from '../pages/strategySystem';
import { SignalMonitor } from '../pages/signalMonitor';
import { MarketOverview } from '../pages/marketOverview';
import { StockAnalysis } from '../pages/stockAnalysis';
import { Backtest } from '../pages/backtest';
import { Alert } from '../pages/alert';
import { User } from '../pages/user';
import { Login } from '../pages/login';
import { Register } from '../pages/register';
import { AuthGuard } from '../components/common/AuthGuard';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/',
    element: (
      <AuthGuard>
        <Layout />
      </AuthGuard>
    ),
    children: [
      {
        path: '',
        element: <Dashboard />,
      },
      {
        path: 'timing',
        element: <TimingSystem />,
      },
      {
        path: 'strategy',
        element: <StrategySystem />,
      },
      {
        path: 'signal',
        element: <SignalMonitor />,
      },
      {
        path: 'market',
        element: <MarketOverview />,
      },
      {
        path: 'stock',
        element: <StockAnalysis />,
      },
      {
        path: 'backtest',
        element: <Backtest />,
      },
      {
        path: 'alert',
        element: <Alert />,
      },
      {
        path: 'user',
        element: <User />,
      },
    ],
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
```

## 三、页面实现方案

### 1. 仪表盘页面

#### 1.1 实现要点

- **布局结构**：使用 Grid 布局，分为顶部统计卡片、中部图表区域、底部信号列表
- **数据获取**：使用 useEffect 钩子在组件挂载时获取数据
- **实时数据**：使用 WebSocket 订阅市场数据和信号更新
- **图表展示**：使用 ECharts 展示大盘指数走势、情绪信号等
- **响应式设计**：使用 Tailwind CSS 的响应式类，适配不同屏幕尺寸

#### 1.2 核心代码

```typescript
// src/pages/dashboard/index.tsx
import React, { useEffect } from 'react';
import { Card, Row, Col, Statistic, Spin, Alert } from 'antd';
import { LineChart } from '../../components/charts/LineChart';
import { useMarketStore } from '../../stores/market';
import { useSignalStore } from '../../stores/signal';
import { useWebSocket } from '../../hooks/useWebSocket';

const WebSocketUrl = process.env.REACT_APP_WEBSOCKET_URL || 'ws://localhost:8000/ws';

const Dashboard: React.FC = () => {
  const { indices, loading: marketLoading, error: marketError, fetchIndices } = useMarketStore();
  const { signals, loading: signalLoading, error: signalError, fetchSignals } = useSignalStore();
  const { isConnected } = useWebSocket(WebSocketUrl, ['market', 'signal']);
  
  useEffect(() => {
    fetchIndices();
    fetchSignals();
  }, [fetchIndices, fetchSignals]);
  
  // 模拟大盘指数数据
  const marketTrendData = {
    xAxis: ['9:30', '10:00', '10:30', '11:00', '11:30', '13:30', '14:00', '14:30', '15:00'],
    series: [
      {
        name: '上证指数',
        data: [3820, 3835, 3828, 3840, 3832, 3845, 3850, 3848, 3852],
        color: '#1890ff',
      },
      {
        name: '创业板指',
        data: [2180, 2175, 2185, 2178, 2170, 2165, 2160, 2158, 2156],
        color: '#722ed1',
      },
    ],
  };
  
  // 模拟情绪信号数据
  const emotionData = {
    xAxis: ['9:30', '10:00', '10:30', '11:00', '11:30', '13:30', '14:00', '14:30', '15:00'],
    series: [
      {
        name: '情绪指数',
        data: [60, 65, 70, 75, 72, 78, 80, 75, 75],
        color: '#fa8c16',
      },
    ],
  };
  
  return (
    <div className="dashboard">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-dark">仪表盘</h1>
        <p className="text-gray-medium">实时掌握市场动态，把握投资机会</p>
      </div>
      
      {/* 市场连接状态 */}
      <div className="mb-6">
        <Alert
          message={`WebSocket 连接状态: ${isConnected ? '已连接' : '未连接'}`}
          type={isConnected ? 'success' : 'warning'}
          showIcon
        />
      </div>
      
      {/* 主要指数卡片 */}
      <Row gutter={[16, 16]} className="mb-6">
        {indices.map((index) => (
          <Col key={index.code} xs={24} sm={12} md={8}>
            <Card className="card-hover">
              <Statistic
                title={index.name}
                value={index.price}
                precision={2}
                valueStyle={{
                  color: index.change >= 0 ? '#52c41a' : '#f5222d',
                }}
                prefix={index.change >= 0 ? '↑' : '↓'}
                suffix={`${index.changePercent}%`}
              />
            </Card>
          </Col>
        ))}
      </Row>
      
      {/* 图表区域 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} lg={16}>
          <Card title="大盘指数走势" className="h-full">
            {marketLoading ? (
              <div className="flex justify-center items-center h-64">
                <Spin size="large" />
              </div>
            ) : marketError ? (
              <Alert message={marketError} type="error" />
            ) : (
              <LineChart data={marketTrendData} />
            )}
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="情绪信号" className="h-full">
            <LineChart data={emotionData} />
          </Card>
        </Col>
      </Row>
      
      {/* 最新信号 */}
      <Card title="最新信号" className="mb-6">
        {signalLoading ? (
          <div className="flex justify-center items-center h-64">
            <Spin size="large" />
          </div>
        ) : signalError ? (
          <Alert message={signalError} type="error" />
        ) : (
          <div className="signal-list">
            {/* 信号列表内容 */}
          </div>
        )}
      </Card>
    </div>
  );
};

export default Dashboard;
```

### 2. 信号监控台页面

#### 2.1 实现要点

- **布局结构**：左侧筛选器，右侧信号列表和详情
- **数据获取**：使用 useEffect 钩子在组件挂载时获取信号列表
- **实时数据**：使用 WebSocket 订阅信号更新
- **筛选功能**：实现信号类型、时间范围、强度等筛选条件
- **排序功能**：实现按时间、强度、收益预期等排序
- **详情展示**：点击信号显示详细信息，包括信号生成逻辑、历史表现等

#### 2.2 核心代码

```typescript
// src/pages/signalMonitor/index.tsx
import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Button, Input, Select, DatePicker, Table, Modal, Spin, Alert } from 'antd';
import { FilterOutlined, SortAscendingOutlined, SortDescendingOutlined } from '@ant-design/icons';
import { useSignalStore } from '../../stores/signal';
import { useWebSocket } from '../../hooks/useWebSocket';

const { Option } = Select;
const { RangePicker } = DatePicker;

const WebSocketUrl = process.env.REACT_APP_WEBSOCKET_URL || 'ws://localhost:8000/ws';

const SignalMonitor: React.FC = () => {
  const { signals, loading, error, fetchSignals } = useSignalStore();
  const { isConnected } = useWebSocket(WebSocketUrl, ['signal']);
  const [selectedSignal, setSelectedSignal] = useState<any>(null);
  const [filters, setFilters] = useState({
    type: 'all',
    timeRange: null,
    strength: 'all',
  });
  const [sortConfig, setSortConfig] = useState({
    key: 'timestamp',
    direction: 'descend',
  });
  
  useEffect(() => {
    fetchSignals();
  }, [fetchSignals]);
  
  const handleSignalClick = (signal: any) => {
    setSelectedSignal(signal);
  };
  
  const handleCloseModal = () => {
    setSelectedSignal(null);
  };
  
  const handleFilterChange = (key: string, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };
  
  const handleSortChange = (key: string) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'descend' ? 'ascend' : 'descend',
    }));
  };
  
  // 应用筛选和排序
  const filteredSignals = signals.filter(signal => {
    if (filters.type !== 'all' && signal.type !== filters.type) return false;
    if (filters.strength !== 'all' && signal.strength !== filters.strength) return false;
    if (filters.timeRange) {
      const [start, end] = filters.timeRange;
      const signalTime = new Date(signal.timestamp);
      if (signalTime < start || signalTime > end) return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortConfig.direction === 'ascend') {
      return a[sortConfig.key] > b[sortConfig.key] ? 1 : -1;
    } else {
      return a[sortConfig.key] < b[sortConfig.key] ? 1 : -1;
    }
  });
  
  const columns = [
    {
      title: '信号类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => {
        const typeMap = {
          buy: '买入',
          sell: '卖出',
          hold: '持有',
        };
        const colorMap = {
          buy: 'text-success',
          sell: 'text-error',
          hold: 'text-primary',
        };
        return <span className={colorMap[type]}>{typeMap[type]}</span>;
      },
    },
    {
      title: '股票代码',
      dataIndex: 'stockCode',
      key: 'stockCode',
    },
    {
      title: '股票名称',
      dataIndex: 'stockName',
      key: 'stockName',
    },
    {
      title: '信号强度',
      dataIndex: 'strength',
      key: 'strength',
      render: (strength: string) => {
        const strengthMap = {
          strong: '强',
          medium: '中',
          weak: '弱',
        };
        return strengthMap[strength];
      },
    },
    {
      title: '收益预期',
      dataIndex: 'expectedReturn',
      key: 'expectedReturn',
      render: (returnValue: number) => `${returnValue}%`,
    },
    {
      title: '生成时间',
      dataIndex: 'timestamp',
      key: 'timestamp',
      sorter: true,
      sortOrder: sortConfig.key === 'timestamp' ? sortConfig.direction : false,
      render: (timestamp: string) => new Date(timestamp).toLocaleString(),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: any) => (
        <Button type="link" onClick={() => handleSignalClick(record)}>
          查看详情
        </Button>
      ),
    },
  ];
  
  return (
    <div className="signal-monitor">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-dark">信号监控台</h1>
        <p className="text-gray-medium">实时监控信号动态，把握投资机会</p>
      </div>
      
      {/* 信号连接状态 */}
      <div className="mb-6">
        <Alert
          message={`WebSocket 连接状态: ${isConnected ? '已连接' : '未连接'}`}
          type={isConnected ? 'success' : 'warning'}
          showIcon
        />
      </div>
      
      <Row gutter={[16, 16]}>
        {/* 筛选器 */}
        <Col xs={24} md={6}>
          <Card title="信号筛选" className="mb-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">信号类型</label>
                <Select
                  style={{ width: '100%' }}
                  defaultValue="all"
                  onChange={(value) => handleFilterChange('type', value)}
                >
                  <Option value="all">全部</Option>
                  <Option value="buy">买入</Option>
                  <Option value="sell">卖出</Option>
                  <Option value="hold">持有</Option>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">信号强度</label>
                <Select
                  style={{ width: '100%' }}
                  defaultValue="all"
                  onChange={(value) => handleFilterChange('strength', value)}
                >
                  <Option value="all">全部</Option>
                  <Option value="strong">强</Option>
                  <Option value="medium">中</Option>
                  <Option value="weak">弱</Option>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">时间范围</label>
                <RangePicker
                  style={{ width: '100%' }}
                  onChange={(dates) => handleFilterChange('timeRange', dates)}
                />
              </div>
              <Button type="primary" block>
                应用筛选
              </Button>
            </div>
          </Card>
        </Col>
        
        {/* 信号列表 */}
        <Col xs={24} md={18}>
          <Card title="信号列表" className="mb-6">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <Spin size="large" />
              </div>
            ) : error ? (
              <Alert message={error} type="error" />
            ) : (
              <Table
                columns={columns}
                dataSource={filteredSignals}
                rowKey="id"
                pagination={{ pageSize: 10 }}
              />
            )}
          </Card>
        </Col>
      </Row>
      
      {/* 信号详情模态框 */}
      <Modal
        title="信号详情"
        open={!!selectedSignal}
        onCancel={handleCloseModal}
        footer={[
          <Button key="close" onClick={handleCloseModal}>
            关闭
          </Button>,
        ]}
        width={800}
      >
        {selectedSignal && (
          <div className="signal-details">
            <div className="mb-4">
              <h3 className="text-lg font-medium mb-2">基本信息</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-medium">信号类型:</span>
                  <span className={`ml-2 ${selectedSignal.type === 'buy' ? 'text-success' : selectedSignal.type === 'sell' ? 'text-error' : 'text-primary'}`}>
                    {selectedSignal.type === 'buy' ? '买入' : selectedSignal.type === 'sell' ? '卖出' : '持有'}
                  </span>
                </div>
                <div>
                  <span className="text-gray-medium">股票代码:</span>
                  <span className="ml-2">{selectedSignal.stockCode}</span>
                </div>
                <div>
                  <span className="text-gray-medium">股票名称:</span>
                  <span className="ml-2">{selectedSignal.stockName}</span>
                </div>
                <div>
                  <span className="text-gray-medium">信号强度:</span>
                  <span className="ml-2">{selectedSignal.strength === 'strong' ? '强' : selectedSignal.strength === 'medium' ? '中' : '弱'}</span>
                </div>
              </div>
            </div>
            <div className="mb-4">
              <h3 className="text-lg font-medium mb-2">信号分析</h3>
              <p>{selectedSignal.analysis}</p>
            </div>
            <div className="mb-4">
              <h3 className="text-lg font-medium mb-2">历史表现</h3>
              <p>历史胜率: {selectedSignal.historicalWinRate}%</p>
              <p>平均收益: {selectedSignal.averageReturn}%</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default SignalMonitor;
```

### 3. 策略系统页面

#### 3.1 实现要点

- **布局结构**：左侧策略列表，右侧策略详情和编辑器
- **数据获取**：使用 useEffect 钩子在组件挂载时获取策略列表
- **策略管理**：实现策略创建、编辑、删除、启用/禁用等功能
- **参数配置**：实现策略参数的可视化配置
- **回测功能**：实现策略回测，展示回测结果和性能指标
- **实时执行**：实现策略的实时执行和监控

#### 3.2 核心代码

```typescript
// src/pages/strategySystem/index.tsx
import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Button, Table, Form, Input, Select, Switch, Modal, Spin, Alert, Tabs, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, PlayCircleOutlined, PauseCircleOutlined } from '@ant-design/icons';
import { useStrategyStore } from '../../stores/strategy';

const { Option } = Select;
const { TabPane } = Tabs;

const StrategySystem: React.FC = () => {
  const { 
    strategies, 
    currentStrategy, 
    loading, 
    error, 
    fetchStrategies, 
    getStrategyById, 
    createStrategy, 
    updateStrategy, 
    deleteStrategy, 
    runBacktest 
  } = useStrategyStore();
  
  const [selectedStrategy, setSelectedStrategy] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [form] = Form.useForm();
  const [backtestParams, setBacktestParams] = useState({});
  const [backtestResult, setBacktestResult] = useState<any>(null);
  const [backtestLoading, setBacktestLoading] = useState(false);
  
  useEffect(() => {
    fetchStrategies();
  }, [fetchStrategies]);
  
  const handleStrategyClick = async (strategy: any) => {
    setSelectedStrategy(strategy);
    await getStrategyById(strategy.id);
  };
  
  const handleCreateStrategy = () => {
    setIsEditMode(false);
    form.resetFields();
    setIsModalOpen(true);
  };
  
  const handleEditStrategy = (strategy: any) => {
    setIsEditMode(true);
    form.setFieldsValue(strategy);
    setIsModalOpen(true);
  };
  
  const handleDeleteStrategy = (id: string) => {
    if (confirm('确定要删除这个策略吗？')) {
      deleteStrategy(id);
    }
  };
  
  const handleToggleStrategy = (id: string, enabled: boolean) => {
    updateStrategy(id, { enabled: !enabled });
  };
  
  const handleFormSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (isEditMode) {
        await updateStrategy(selectedStrategy.id, values);
      } else {
        await createStrategy(values);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };
  
  const handleRunBacktest = async () => {
    if (!selectedStrategy) return;
    
    setBacktestLoading(true);
    try {
      const result = await runBacktest(selectedStrategy.id, backtestParams);
      setBacktestResult(result);
    } catch (error) {
      console.error('Backtest error:', error);
    } finally {
      setBacktestLoading(false);
    }
  };
  
  const columns = [
    {
      title: '策略名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '策略类型',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: '状态',
      dataIndex: 'enabled',
      key: 'enabled',
      render: (enabled: boolean) => {
        return enabled ? (
          <Tag color="green">启用</Tag>
        ) : (
          <Tag color="gray">禁用</Tag>
        );
      },
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: any) => (
        <div className="flex space-x-2">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEditStrategy(record)}
          />
          <Button
            type="link"
            icon={<DeleteOutlined />}
            onClick={() => handleDeleteStrategy(record.id)}
            danger
          />
          <Button
            type="link"
            icon={record.enabled ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
            onClick={() => handleToggleStrategy(record.id, record.enabled)}
          />
        </div>
      ),
    },
  ];
  
  return (
    <div className="strategy-system">
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-dark">策略系统</h1>
            <p className="text-gray-medium">管理、编辑和执行交易策略</p>
          </div>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleCreateStrategy}
          >
            创建策略
          </Button>
        </div>
      </div>
      
      <Row gutter={[16, 16]}>
        {/* 策略列表 */}
        <Col xs={24} md={8}>
          <Card title="策略列表" className="h-full">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <Spin size="large" />
              </div>
            ) : error ? (
              <Alert message={error} type="error" />
            ) : (
              <Table
                columns={columns}
                dataSource={strategies}
                rowKey="id"
                pagination={{ pageSize: 10 }}
                onRow={(record) => ({
                  onClick: () => handleStrategyClick(record),
                  className: selectedStrategy?.id === record.id ? 'bg-primary/5' : '',
                })}
              />
            )}
          </Card>
        </Col>
        
        {/* 策略详情和编辑器 */}
        <Col xs={24} md={16}>
          {selectedStrategy ? (
            <Card title="策略详情" className="mb-6">
              <Tabs defaultActiveKey="info">
                <TabPane tab="基本信息" key="info">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-medium mb-2">策略信息</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-gray-medium">策略名称:</span>
                          <span className="ml-2">{selectedStrategy.name}</span>
                        </div>
                        <div>
                          <span className="text-gray-medium">策略类型:</span>
                          <span className="ml-2">{selectedStrategy.type}</span>
                        </div>
                        <div>
                          <span className="text-gray-medium">创建时间:</span>
                          <span className="ml-2">{new Date(selectedStrategy.createdAt).toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-gray-medium">状态:</span>
                          <span className={`ml-2 ${selectedStrategy.enabled ? 'text-success' : 'text-gray-medium'}`}>
                            {selectedStrategy.enabled ? '启用' : '禁用'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-2">策略描述</h3>
                      <p>{selectedStrategy.description || '无描述'}</p>
                    </div>
                  </div>
                </TabPane>
                <TabPane tab="参数配置" key="params">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium mb-2">策略参数</h3>
                    {selectedStrategy.parameters && Object.entries(selectedStrategy.parameters).map(([key, value]) => (
                      <div key={key} className="mb-2">
                        <span className="text-gray-medium">{key}:</span>
                        <span className="ml-2">{value}</span>
                      </div>
                    ))}
                  </div>
                </TabPane>
                <TabPane tab="回测分析" key="backtest">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium mb-2">回测配置</h3>
                    <Form layout="vertical">
                      <Form.Item label="时间范围">
                        <Select
                          style={{ width: 200 }}
                          defaultValue="1y"
                          onChange={(value) => setBacktestParams(prev => ({ ...prev, timeRange: value }))}
                        >
                          <Option value="1m">1个月</Option>
                          <Option value="3m">3个月</Option>
                          <Option value="6m">6个月</Option>
                          <Option value="1y">1年</Option>
                          <Option value="3y">3年</Option>
                        </Select>
                      </Form.Item>
                      <Form.Item label="初始资金">
                        <Input
                          type="number"
                          defaultValue={1000000}
                          onChange={(e) => setBacktestParams(prev => ({ ...prev, initialCapital: e.target.value }))}
                        />
                      </Form.Item>
                      <Button
                        type="primary"
                        onClick={handleRunBacktest}
                        loading={backtestLoading}
                      >
                        运行回测
                      </Button>
                    </Form>
                    
                    {backtestResult && (
                      <div className="mt-6">
                        <h3 className="text-lg font-medium mb-2">回测结果</h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-gray-medium">年化收益:</span>
                            <span className="ml-2 font-medium">{backtestResult.annualizedReturn}%</span>
                          </div>
                          <div>
                            <span className="text-gray-medium">最大回撤:</span>
                            <span className="ml-2 font-medium">{backtestResult.maxDrawdown}%</span>
                          </div>
                          <div>
                            <span className="text-gray-medium">夏普比率:</span>
                            <span className="ml-2 font-medium">{backtestResult.sharpeRatio}</span>
                          </div>
                          <div>
                            <span className="text-gray-medium">胜率:</span>
                            <span className="ml-2 font-medium">{backtestResult.winRate}%</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </TabPane>
              </Tabs>
            </Card>
          ) : (
            <Card className="h-96 flex items-center justify-center">
              <div className="text-center">
                <p className="text-gray-medium mb-4">请从左侧选择一个策略查看详情</p>
                <Button type="primary" onClick={handleCreateStrategy}>
                  创建新策略
                </Button>
              </div>
            </Card>
          )}
        </Col>
      </Row>
      
      {/* 策略编辑模态框 */}
      <Modal
        title={isEditMode ? '编辑策略' : '创建策略'}
        open={isModalOpen}
        onOk={handleFormSubmit}
        onCancel={() => setIsModalOpen(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="策略名称"
            rules={[{ required: true, message: '请输入策略名称' }]}
          >
            <Input placeholder="请输入策略名称" />
          </Form.Item>
          <Form.Item
            name="type"
            label="策略类型"
            rules={[{ required: true, message: '请选择策略类型' }]}
          >
            <Select placeholder="请选择策略类型">
              <Option value="trend">趋势跟踪</Option>
              <Option value="meanReversion">均值回归</Option>
              <Option value="momentum">动量策略</Option>
              <Option value="arbitrage">套利策略</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="description"
            label="策略描述"
          >
            <Input.TextArea placeholder="请输入策略描述" rows={4} />
          </Form.Item>
          <Form.Item
            name="parameters"
            label="策略参数"
          >
            <Input.TextArea placeholder="请输入策略参数 (JSON格式)" rows={4} />
          </Form.Item>
          <Form.Item
            name="enabled"
            label="启用策略"
          >
            <Switch defaultChecked />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default StrategySystem;
```

## 四、性能优化策略

### 1. 代码分割

- **路由级分割**：使用 React.lazy 和 Suspense 实现路由级代码分割
- **组件级分割**：将大型组件分割为独立的代码块
- **第三方库分割**：将第三方库分割为独立的代码块

```typescript
// src/routes/index.tsx
import React, { Suspense, lazy } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout } from '../components/layout';
import { Loading } from '../components/common/Loading';

const Dashboard = lazy(() => import('../pages/dashboard'));
const TimingSystem = lazy(() => import('../pages/timingSystem'));
const StrategySystem = lazy(() => import('../pages/strategySystem'));
const SignalMonitor = lazy(() => import('../pages/signalMonitor'));
const MarketOverview = lazy(() => import('../pages/marketOverview'));
const StockAnalysis = lazy(() => import('../pages/stockAnalysis'));
const Backtest = lazy(() => import('../pages/backtest'));
const Alert = lazy(() => import('../pages/alert'));
const User = lazy(() => import('../pages/user'));
const Login = lazy(() => import('../pages/login'));
const Register = lazy(() => import('../pages/register'));

const router = createBrowserRouter([
  // 路由配置
]);

export const AppRouter = () => {
  return (
    <Suspense fallback={<Loading />}>
      <RouterProvider router={router} />
    </Suspense>
  );
};
```

### 2. 渲染优化

- **使用 React.memo**：缓存组件渲染结果，避免不必要的重渲染
- **使用 useMemo**：缓存计算结果，避免重复计算
- **使用 useCallback**：缓存函数引用，避免不必要的回调函数创建
- **虚拟滚动**：使用虚拟滚动处理长列表，减少 DOM 节点数量

```typescript
// src/components/common/VirtualList.tsx
import React, { useMemo, useRef, useEffect } from 'react';

interface VirtualListProps {
  items: any[];
  itemHeight: number;
  renderItem: (item: any, index: number) => React.ReactNode;
  width?: string | number;
  height?: string | number;
}

export const VirtualList: React.FC<VirtualListProps> = ({
  items,
  itemHeight,
  renderItem,
  width = '100%',
  height = 500,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = React.useState(0);
  
  const handleScroll = () => {
    if (containerRef.current) {
      setScrollTop(containerRef.current.scrollTop);
    }
  };
  
  const visibleItems = useMemo(() => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(
      Math.ceil((scrollTop + height) / itemHeight) + 1,
      items.length
    );
    return items.slice(startIndex, endIndex);
  }, [scrollTop, itemHeight, height, items]);
  
  const offsetTop = useMemo(() => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    return startIndex * itemHeight;
  }, [scrollTop, itemHeight]);
  
  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      style={{
        width,
        height,
        overflow: 'auto',
        position: 'relative',
      }}
    >
      <div
        style={{
          height: items.length * itemHeight,
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: offsetTop,
          }}
        >
          {visibleItems.map((item, index) => (
            <div key={item.id} style={{ height: itemHeight }}>
              {renderItem(item, index)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
```

### 3. 网络优化

- **HTTP 缓存**：设置合理的缓存策略，减少重复请求
- **资源压缩**：使用 gzip/brotli 压缩静态资源
- **CDN 加速**：使用 CDN 加速静态资源加载
- **图片优化**：使用适当的图片格式和尺寸，懒加载图片
- **API 优化**：使用 GraphQL 减少过度获取，实现批量请求

### 4. 内存优化

- **清理副作用**：在 useEffect 中清理定时器、事件监听器等
- **避免内存泄漏**：及时取消未完成的网络请求
- **使用 WeakMap/WeakSet**：存储临时数据，避免内存泄漏
- **合理使用闭包**：避免创建不必要的闭包

```typescript
// src/hooks/useAbortableFetch.ts
import { useState, useEffect, useRef } from 'react';

export function useAbortableFetch<T>(url: string, options?: RequestInit) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  
  useEffect(() => {
    const abortController = new AbortController();
    abortControllerRef.current = abortController;
    
    setLoading(true);
    setError(null);
    
    fetch(url, {
      ...options,
      signal: abortController.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') {
          console.log('Fetch aborted');
        } else {
          setError(err);
          setLoading(false);
        }
      });
    
    return () => {
      abortController.abort();
    };
  }, [url, options]);
  
  const abort = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  };
  
  return { data, loading, error, abort };
}
```

### 5. 构建优化

- **Tree Shaking**：移除未使用的代码
- **代码压缩**：使用 Terser 压缩 JavaScript 代码
- **CSS 提取**：将 CSS 提取到单独的文件中
- **预加载**：使用 preload 和 prefetch 优化资源加载顺序

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2015',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          antd: ['antd'],
          echarts: ['echarts'],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
      '/ws': {
        target: 'ws://localhost:8000',
        ws: true,
        changeOrigin: true,
      },
    },
  },
});
```

## 五、总结

本技术实现方案基于 React 18 + TypeScript + Ant Design Pro + ECharts + WebSocket 技术栈，为 QuantAI 平台提供了完整的前端实现方案。方案涵盖了实时数据推送、数据可视化、状态管理、大模型集成等核心功能，并提供了详细的页面实现和性能优化策略。

通过本方案的实施，可以构建一个高性能、可维护、用户体验良好的量化交易平台前端，为用户提供实时、直观的市场分析和交易信号，帮助用户做出更明智的投资决策。
