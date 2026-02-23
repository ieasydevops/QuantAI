import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface MarketState {
  // 市场指数
  indices: Array<{
    code: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
  }>;
  
  // 市场走势
  trends: {
    xAxis: string[];
    series: Array<{
      name: string;
      data: number[];
      color?: string;
    }>;
  };
  
  // 板块数据
  sectors: Array<{
    code: string;
    name: string;
    changePercent: number;
    volume: number;
    amount: number;
  }>;
  
  // 个股异动
  anomalies: Array<{
    code: string;
    name: string;
    price: number;
    changePercent: number;
    volume: number;
    reason: string;
  }>;
  
  // 加载状态
  loading: boolean;
  error: string | null;
  
  // 操作方法
  setIndices: (indices: MarketState['indices']) => void;
  setTrends: (trends: MarketState['trends']) => void;
  setSectors: (sectors: MarketState['sectors']) => void;
  setAnomalies: (anomalies: MarketState['anomalies']) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  fetchMarketData: () => Promise<void>;
}

// 创建市场数据状态管理
export const useMarketStore = create<MarketState>()(
  persist(
    (set) => ({
      // 初始状态
      indices: [],
      trends: {
        xAxis: [],
        series: [],
      },
      sectors: [],
      anomalies: [],
      loading: false,
      error: null,
      
      // 操作方法
      setIndices: (indices) => set({ indices }),
      setTrends: (trends) => set({ trends }),
      setSectors: (sectors) => set({ sectors }),
      setAnomalies: (anomalies) => set({ anomalies }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      
      // 获取市场数据
      fetchMarketData: async () => {
        set({ loading: true, error: null });
        try {
          // 模拟API调用
          // 实际项目中，这里应该调用真实的API
          const mockData = {
            indices: [
              { code: '000001', name: '上证指数', price: 3852.17, change: 47.23, changePercent: 1.25 },
              { code: '399001', name: '深证成指', price: 12835.42, change: 187.65, changePercent: 1.49 },
              { code: '399006', name: '创业板指', price: 2156.34, change: -8.76, changePercent: -0.40 },
            ],
            trends: {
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
            },
            sectors: [
              { code: 'bank', name: '银行', changePercent: 2.15, volume: 123456789, amount: 1234567890 },
              { code: 'tech', name: '科技', changePercent: 1.87, volume: 987654321, amount: 9876543210 },
              { code: 'energy', name: '能源', changePercent: -0.56, volume: 567890123, amount: 5678901230 },
            ],
            anomalies: [
              { code: '600001', name: '浦发银行', price: 10.25, changePercent: 9.98, volume: 12345678, reason: '涨停' },
              { code: '600002', name: '齐鲁银行', price: 8.75, changePercent: -9.97, volume: 9876543, reason: '跌停' },
              { code: '600003', name: '华夏银行', price: 7.50, changePercent: 5.67, volume: 5678901, reason: '放量上涨' },
            ],
          };
          
          // 模拟网络延迟
          await new Promise(resolve => setTimeout(resolve, 500));
          
          // 更新状态
          set({
            indices: mockData.indices,
            trends: mockData.trends,
            sectors: mockData.sectors,
            anomalies: mockData.anomalies,
            loading: false,
            error: null,
          });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : '获取市场数据失败',
            loading: false,
          });
        }
      },
    }),
    {
      name: 'market-storage', // 存储名称
      partialize: (state) => ({
        indices: state.indices,
        trends: state.trends,
        sectors: state.sectors,
        anomalies: state.anomalies,
      }),
    }
  )
);