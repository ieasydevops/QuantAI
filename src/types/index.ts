
export enum MarketStatus {
  UPTREND = '指数主升',
  SIDEWAYS = '指数震荡',
  DOWNTREND = '指数下跌'
}

export enum TradingPosition {
  HEAVY = '重仓做',
  HALF = '半仓',
  NONE = '不做'
}

export interface StockSelection {
  code: string;
  name: string;
  mode: string;
  sector: string;
  price: number;
  change: number;
  entryPrice: number;
  entryChange: number;
  pnl?: number;
  concepts?: string[];
  intradayData?: any[];
  klineData?: any[];
}

export interface MarketTheme {
  name: string;
  heat: number;
  change: number;
  stocks: string[];
}

export interface NewsItem {
  id: string;
  time: string;
  title: string;
  content: string;
  impact: 'positive' | 'negative' | 'neutral';
  relatedSectors: string[];
  relatedStocks: string[];
}

export interface BacktestResult {
  winRate: number;
  profitRatio: number;
  maxDrawdown: number;
  trades: number;
  equityCurve: { date: string; value: number }[];
}
