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
  height?: number;
  options?: echarts.EChartsOption;
}

const LineChart: React.FC<LineChartProps> = ({ data, height = 300, options = {} }) => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = echarts.init(chartRef.current);

    const defaultOptions: echarts.EChartsOption = {
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(15, 15, 15, 0.9)',
        borderColor: '#374151',
        textStyle: {
          color: '#f3f4f6',
        },
      },
      legend: {
        data: data.series.map(item => item.name),
        top: 0,
        textStyle: {
          color: '#6b7280',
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
        boundaryGap: false,
        data: data.xAxis,
        axisLine: {
          lineStyle: {
            color: '#374151',
          },
        },
        axisLabel: {
          color: '#6b7280',
        },
      },
      yAxis: {
        type: 'value',
        axisLine: {
          lineStyle: {
            color: '#374151',
          },
        },
        axisLabel: {
          color: '#6b7280',
        },
        splitLine: {
          lineStyle: {
            color: '#1f2937',
          },
        },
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
      style={{ height: `${height}px`, width: '100%' }}
    />
  );
};

export default LineChart;