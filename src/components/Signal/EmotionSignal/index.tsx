import React from 'react';
import { Card, Row, Col, Tag } from 'antd';
import SignalChart from '../../Charts/SignalChart';

interface EmotionSignalProps {
  type?: 'emotion1' | 'emotion2';
  compact?: boolean;
  data?: {
    date: string;
    value: number;
  }[];
}

const EmotionSignal: React.FC<EmotionSignalProps> = ({ type = 'emotion1', compact = false, data }) => {
  const generateMockData = () => {
    const result = [];
    const now = new Date();
    for (let i = 30; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      result.push({
        date: date.toISOString().split('T')[0],
        value: Math.random() * 100,
      });
    }
    return result;
  };

  const emotionData = data || generateMockData();

  if (compact) {
    return (
      <div className="emotion-signal-compact">
        <div className="emotion-summary">
          <Tag color={type === 'emotion1' ? 'blue' : 'green'}>
            {type === 'emotion1' ? '情绪研判一号' : '情绪研判二号'}
          </Tag>
          <div className="emotion-value">
            {Math.round(emotionData[emotionData.length - 1].value)}分
          </div>
        </div>
        <SignalChart
          type={type}
          height={150}
          data={emotionData.slice(-10)}
        />
      </div>
    );
  }

  return (
    <Card 
      title={type === 'emotion1' ? '情绪研判一号' : '情绪研判二号（连板监控）'} 
      className="emotion-signal"
    >
      <Row gutter={16}>
        <Col span={24}>
          <SignalChart
            type={type}
            height={300}
            showThresholds={true}
            data={emotionData}
          />
        </Col>
        <Col span={24}>
          <div className="emotion-rules mt-4">
            <h4>使用规则：</h4>
            <ul>
              {type === 'emotion1' ? (
                <>
                  <li>多头环境 + 情绪指标低于零轴 = 二次介入点</li>
                  <li>空头环境 + 情绪指标高于90分 = 反弹高点</li>
                </>
              ) : (
                <>
                  <li>9:25:01 精确信号：当出现'变'或'起'字信号时，表明当天可能有连板机会</li>
                  <li>连板高度超过5板时，注意高位风险</li>
                </>
              )}
            </ul>
          </div>
        </Col>
      </Row>
    </Card>
  );
};

export default EmotionSignal;