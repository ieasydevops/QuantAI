// 环境配置文件
export const env = {
  // API 基础路径
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  
  // WebSocket 路径
  WS_BASE_URL: import.meta.env.VITE_WS_BASE_URL || 'ws://localhost:8000/ws',
  
  // 大模型 API 配置
  LLM_API_KEY: import.meta.env.VITE_LLM_API_KEY || '',
  LLM_API_URL: import.meta.env.VITE_LLM_API_URL || 'https://api.openai.com/v1',
  
  // 应用配置
  APP_NAME: 'QuantAI 交易大师',
  APP_VERSION: '1.0.0',
  
  // 功能开关
  FEATURES: {
    WEBSOCKET: import.meta.env.VITE_FEATURE_WEBSOCKET !== 'false',
    LLM: import.meta.env.VITE_FEATURE_LLM !== 'false',
    BACKTEST: import.meta.env.VITE_FEATURE_BACKTEST !== 'false',
    ALERT: import.meta.env.VITE_FEATURE_ALERT !== 'false',
  },
  
  // 市场数据配置
  MARKET: {
    REFRESH_INTERVAL: 30000, // 市场数据刷新间隔（毫秒）
    MAX_HISTORY_DAYS: 365, // 最大历史数据天数
  },
  
  // 信号配置
  SIGNAL: {
    MAX_SIGNALS_PER_PAGE: 20, // 每页最大信号数量
    RETENTION_DAYS: 30, // 信号保留天数
  },
  
  // 策略配置
  STRATEGY: {
    MAX_PARAMS: 50, // 策略最大参数数量
    MAX_BACKTEST_DAYS: 1095, // 最大回测天数
  },
};

export default env;