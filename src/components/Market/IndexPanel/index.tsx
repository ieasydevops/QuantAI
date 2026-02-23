import React from 'react';
import { Card, Statistic, Row, Col } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';

interface IndexPanelProps {
  data?: {
    shIndex: number;
    shChange: number;
    szIndex: number;
    szChange: number;
    cybIndex: number;
    cybChange: number;
    kcbIndex: number;
    kcbChange: number;
  };
}

const IndexPanel: React.FC<IndexPanelProps> = ({ data }) => {
  const defaultData = {
    shIndex: 3250.00,
    shChange: 0.85,
    szIndex: 10500.00,
    szChange: 1.20,
    cybIndex: 2100.00,
    cybChange: 1.50,
    kcbIndex: 850.00,
    kcbChange: 2.10,
  };

  const indexData = data || defaultData;

  return (
    <Card title="指数面板" className="index-panel">
      <Row gutter={16}>
        <Col span={6}>
          <Statistic
            title="上证指数"
            value={indexData.shIndex}
            precision={2}
            valueStyle={{ color: indexData.shChange >= 0 ? '#cf1322' : '#3f8600' }}
            prefix={indexData.shChange >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
            suffix={`(${indexData.shChange}%)`}
          />
        </Col>
        <Col span={6}>
          <Statistic
            title="深证成指"
            value={indexData.szIndex}
            precision={2}
            valueStyle={{ color: indexData.szChange >= 0 ? '#cf1322' : '#3f8600' }}
            prefix={indexData.szChange >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
            suffix={`(${indexData.szChange}%)`}
          />
        </Col>
        <Col span={6}>
          <Statistic
            title="创业板指"
            value={indexData.cybIndex}
            precision={2}
            valueStyle={{ color: indexData.cybChange >= 0 ? '#cf1322' : '#3f8600' }}
            prefix={indexData.cybChange >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
            suffix={`(${indexData.cybChange}%)`}
          />
        </Col>
        <Col span={6}>
          <Statistic
            title="科创板"
            value={indexData.kcbIndex}
            precision={2}
            valueStyle={{ color: indexData.kcbChange >= 0 ? '#cf1322' : '#3f8600' }}
            prefix={indexData.kcbChange >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
            suffix={`(${indexData.kcbChange}%)`}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default IndexPanel;