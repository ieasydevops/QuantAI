import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface SignalChartProps {
  type: string;
  height?: number;
  showThresholds?: boolean;
  data?: any[];
}

const SignalChart: React.FC<SignalChartProps> = ({ 
  type, 
  height = 300, 
  showThresholds = false,
  data 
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
    if (chartInstance.current) {
      const title = type === 'emotion1' ? '情绪研判一号' : '情绪研判二号';
      
      const option = {
        title: {
          text: title,
          left: 'center',
        },
        tooltip: {
          trigger: 'axis',
        },
        xAxis: {
          type: 'category',
          data: data?.map(item => item.date) || [],
        },
        yAxis: {
          type: 'value',
          min: 0,
          max: 100,
          axisLabel: {
            formatter: '{value}分',
          },
        },
        series: [
          {
            data: data?.map(item => item.value) || [],
            type: 'line',
            smooth: true,
            itemStyle: {
              color: type === 'emotion1' ? '#1890ff' : '#52c41a',
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: type === 'emotion1' ? 'rgba(24, 144, 255, 0.3)' : 'rgba(82, 196, 26, 0.3)',
                },
                {
                  offset: 1,
                  color: type === 'emotion1' ? 'rgba(24, 144, 255, 0.1)' : 'rgba(82, 196, 26, 0.1)',
                },
              ]),
            },
          },
        ],
        graphic: showThresholds ? [
          {
            type: 'line',
            shape: {
              x1: '0%',
              y1: '30%',
              x2: '100%',
              y2: '30%',
            },
            style: {
              stroke: '#faad14',
              lineWidth: 1,
              lineDash: [5, 5],
            },
          },
          {
            type: 'text',
            left: '10%',
            top: '25%',
            style: {
              text: '30分 (低位)',
              fontSize: 12,
              fill: '#faad14',
            },
          },
          {
            type: 'line',
            shape: {
              x1: '0%',
              y1: '70%',
              x2: '100%',
              y2: '70%',
            },
            style: {
              stroke: '#f5222d',
              lineWidth: 1,
              lineDash: [5, 5],
            },
          },
          {
            type: 'text',
            left: '10%',
            top: '65%',
            style: {
              text: '70分 (高位)',
              fontSize: 12,
              fill: '#f5222d',
            },
          },
        ] : [],
      };
      chartInstance.current.setOption(option);
    }
  }, [type, height, showThresholds, data]);

  return <div ref={chartRef} style={{ width: '100%', height: `${height}px` }} />;
};

export default SignalChart;