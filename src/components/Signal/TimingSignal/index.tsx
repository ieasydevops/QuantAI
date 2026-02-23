import React from 'react';
import { Card, Tag, Alert } from 'antd';

interface TimingSignalProps {
  compact?: boolean;
  data?: {
    type: 'zhuan' | 'kong' | 'duo';
    confidence: number;
    timestamp: number;
    indicators: {
      [key: string]: number;
    };
    description: string;
  }[];
}

const TimingSignal: React.FC<TimingSignalProps> = ({ compact = false, data }) => {
  const defaultData = [
    {
      type: 'zhuan' as const,
      confidence: 0.75,
      timestamp: Date.now(),
      indicators: {
        ma_diff: 12.5,
        macd_hist: 2.8,
      },
      description: '市场方向可能转变',
    },
    {
      type: 'kong' as const,
      confidence: 0.82,
      timestamp: Date.now() - 3600000,
      indicators: {
        rsi: 35,
        volume_ratio: 0.8,
      },
      description: '下跌风险增加',
    },
  ];

  const signalData = data || defaultData;

  const getSignalColor = (type: string) => {
    switch (type) {
      case 'zhuan':
        return 'orange';
      case 'kong':
        return 'red';
      case 'duo':
        return 'green';
      default:
        return 'blue';
    }
  };

  const getSignalText = (type: string) => {
    switch (type) {
      case 'zhuan':
        return '转信号';
      case 'kong':
        return '空信号';
      case 'duo':
        return '多信号';
      default:
        return '未知信号';
    }
  };

  if (compact) {
    return (
      <div className="timing-signal-compact">
        {signalData.map((signal, index) => (
          <Alert
            key={index}
            message={
              <div className="flex justify-between items-center">
                <span>
                  <Tag color={getSignalColor(signal.type)}>
                    {getSignalText(signal.type)}
                  </Tag>
                </span>
                <span>置信度: {Math.round(signal.confidence * 100)}%</span>
              </div>
            }
            description={signal.description}
            type={signal.type === 'kong' ? 'error' : signal.type === 'duo' ? 'success' : 'warning'}
            showIcon
            className="mb-2"
          />
        ))}
      </div>
    );
  }

  return (
    <Card title="择时信号" className="timing-signal">
      {signalData.map((signal, index) => (
        <div key={index} className="signal-item mb-4">
          <div className="flex justify-between items-center mb-2">
            <Tag color={getSignalColor(signal.type)} className="text-lg">
              {getSignalText(signal.type)}
            </Tag>
            <div className="flex items-center gap-2">
              <span>置信度: {Math.round(signal.confidence * 100)}%</span>
              <span className="text-gray-500 text-sm">
                {new Date(signal.timestamp).toLocaleTimeString()}
              </span>
            </div>
          </div>
          <div className="signal-description mb-2">
            {signal.description}
          </div>
          <div className="signal-indicators">
            {Object.entries(signal.indicators).map(([key, value]) => (
              <Tag key={key} className="mr-2 mb-2">
                {key}: {value}
              </Tag>
            ))}
          </div>
        </div>
      ))}
    </Card>
  );
};

export default TimingSignal;