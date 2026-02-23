import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface HeatMapProps {
  data?: any[];
  height?: number;
  title?: string;
}

const HeatMap: React.FC<HeatMapProps> = ({ 
  data, 
  height = 300, 
  title = '板块热力图' 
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
      const option = {
        title: {
          text: title,
          left: 'center',
        },
        tooltip: {
          position: 'top',
        },
        grid: {
          height: '60%',
          top: '10%',
        },
        xAxis: {
          type: 'category',
          data: data?.map(item => item.name) || [],
          splitArea: {
            show: true,
          },
        },
        yAxis: {
          type: 'category',
          data: ['涨跌幅'],
          splitArea: {
            show: true,
          },
        },
        visualMap: {
          min: -10,
          max: 10,
          calculable: true,
          orient: 'horizontal',
          left: 'center',
          bottom: '5%',
          inRange: {
            color: ['#313695', '#4575b4', '#74add1', '#abd9e9', '#e0f3f8', '#ffffbf', '#fee090', '#fdae61', '#f46d43', '#d73027', '#a50026'],
          },
        },
        series: [
          {
            name: '涨跌幅',
            type: 'heatmap',
            data: data?.map(item => [item.name, '涨跌幅', item.value]) || [],
            label: {
              show: true,
            },
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
              },
            },
          },
        ],
      };
      chartInstance.current.setOption(option);
    }
  }, [data, title]);

  return <div ref={chartRef} style={{ width: '100%', height: `${height}px` }} />;
};

export default HeatMap;