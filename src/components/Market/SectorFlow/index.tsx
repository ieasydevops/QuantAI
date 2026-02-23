import React from 'react';
import { Card, Table } from 'antd';

interface SectorFlowProps {
  height?: number;
  data?: {
    name: string;
    inflow: number;
    change: number;
    volume: number;
  }[];
}

const SectorFlow: React.FC<SectorFlowProps> = ({ height, data }) => {
  const defaultData = [
    { name: '半导体', inflow: 12.5, change: 2.8, volume: 1200000 },
    { name: '人工智能', inflow: 9.8, change: 3.2, volume: 980000 },
    { name: '新能源', inflow: 7.2, change: 1.5, volume: 850000 },
    { name: '医药', inflow: -3.5, change: -0.8, volume: 650000 },
    { name: '银行', inflow: -5.2, change: -1.2, volume: 520000 },
  ];

  const sectorData = data || defaultData;

  const columns = [
    {
      title: '板块名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '资金流入(亿)',
      dataIndex: 'inflow',
      key: 'inflow',
      render: (value: number) => (
        <span style={{ color: value >= 0 ? '#cf1322' : '#3f8600' }}>
          {value >= 0 ? '+' : ''}{value}
        </span>
      ),
    },
    {
      title: '涨跌幅(%)',
      dataIndex: 'change',
      key: 'change',
      render: (value: number) => (
        <span style={{ color: value >= 0 ? '#cf1322' : '#3f8600' }}>
          {value >= 0 ? '+' : ''}{value}
        </span>
      ),
    },
    {
      title: '成交量(手)',
      dataIndex: 'volume',
      key: 'volume',
      render: (value: number) => value.toLocaleString(),
    },
  ];

  return (
    <Card title="板块资金流" className="sector-flow" style={{ height }}>
      <Table
        dataSource={sectorData}
        columns={columns}
        rowKey="name"
        pagination={false}
        size="small"
      />
    </Card>
  );
};

export default SectorFlow;