import React, { useEffect } from 'react';
import { Card, Row, Col, Table, Tag, Alert, Badge, Space, Button, Tabs } from 'antd';
import { useSignalStore } from '../../stores/signal';
import LineChart from '../../components/Charts/LineChart';
import BacktestDashboard from '../../features/backtest/BacktestDashboard';
import useDefaultWebSocket from '../../hooks/useWebSocket';

const StrategySystem: React.FC = () => {
  // 使用WebSocket钩子
  const { isConnected } = useDefaultWebSocket();

  // 模拟策略数据
  const strategyData = {
    total: 25,
    running: 18,
    profitable: 15,
    performance: {
      xAxis: ['1月', '2月', '3月', '4月', '5月', '6月'],
      series: [
        {
          name: '策略收益',
          data: [5.2, 8.7, 12.3, 9.8, 15.6, 18.2],
          color: '#52c41a',
        },
        {
          name: '沪深300',
          data: [3.1, 5.2, 7.8, 6.5, 9.2, 11.5],
          color: '#1890ff',
        },
      ],
    },
  };

  // 模拟策略列表数据
  const strategyList = [
    {
      id: 1,
      name: '趋势跟踪策略',
      status: 'running',
      profit: 18.2,
      winRate: 65,
      drawdown: 12.5,
      Sharpe: 1.8,
      lastUpdate: '2024-01-15 14:30:25',
    },
    {
      id: 2,
      name: '均值回归策略',
      status: 'running',
      profit: 15.6,
      winRate: 60,
      drawdown: 10.2,
      Sharpe: 1.6,
      lastUpdate: '2024-01-15 14:25:18',
    },
    {
      id: 3,
      name: '动量策略',
      status: 'running',
      profit: 12.3,
      winRate: 58,
      drawdown: 15.3,
      Sharpe: 1.4,
      lastUpdate: '2024-01-15 14:20:45',
    },
    {
      id: 4,
      name: '价值投资策略',
      status: 'paused',
      profit: 9.8,
      winRate: 55,
      drawdown: 8.7,
      Sharpe: 1.2,
      lastUpdate: '2024-01-15 14:15:32',
    },
    {
      id: 5,
      name: '配对交易策略',
      status: 'running',
      profit: 8.7,
      winRate: 52,
      drawdown: 18.2,
      Sharpe: 1.1,
      lastUpdate: '2024-01-15 14:10:15',
    },
    {
      id: 6,
      name: '套利策略',
      status: 'stopped',
      profit: 5.2,
      winRate: 48,
      drawdown: 6.5,
      Sharpe: 0.9,
      lastUpdate: '2024-01-15 14:05:28',
    },
  ];

  // 表格列定义
  const columns = [
    {
      title: '策略名称',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <span className="text-white">{text}</span>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        let color = '';
        let text = '';
        switch (status) {
          case 'running':
            color = 'green';
            text = '运行中';
            break;
          case 'paused':
            color = 'orange';
            text = '暂停';
            break;
          case 'stopped':
            color = 'red';
            text = '停止';
            break;
          default:
            color = 'gray';
            text = '未知';
        }
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: '收益率',
      dataIndex: 'profit',
      key: 'profit',
      render: (profit: number) => (
        <span className="text-success font-medium">{profit.toFixed(2)}%</span>
      ),
    },
    {
      title: '胜率',
      dataIndex: 'winRate',
      key: 'winRate',
      render: (winRate: number) => <span className="text-white">{winRate}%</span>,
    },
    {
      title: '最大回撤',
      dataIndex: 'drawdown',
      key: 'drawdown',
      render: (drawdown: number) => <span className="text-error">{drawdown.toFixed(2)}%</span>,
    },
    {
      title: '夏普比率',
      dataIndex: 'Sharpe',
      key: 'Sharpe',
      render: (Sharpe: number) => <span className="text-white">{Sharpe.toFixed(2)}</span>,
    },
    {
      title: '最后更新',
      dataIndex: 'lastUpdate',
      key: 'lastUpdate',
      render: (lastUpdate: string) => <span className="text-medium-gray">{lastUpdate}</span>,
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space size="middle">
          <Button size="small" type="primary">查看详情</Button>
          <Button size="small">编辑</Button>
          <Button size="small">启动</Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="strategy-system">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">策略系统</h1>
        <p className="text-medium-gray">管理和监控交易策略</p>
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

      {/* 策略统计卡片 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={12} md={8} lg={6}>
          <Card className="bg-dark-gray border-medium-gray/30 card-hover">
            <div className="text-medium-gray text-sm mb-1">策略总数</div>
            <div className="text-2xl font-bold text-white mb-1">{strategyData.total}</div>
            <div className="text-medium-gray text-xs">运行中: {strategyData.running}</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8} lg={6}>
          <Card className="bg-dark-gray border-medium-gray/30 card-hover">
            <div className="text-medium-gray text-sm mb-1">盈利策略</div>
            <div className="text-2xl font-bold text-success mb-1">{strategyData.profitable}</div>
            <div className="text-medium-gray text-xs">盈利率: {(strategyData.profitable / strategyData.total * 100).toFixed(2)}%</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8} lg={6}>
          <Card className="bg-dark-gray border-medium-gray/30 card-hover">
            <div className="text-medium-gray text-sm mb-1">平均收益率</div>
            <div className="text-2xl font-bold text-success mb-1">{strategyData.performance.series[0].data[strategyData.performance.series[0].data.length - 1].toFixed(2)}%</div>
            <div className="text-medium-gray text-xs">优于沪深300 {(strategyData.performance.series[0].data[strategyData.performance.series[0].data.length - 1] - strategyData.performance.series[1].data[strategyData.performance.series[1].data.length - 1]).toFixed(2)}%</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8} lg={6}>
          <Card className="bg-dark-gray border-medium-gray/30 card-hover">
            <div className="text-medium-gray text-sm mb-1">策略表现</div>
            <div className="text-2xl font-bold text-white mb-1">优秀</div>
            <div className="text-medium-gray text-xs">基于夏普比率评估</div>
          </Card>
        </Col>
      </Row>

      {/* 策略性能图表 */}
      <Card className="bg-dark-gray border-medium-gray/30 mb-6">
        <h3 className="text-lg font-medium text-white mb-4">策略性能对比</h3>
        <LineChart data={strategyData.performance} height={400} />
      </Card>

      {/* 策略管理和回测 */}
      <Tabs
        defaultActiveKey="1"
        items={[
          {
            key: '1',
            label: '策略管理',
            children: (
              <Card className="bg-dark-gray border-medium-gray/30 mt-4">
                <div className="mb-4 flex justify-between items-center">
                  <h3 className="text-lg font-medium text-white">策略列表</h3>
                  <Button type="primary">创建新策略</Button>
                </div>
                <Table
                  dataSource={strategyList}
                  columns={columns}
                  rowKey="id"
                  pagination={{ pageSize: 10 }}
                  className="bg-dark-gray"
                  scroll={{ y: 600 }}
                />
              </Card>
            ),
          },
          {
            key: '2',
            label: '策略回测',
            children: (
              <Card className="bg-dark-gray border-medium-gray/30 mt-4">
                <h3 className="text-lg font-medium text-white mb-4">策略回测</h3>
                <BacktestDashboard />
              </Card>
            ),
          },
          {
            key: '3',
            label: '策略优化',
            children: (
              <Card className="bg-dark-gray border-medium-gray/30 mt-4">
                <h3 className="text-lg font-medium text-white mb-4">策略优化</h3>
                <div className="text-medium-gray">策略优化功能开发中...</div>
              </Card>
            ),
          },
        ]}
      />
    </div>
  );
};

export default StrategySystem;
