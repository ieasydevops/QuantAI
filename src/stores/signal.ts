import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SignalState {
  // 信号列表
  signals: Array<{
    id: string;
    type: 'buy' | 'sell' | 'hold';
    stockCode: string;
    stockName: string;
    strength: 'strong' | 'medium' | 'weak';
    timestamp: string;
    analysis: string;
    historicalWinRate: number;
    averageReturn: number;
  }>;
  
  // 信号统计
  statistics: {
    total: number;
    today: number;
    urgent: number;
    buy: number;
    sell: number;
    hold: number;
  };
  
  // 信号趋势
  trends: {
    xAxis: string[];
    series: Array<{
      name: string;
      data: number[];
      color?: string;
    }>;
  };
  
  // 加载状态
  loading: boolean;
  error: string | null;
  
  // 操作方法
  setSignals: (signals: SignalState['signals']) => void;
  setStatistics: (statistics: SignalState['statistics']) => void;
  setTrends: (trends: SignalState['trends']) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  fetchSignals: () => Promise<void>;
  getSignalById: (id: string) => SignalState['signals'][0] | undefined;
  filterSignals: (filters: {
    type?: string;
    strength?: string;
    timeRange?: [string, string];
  }) => SignalState['signals'];
}

// 创建信号状态管理
export const useSignalStore = create<SignalState>()(
  persist(
    (set, get) => ({
      // 初始状态
      signals: [],
      statistics: {
        total: 0,
        today: 0,
        urgent: 0,
        buy: 0,
        sell: 0,
        hold: 0,
      },
      trends: {
        xAxis: [],
        series: [],
      },
      loading: false,
      error: null,
      
      // 操作方法
      setSignals: (signals) => set({ signals }),
      setStatistics: (statistics) => set({ statistics }),
      setTrends: (trends) => set({ trends }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      
      // 获取信号
      fetchSignals: async () => {
        set({ loading: true, error: null });
        try {
          // 模拟API调用
          // 实际项目中，这里应该调用真实的API
          const mockSignals = [
            {
              id: '1',
              type: 'buy' as const,
              stockCode: '600001',
              stockName: '浦发银行',
              strength: 'strong' as const,
              timestamp: new Date().toISOString(),
              analysis: '技术指标金叉，成交量放大，建议买入',
              historicalWinRate: 85.5,
              averageReturn: 12.3,
            },
            {
              id: '2',
              type: 'sell' as const,
              stockCode: '600002',
              stockName: '齐鲁银行',
              strength: 'medium' as const,
              timestamp: new Date().toISOString(),
              analysis: '技术指标死叉，成交量萎缩，建议卖出',
              historicalWinRate: 78.2,
              averageReturn: -8.5,
            },
            {
              id: '3',
              type: 'hold' as const,
              stockCode: '600003',
              stockName: '华夏银行',
              strength: 'weak' as const,
              timestamp: new Date().toISOString(),
              analysis: '技术指标中性，建议持有观望',
              historicalWinRate: 65.8,
              averageReturn: 3.2,
            },
          ];
          
          const mockStatistics = {
            total: 128,
            today: 23,
            urgent: 5,
            buy: 15,
            sell: 5,
            hold: 3,
          };
          
          const mockTrends = {
            xAxis: ['9:30', '10:00', '10:30', '11:00', '11:30', '13:30', '14:00', '14:30', '15:00'],
            series: [
              {
                name: '信号数量',
                data: [5, 8, 12, 15, 18, 20, 21, 22, 23],
                color: '#faad14',
              },
            ],
          };
          
          // 模拟网络延迟
          await new Promise(resolve => setTimeout(resolve, 500));
          
          // 更新状态
          set({
            signals: mockSignals,
            statistics: mockStatistics,
            trends: mockTrends,
            loading: false,
            error: null,
          });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : '获取信号失败',
            loading: false,
          });
        }
      },
      
      // 根据ID获取信号
      getSignalById: (id) => {
        const { signals } = get();
        return signals.find(signal => signal.id === id);
      },
      
      // 筛选信号
      filterSignals: (filters) => {
        const { signals } = get();
        return signals.filter(signal => {
          if (filters.type && signal.type !== filters.type) return false;
          if (filters.strength && signal.strength !== filters.strength) return false;
          if (filters.timeRange) {
            const [start, end] = filters.timeRange;
            const signalTime = new Date(signal.timestamp).getTime();
            const startTime = new Date(start).getTime();
            const endTime = new Date(end).getTime();
            if (signalTime < startTime || signalTime > endTime) return false;
          }
          return true;
        });
      },
    }),
    {
      name: 'signal-storage', // 存储名称
      partialize: (state) => ({
        signals: state.signals,
        statistics: state.statistics,
        trends: state.trends,
      }),
    }
  )
);