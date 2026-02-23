import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface KLineChartProps {
  data?: any;
  signals?: any[];
  height?: number;
  showMA?: boolean;
  showMACD?: boolean;
  showSignals?: boolean;
  signalTypes?: string[];
  symbol?: string;
  type?: string;
}

const KLineChart: React.FC<KLineChartProps> = ({ 
  data, 
  signals, 
  height = 400, 
  showMA = false, 
  showMACD = false, 
  showSignals = false,
  signalTypes = ['zhuan', 'kong', 'duo'],
  symbol,
  type
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts>();

  useEffect(() => {
    if (chartRef.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    return () => {
      chartInstance.current?.dispose();
    };
  }, []);

  useEffect(() => {
    if (chartInstance.current && data) {
      let option = {};
      
      // 检查数据结构类型
      if (Array.isArray(data)) {
        // 传统K线数据数组
        option = {
          title: {
            text: type === 'etf-portfolio' ? 'ETF组合表现' : type === 'lianban' ? '连板监控' : symbol ? `${symbol} K线图` : 'K线图',
            left: 'center',
          },
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'cross',
            },
          },
          xAxis: {
            type: 'category',
            data: data.map(item => item.date),
          },
          yAxis: {
            type: 'value',
            scale: true,
          },
          series: [
            {
              type: 'candlestick',
              data: data.map(item => [item.open, item.close, item.low, item.high]),
              itemStyle: {
                color: '#ef232a',
                color0: '#14b143',
                borderColor: '#ef232a',
                borderColor0: '#14b143',
              },
              markPoint: {
                data: showSignals && signals?.map(signal => ({
                  name: signal.type,
                  coord: [signal.date, signal.price],
                  value: signal.type,
                  itemStyle: {
                    color: signal.type === '多' ? 'red' : signal.type === '空' ? 'green' : 'orange',
                  },
                })),
              },
            },
          ],
        };
      } else {
        // 自定义数据结构（指数择时数据）
        option = {
          title: {
            text: symbol ? `${symbol} 指数择时` : '指数择时',
            left: 'center',
          },
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'cross',
            },
          },
          xAxis: {
            type: 'category',
            data: data.xAxis,
          },
          yAxis: {
            type: 'value',
            scale: true,
            axisLabel: {
              formatter: '{value}',
            },
          },
          series: data.series.map((series: any) => ({
            name: series.name,
            type: series.type === 'scatter' ? 'scatter' : 'line',
            data: series.data,
            itemStyle: {
              color: series.color,
            },
            symbolSize: series.type === 'scatter' ? 8 : 2,
          })),
          markLine: {
            data: [
              {
                name: '支撑位',
                yAxis: data.support,
                lineStyle: {
                  color: '#52c41a',
                },
                label: {
                  formatter: '支撑位: {c}',
                },
              },
              {
                name: '阻力位',
                yAxis: data.resistance,
                lineStyle: {
                  color: '#f5222d',
                },
                label: {
                  formatter: '阻力位: {c}',
                },
              },
            ],
          },
        };
      }
      
      chartInstance.current.setOption(option);
    }
  }, [data, signals, showSignals, symbol, type]);

  return <div ref={chartRef} style={{ width: '100%', height: `${height}px` }} />;
};

export default KLineChart;