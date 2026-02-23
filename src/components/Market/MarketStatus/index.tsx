import React from 'react';
import { Card, Row, Col, Tag } from 'antd';

interface MarketStatusProps {
  data?: {
    marketStatus: 'bull' | 'bear' | 'neutral';
    emotionScore: number;
    lianbanHeight: number;
    upStocks: number;
    downStocks: number;
    totalVolume: number;
  };
}

const MarketStatus: React.FC<MarketStatusProps> = ({ data }) => {
  const defaultData = {
    marketStatus: 'bull' as const,
    emotionScore: 75,
    lianbanHeight: 5,
    upStocks: 2800,
    downStocks: 1200,
    totalVolume: 8500000,
  };

  const statusData = data || defaultData;

  const getStatusText = (status: string) => {
    switch (status) {
      case 'bull':
        return '多头市场';
      case 'bear':
        return '空头市场';
      default:
        return '震荡市场';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'bull':
        return 'green';
      case 'bear':
        return 'red';
      default:
        return 'orange';
    }
  };

  return (
    <Card title="市场状态" className="market-status">
      <Row gutter={16}>
        <Col span={8}>
          <div className="status-item">
            <div className="status-label">市场状态</div>
            <div className="status-value">
              <Tag color={getStatusColor(statusData.marketStatus)}>
                {getStatusText(statusData.marketStatus)}
              </Tag>
            </div>
          </div>
        </Col>
        <Col span={8}>
          <div className="status-item">
            <div className="status-label">市场情绪</div>
            <div className="status-value">{statusData.emotionScore}分</div>
          </div>
        </Col>
        <Col span={8}>
          <div className="status-item">
            <div className="status-label">连板高度</div>
            <div className="status-value">{statusData.lianbanHeight}板</div>
          </div>
        </Col>
        <Col span={8}>
          <div className="status-item">
            <div className="status-label">上涨家数</div>
            <div className="status-value" style={{ color: '#cf1322' }}>
              {statusData.upStocks}
            </div>
          </div>
        </Col>
        <Col span={8}>
          <div className="status-item">
            <div className="status-label">下跌家数</div>
            <div className="status-value" style={{ color: '#3f8600' }}>
              {statusData.downStocks}
            </div>
          </div>
        </Col>
        <Col span={8}>
          <div className="status-item">
            <div className="status-label">总成交量(亿)</div>
            <div className="status-value">
              {(statusData.totalVolume / 10000).toFixed(2)}
            </div>
          </div>
        </Col>
      </Row>
    </Card>
  );
};

export default MarketStatus;