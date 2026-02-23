import React, { useEffect } from 'react';
import { Card, Row, Col, Table, Tag, Alert, Badge, Space, Button } from 'antd';
import { useSignalStore } from '../../stores/signal';
import LineChart from '../../components/Charts/LineChart';
import EmotionSignal from '../../components/Signal/EmotionSignal';
import MainLineSignal from '../../components/Signal/MainLineSignal';
import TimingSignal from '../../components/Signal/TimingSignal';
import useDefaultWebSocket from '../../hooks/useWebSocket';

const SignalMonitor: React.FC = () => {
  // 使用WebSocket钩子
  const { isConnected } = useDefaultWebSocket();

  // 模拟信号数据
  const signalData = {
    statistics: {
      total: 128,
      today: 23,
      urgent: 5,
      buy: 15,
      sell: 5,
      hold: 3,
    },
    trends: {
      xAxis: ['9:30', '10:00', '10:30', '11:00', '11:30', '13:30', '14:00', '14:30', '15:00'],
      series: [
        {
          name: '买入信号',
          data: [3, 5, 8, 10, 12, 13, 14, 14, 15],
          color: '#52c41a',
        },
        {
          name: '卖出信号',
          data: [1, 2, 3, 4, 4, 5, 5, 5, 5],
          color: '#f5222d',
        },
        {
          name: '持有信号',
          data: [1, 1, 1, 1, 2, 2, 2, 3, 3],
          color: '#1890ff',
        },
      ],
    },
  };

  // 模拟信号列表数据
  const signalList = [
    { id: 1, type: 'buy', stockCode: '600519', stockName: '贵州茅台', strength: 'strong', time: '2024-01-15 14:30:25', reason: 'MACD金叉，量价配合良好' },
    { id: 2, type: 'sell', stockCode: '601318', stockName: '中国平安', strength: 'medium', time: '2024-01-15 14:25:18', reason: 'KDJ死叉，股价跌破均线' },
    { id: 3, type: 'buy', stockCode: '000858', stockName: '五粮液', strength: 'strong', time: '2024-01-15 14:20:45', reason: '突破前期高点，成交量放大' },
    { id: 4, type: 'hold', stockCode: '000001', stockName: '平安银行', strength: 'weak', time: '2024-01-15 14:15:32', reason: '横盘整理，等待方向选择' },
    { id: 5, type: 'buy', stockCode: '600036', stockName: '招商银行', strength: 'medium', time: '2024-01-15 14:10:15', reason: '均线多头排列，MACD金叉' },
    { id: 6, type: 'sell', stockCode: '601888', stockName: '中国中免', strength: 'strong', time: '2024-01-15 14:05:28', reason: '股价跌破重要支撑位，成交量放大' },
    { id: 7, type: 'buy', stockCode: '002594', stockName: '比亚迪', strength: 'medium', time: '2024-01-15 14:00:12', reason: '突破下降趋势线，MACD金叉' },
    { id: 8, type: 'hold', stockCode: '601988', stockName: '中国银行', strength: 'weak', time: '2024-01-15 13:55:45', reason: '基本面稳定，技术面缺乏亮点' },
  ];

  // 表格列定义
  const columns = [
    {
      title: '信号类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => {
        let color = '';
        let text = '';
        switch (type) {
          case 'buy':
            color = 'green';
            text = '买入';
            break;
          case 'sell':
            color = 'red';
            text = '卖出';
            break;
          case 'hold':
            color = 'blue';
            text = '持有';
            break;
          default:
            color = 'gray';
            text = '未知';
        }
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: '股票代码',
      dataIndex: 'stockCode',
      key: 'stockCode',
      render: (text: string) => <span className="text-white">{text}</span>,
    },
    {
      title: '股票名称',
      dataIndex: 'stockName',
      key: 'stockName',
      render: (text: string) => <span className="text-white">{text}</span>,
    },
    {
      title: '信号强度',
      dataIndex: 'strength',
      key: 'strength',
      render: (strength: string) => {
        let color = '';
        let text = '';
        switch (strength) {
          case 'strong':
            color = 'red';
            text = '强';
            break;
          case 'medium':
            color = 'orange';
            text = '中';
            break;
          case 'weak':
            color = 'blue';
            text = '弱';
            break;
          default:
            color = 'gray';
            text = '未知';
        }
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: '生成时间',
      dataIndex: 'time',
      key: 'time',
      render: (text: string) => <span className="text-medium-gray">{text}</span>,
    },
    {
      title: '信号原因',
      dataIndex: 'reason',
      key: 'reason',
      render: (text: string) => <span className="text-white">{text}</span>,
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space size="middle">
          <Button size="small" type="primary">查看详情</Button>
          <Button size="small">添加到自选</Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="signal-monitor">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">信号监控</h1>
        <p className="text-medium-gray">实时监控市场信号，把握投资机会</p>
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

      {/* 信号统计卡片 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={12} md={8} lg={6}>
          <Card className="bg-dark-gray border-medium-gray/30 card-hover">
            <div className="text-medium-gray text-sm mb-1">总信号数</div>
            <div className="text-2xl font-bold text-white mb-1">{signalData.statistics.total}</div>
            <div className="text-medium-gray text-xs">今日新增: {signalData.statistics.today}</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8} lg={6}>
          <Card className="bg-dark-gray border-medium-gray/30 card-hover">
            <div className="text-medium-gray text-sm mb-1">紧急信号</div>
            <div className="text-2xl font-bold text-error mb-1">{signalData.statistics.urgent}</div>
            <div className="text-medium-gray text-xs">需要立即关注</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8} lg={6}>
          <Card className="bg-dark-gray border-medium-gray/30 card-hover">
            <div className="text-medium-gray text-sm mb-1">买入信号</div>
            <div className="text-2xl font-bold text-success mb-1">{signalData.statistics.buy}</div>
            <div className="text-medium-gray text-xs">今日新增</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8} lg={6}>
          <Card className="bg-dark-gray border-medium-gray/30 card-hover">
            <div className="text-medium-gray text-sm mb-1">卖出信号</div>
            <div className="text-2xl font-bold text-error mb-1">{signalData.statistics.sell}</div>
            <div className="text-medium-gray text-xs">今日新增</div>
          </Card>
        </Col>
      </Row>

      {/* 信号趋势图表 */}
      <Card className="bg-dark-gray border-medium-gray/30 mb-6">
        <h3 className="text-lg font-medium text-white mb-4">信号趋势</h3>
        <LineChart data={signalData.trends} height={400} />
      </Card>

      {/* 信号类型分布 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} lg={8}>
          <Card className="bg-dark-gray border-medium-gray/30 h-full">
            <h3 className="text-lg font-medium text-white mb-4">情绪信号</h3>
            <EmotionSignal />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card className="bg-dark-gray border-medium-gray/30 h-full">
            <h3 className="text-lg font-medium text-white mb-4">主线信号</h3>
            <MainLineSignal />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card className="bg-dark-gray border-medium-gray/30 h-full">
            <h3 className="text-lg font-medium text-white mb-4">择时信号</h3>
            <TimingSignal />
          </Card>
        </Col>
      </Row>

      {/* 信号列表 */}
      <Card className="bg-dark-gray border-medium-gray/30 mb-6">
        <h3 className="text-lg font-medium text-white mb-4">信号列表</h3>
        <Table
          dataSource={signalList}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          className="bg-dark-gray"
          scroll={{ y: 600 }}
        />
      </Card>
    </div>
  );
};

export default SignalMonitor;
