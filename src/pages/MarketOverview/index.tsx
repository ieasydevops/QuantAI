import React, { useEffect } from 'react';
import { Card, Row, Col, Table, Tag, Alert } from 'antd';
import { useMarketStore } from '../../stores/market';
import LineChart from '../../components/Charts/LineChart';
import SectorFlow from '../../components/Market/SectorFlow';
import MarketStatus from '../../components/Market/MarketStatus';
import useDefaultWebSocket from '../../hooks/useWebSocket';

const MarketOverview: React.FC = () => {
  // 使用WebSocket钩子
  const { isConnected } = useDefaultWebSocket();

  // 模拟市场数据
  const marketData = {
    indices: [
      { code: '000001', name: '上证指数', price: 3852.17, change: 47.23, changePercent: 1.25 },
      { code: '399001', name: '深证成指', price: 12835.42, change: 187.65, changePercent: 1.49 },
      { code: '399006', name: '创业板指', price: 2156.34, change: -8.76, changePercent: -0.40 },
      { code: '000016', name: '上证50', price: 2987.56, change: 32.45, changePercent: 1.10 },
      { code: '000300', name: '沪深300', price: 4215.78, change: 56.32, changePercent: 1.36 },
      { code: '000905', name: '中证500', price: 6892.34, change: 89.76, changePercent: 1.32 },
    ],
    trends: {
      xAxis: ['9:30', '10:00', '10:30', '11:00', '11:30', '13:30', '14:00', '14:30', '15:00'],
      series: [
        {
          name: '上证指数',
          data: [3820, 3835, 3828, 3840, 3832, 3845, 3850, 3848, 3852],
          color: '#1890ff',
        },
        {
          name: '深证成指',
          data: [12700, 12750, 12730, 12780, 12760, 12800, 12820, 12830, 12835],
          color: '#52c41a',
        },
        {
          name: '创业板指',
          data: [2180, 2175, 2185, 2178, 2170, 2165, 2160, 2158, 2156],
          color: '#722ed1',
        },
      ],
    },
  };

  // 模拟行业板块数据
  const sectorData = [
    { name: '计算机', change: 3.25, volume: 285.6, amount: 125.3 },
    { name: '通信', change: 2.87, volume: 198.4, amount: 92.7 },
    { name: '电子', change: 2.56, volume: 312.8, amount: 145.2 },
    { name: '传媒', change: 2.34, volume: 167.5, amount: 78.9 },
    { name: '新能源', change: 1.98, volume: 245.7, amount: 112.5 },
    { name: '医药', change: 1.56, volume: 213.4, amount: 98.7 },
    { name: '银行', change: 0.87, volume: 156.3, amount: 72.5 },
    { name: '房地产', change: 0.56, volume: 134.2, amount: 62.8 },
    { name: '钢铁', change: -0.34, volume: 98.7, amount: 45.6 },
    { name: '煤炭', change: -0.67, volume: 87.5, amount: 41.2 },
  ];

  // 模拟个股异动数据
  const stockAnomalyData = [
    { code: '600000', name: '浦发银行', price: 8.75, change: 10.02, volume: 1256789, amount: 10998765 },
    { code: '600519', name: '贵州茅台', price: 1687.50, change: 5.23, volume: 234567, amount: 395678901 },
    { code: '000001', name: '平安银行', price: 12.34, change: 4.87, volume: 3456789, amount: 42654321 },
    { code: '000858', name: '五粮液', price: 145.67, change: 3.98, volume: 1234567, amount: 179876543 },
    { code: '601318', name: '中国平安', price: 45.67, change: 3.45, volume: 2345678, amount: 107089765 },
    { code: '600036', name: '招商银行', price: 38.76, change: 3.12, volume: 1876543, amount: 72765432 },
    { code: '601888', name: '中国中免', price: 189.56, change: -2.87, volume: 987654, amount: -187654321 },
    { code: '601988', name: '中国银行', price: 3.45, change: -1.43, volume: 2345678, amount: -8087654 },
  ];

  // 表格列定义
  const sectorColumns = [
    { title: '行业名称', dataIndex: 'name', key: 'name', render: (text: string) => <span className="text-white">{text}</span> },
    { 
      title: '涨跌幅', 
      dataIndex: 'change', 
      key: 'change', 
      render: (text: number) => (
        <span className={text >= 0 ? 'text-success' : 'text-error'}>
          {text >= 0 ? '+' : ''}{text}%
        </span>
      )
    },
    { title: '成交量(亿)', dataIndex: 'volume', key: 'volume', render: (text: number) => <span className="text-white">{text.toFixed(1)}</span> },
    { title: '成交额(亿)', dataIndex: 'amount', key: 'amount', render: (text: number) => <span className="text-white">{text.toFixed(1)}</span> },
  ];

  const stockColumns = [
    { title: '股票代码', dataIndex: 'code', key: 'code', render: (text: string) => <span className="text-white">{text}</span> },
    { title: '股票名称', dataIndex: 'name', key: 'name', render: (text: string) => <span className="text-white">{text}</span> },
    { title: '最新价', dataIndex: 'price', key: 'price', render: (text: number) => <span className="text-white">{text.toFixed(2)}</span> },
    { 
      title: '涨跌幅', 
      dataIndex: 'change', 
      key: 'change', 
      render: (text: number) => (
        <span className={text >= 0 ? 'text-success' : 'text-error'}>
          {text >= 0 ? '+' : ''}{text}%
        </span>
      )
    },
    { title: '成交量', dataIndex: 'volume', key: 'volume', render: (text: number) => <span className="text-white">{text.toLocaleString()}</span> },
    { title: '成交额', dataIndex: 'amount', key: 'amount', render: (text: number) => <span className="text-white">{text.toLocaleString()}</span> },
  ];

  return (
    <div className="market-overview">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">市场概览</h1>
        <p className="text-medium-gray">实时掌握市场动态，把握行业板块机会</p>
      </div>

      {/* WebSocket 连接状态 */}
      <div className="mb-6">
        <Alert
          message={`WebSocket 连接状态: ${isConnected ? '已连接' : '未连接'}`}
          type={isConnected ? 'success' : 'error'}
          showIcon
          className="bg-dark-gray border-medium-gray"
        />
      </div>

      {/* 主要指数卡片 */}
      <Row gutter={[16, 16]} className="mb-6">
        {marketData.indices.map((index) => (
          <Col key={index.code} xs={24} sm={12} md={8} lg={4}>
            <Card className="bg-dark-gray border-medium-gray/30 card-hover">
              <div className="text-medium-gray text-sm mb-1">{index.name}</div>
              <div className="text-2xl font-bold text-white mb-1">{index.price.toFixed(2)}</div>
              <div className={index.change >= 0 ? 'text-success' : 'text-error'}>
                {index.change >= 0 ? '+' : ''}{index.change.toFixed(2)} ({index.changePercent.toFixed(2)}%)
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 大盘指数走势 */}
      <Card className="bg-dark-gray border-medium-gray/30 mb-6">
        <h3 className="text-lg font-medium text-white mb-4">大盘指数走势</h3>
        <LineChart data={marketData.trends} height={400} />
      </Card>

      {/* 行业板块和个股异动 */}
      <Row gutter={[16, 16]} className="mb-6">
        {/* 行业板块 */}
        <Col xs={24} lg={12}>
          <Card className="bg-dark-gray border-medium-gray/30 h-full">
            <h3 className="text-lg font-medium text-white mb-4">行业板块涨跌幅</h3>
            <Table 
              dataSource={sectorData} 
              columns={sectorColumns} 
              rowKey="name"
              pagination={{ pageSize: 10 }}
              className="bg-dark-gray"
              scroll={{ y: 400 }}
            />
          </Card>
        </Col>

        {/* 个股异动 */}
        <Col xs={24} lg={12}>
          <Card className="bg-dark-gray border-medium-gray/30 h-full">
            <h3 className="text-lg font-medium text-white mb-4">个股异动</h3>
            <Table 
              dataSource={stockAnomalyData} 
              columns={stockColumns} 
              rowKey="code"
              pagination={{ pageSize: 10 }}
              className="bg-dark-gray"
              scroll={{ y: 400 }}
            />
          </Card>
        </Col>
      </Row>

      {/* 市场状态和资金流向 */}
      <Row gutter={[16, 16]} className="mb-6">
        {/* 市场状态 */}
        <Col xs={24} lg={12}>
          <Card className="bg-dark-gray border-medium-gray/30 h-full">
            <h3 className="text-lg font-medium text-white mb-4">市场状态</h3>
            <MarketStatus />
          </Card>
        </Col>

        {/* 资金流向 */}
        <Col xs={24} lg={12}>
          <Card className="bg-dark-gray border-medium-gray/30 h-full">
            <h3 className="text-lg font-medium text-white mb-4">资金流向</h3>
            <SectorFlow />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default MarketOverview;
