import React from 'react';
import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';

interface GaugeChartProps {
  value: number;
  height?: number;
  width?: number;
  min?: number;
  max?: number;
  title?: string;
}

const GaugeChart: React.FC<GaugeChartProps> = ({
  value,
  height = 100,
  width = 100,
  min = 0,
  max = 100,
  title,
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (chartRef.current) {
      // 初始化图表实例
      chartInstance.current = echarts.init(chartRef.current);

      // 配置图表
      const option = {
        series: [
          {
            type: 'gauge',
            startAngle: 90,
            endAngle: -270,
            pointer: {
              show: false,
            },
            progress: {
              show: true,
              overlap: false,
              roundCap: true,
              clip: false,
              itemStyle: {
                color: value > 70 ? '#f5222d' : value > 40 ? '#1890ff' : '#52c41a',
              },
            },
            axisLine: {
              lineStyle: {
                width: 6,
              },
            },
            splitLine: {
              show: false,
            },
            axisTick: {
              show: false,
            },
            axisLabel: {
              show: false,
            },
            detail: {
              show: false,
            },
            data: [
              {
                value: value,
              },
            ],
          },
        ],
      };

      // 渲染图表
      chartInstance.current.setOption(option);

      // 响应窗口大小变化
      const handleResize = () => {
        chartInstance.current?.resize();
      };

      window.addEventListener('resize', handleResize);

      // 清理函数
      return () => {
        window.removeEventListener('resize', handleResize);
        chartInstance.current?.dispose();
      };
    }
  }, [value, height, width, min, max]);

  return (
    <div
      ref={chartRef}
      style={{
        height: `${height}px`,
        width: `${width}px`,
      }}
    />
  );
};

export default GaugeChart;