import React, { useState, useEffect } from 'react';
import { Card, Tabs, Button, Input, Select, Table, DatePicker, Form, message } from 'antd';
import { PlayCircleOutlined, SaveOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import BacktestDashboard from '../../features/backtest/BacktestDashboard';

const { Option } = Select;
const { RangePicker } = DatePicker;

interface Strategy {
  id: string;
  name: string;
  type: string;
  status: string;
  created: string;
}

interface BacktestResult {
  id: string;
  strategy: string;
  period: string;
  profit: number;
  drawdown: number;
  sharpe: number;
  maxDrawdown: number;
  winRate: number;
  status: string;
  created: string;
}

const Backtest: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [strategies, setStrategies] = useState<Strategy[]>([]);
  const [backtestResults, setBacktestResults] = useState<BacktestResult[]>([]);
  const [form] = Form.useForm();

  useEffect(() => {
    // 模拟获取策略列表
    setStrategies([
      { id: '1', name: 'MACD策略', type: '技术分析', status: '启用', created: '2023-01-01' },
      { id: '2', name: '均线策略', type: '技术分析', status: '启用', created: '2023-01-02' },
      { id: '3', name: '成交量策略', type: '技术分析', status: '禁用', created: '2023-01-03' },
    ]);

    // 模拟获取回测结果
    setBacktestResults([
      { id: '1', strategy: 'MACD策略', period: '2023-01-01 至 2023-12-31', profit: 25.5, drawdown: -10.2, sharpe: 1.8, maxDrawdown: -15.3, winRate: 65.2, status: '完成', created: '2023-12-31' },
      { id: '2', strategy: '均线策略', period: '2023-01-01 至 2023-12-31', profit: 18.3, drawdown: -8.5, sharpe: 1.5, maxDrawdown: -12.1, winRate: 60.8, status: '完成', created: '2023-12-31' },
      { id: '3', strategy: '成交量策略', period: '2023-01-01 至 2023-12-31', profit: 12.7, drawdown: -12.8, sharpe: 1.2, maxDrawdown: -18.5, winRate: 58.3, status: '完成', created: '2023-12-31' },
    ]);
  }, []);

  const handleBacktest = () => {
    message.success('开始回测');
    // 模拟回测过程
    setTimeout(() => {
      message.success('回测完成');
    }, 2000);
  };

  const strategyColumns = [
    { title: '策略名称', dataIndex: 'name', key: 'name' },
    { title: '策略类型', dataIndex: 'type', key: 'type' },
    { title: '状态', dataIndex: 'status', key: 'status' },
    { title: '创建时间', dataIndex: 'created', key: 'created' },
    { 
      title: '操作', 
      key: 'action',
      render: () => (
        <div className="flex gap-2">
          <Button icon={<EditOutlined />} size="small" />
          <Button icon={<PlayCircleOutlined />} size="small" type="primary" />
          <Button icon={<DeleteOutlined />} size="small" danger />
        </div>
      )
    },
  ];

  const resultColumns = [
    { title: '策略名称', dataIndex: 'strategy', key: 'strategy' },
    { title: '回测周期', dataIndex: 'period', key: 'period' },
    { title: '收益率', dataIndex: 'profit', key: 'profit', render: (text) => `${text}%` },
    { title: '最大回撤', dataIndex: 'maxDrawdown', key: 'maxDrawdown', render: (text) => `${text}%` },
    { title: '夏普比率', dataIndex: 'sharpe', key: 'sharpe' },
    { title: '胜率', dataIndex: 'winRate', key: 'winRate', render: (text) => `${text}%` },
    { title: '状态', dataIndex: 'status', key: 'status' },
    { title: '创建时间', dataIndex: 'created', key: 'created' },
  ];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">回测系统</h1>
      
      <Tabs activeKey={activeTab} onChange={setActiveTab} className="mb-4">
        <Tabs.TabPane tab="回测仪表盘" key="dashboard">
          <BacktestDashboard />
        </Tabs.TabPane>
        <Tabs.TabPane tab="策略管理" key="strategies">
          <Card className="mb-4">
            <Form form={form} layout="inline" className="mb-4">
              <Form.Item name="strategy" label="策略名称">
                <Input placeholder="输入策略名称" />
              </Form.Item>
              <Form.Item name="type" label="策略类型">
                <Select placeholder="选择策略类型">
                  <Option value="technical">技术分析</Option>
                  <Option value="fundamental">基本面分析</Option>
                  <Option value="quantitative">量化分析</Option>
                </Select>
              </Form.Item>
              <Form.Item>
                <Button type="primary" icon={<SaveOutlined />}>保存策略</Button>
              </Form.Item>
            </Form>
            <Table columns={strategyColumns} dataSource={strategies} rowKey="id" />
          </Card>
        </Tabs.TabPane>
        <Tabs.TabPane tab="回测任务" key="tasks">
          <Card className="mb-4">
            <Form form={form} layout="inline" className="mb-4">
              <Form.Item name="strategyId" label="选择策略">
                <Select placeholder="选择策略">
                  {strategies.map(strategy => (
                    <Option key={strategy.id} value={strategy.id}>{strategy.name}</Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item name="period" label="回测周期">
                <RangePicker style={{ width: 240 }} />
              </Form.Item>
              <Form.Item name="capital" label="初始资金">
                <Input type="number" placeholder="输入初始资金" style={{ width: 120 }} />
              </Form.Item>
              <Form.Item>
                <Button type="primary" icon={<PlayCircleOutlined />} onClick={handleBacktest}>开始回测</Button>
              </Form.Item>
            </Form>
            <Table columns={resultColumns} dataSource={backtestResults} rowKey="id" />
          </Card>
        </Tabs.TabPane>
      </Tabs>
    </div>
  );
};

export default Backtest;