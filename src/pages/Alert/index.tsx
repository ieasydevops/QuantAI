import React, { useState, useEffect } from 'react';
import { Card, Tabs, Button, Input, Select, Table, Switch, Badge, message } from 'antd';
import { BellOutlined, SettingOutlined, DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';

const { Option } = Select;

interface Alert {
  id: string;
  title: string;
  type: string;
  level: string;
  status: string;
  createdAt: string;
  message: string;
}

interface AlertRule {
  id: string;
  name: string;
  type: string;
  condition: string;
  enabled: boolean;
  createdAt: string;
}

const Alert: React.FC = () => {
  const [activeTab, setActiveTab] = useState('alerts');
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [alertRules, setAlertRules] = useState<AlertRule[]>([]);

  useEffect(() => {
    // 模拟获取告警列表
    setAlerts([
      { id: '1', title: '市场异常波动', type: '市场', level: '高', status: '未读', createdAt: '2023-07-21 10:30', message: '上证指数30分钟内下跌超过2%' },
      { id: '2', title: '信号触发', type: '信号', level: '中', status: '已读', createdAt: '2023-07-21 09:45', message: 'MACD金叉信号触发' },
      { id: '3', title: '策略异常', type: '策略', level: '高', status: '未读', createdAt: '2023-07-21 09:30', message: '策略A执行失败' },
      { id: '4', title: '行业异动', type: '行业', level: '低', status: '已读', createdAt: '2023-07-20 16:30', message: '新能源板块资金净流入超过10亿' },
      { id: '5', title: '个股异动', type: '个股', level: '中', status: '未读', createdAt: '2023-07-20 14:15', message: '贵州茅台股价创历史新高' },
    ]);

    // 模拟获取告警规则
    setAlertRules([
      { id: '1', name: '市场异常波动', type: '市场', condition: '指数30分钟内波动超过2%', enabled: true, createdAt: '2023-07-01' },
      { id: '2', name: 'MACD信号', type: '信号', condition: 'MACD金叉或死叉', enabled: true, createdAt: '2023-07-01' },
      { id: '3', name: '策略异常', type: '策略', condition: '策略执行失败', enabled: true, createdAt: '2023-07-01' },
      { id: '4', name: '行业资金流入', type: '行业', condition: '行业资金净流入超过10亿', enabled: false, createdAt: '2023-07-01' },
      { id: '5', name: '个股新高', type: '个股', condition: '个股股价创60日新高', enabled: true, createdAt: '2023-07-01' },
    ]);
  }, []);

  const handleMarkAsRead = (id: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, status: '已读' } : alert
    ));
    message.success('标记为已读');
  };

  const handleDeleteAlert = (id: string) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
    message.success('删除成功');
  };

  const handleToggleRule = (id: string, enabled: boolean) => {
    setAlertRules(alertRules.map(rule => 
      rule.id === id ? { ...rule, enabled } : rule
    ));
    message.success(enabled ? '启用规则' : '禁用规则');
  };

  const alertColumns = [
    {
      title: '标题',
      dataIndex: 'title',
      key: 'title',
      render: (text: string, record: Alert) => (
        <div>
          <div className="font-medium">{text}</div>
          <div className="text-sm text-gray-400 mt-1">{record.message}</div>
        </div>
      ),
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (text: string) => (
        <Badge color={getTypeColor(text)} text={text} />
      ),
    },
    {
      title: '级别',
      dataIndex: 'level',
      key: 'level',
      render: (text: string) => (
        <Badge color={getLevelColor(text)} text={text} />
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (text: string) => (
        <Badge color={text === '未读' ? 'blue' : 'gray'} text={text} />
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: Alert) => (
        <div className="flex gap-2">
          {record.status === '未读' && (
            <Button size="small" onClick={() => handleMarkAsRead(record.id)}>标记已读</Button>
          )}
          <Button icon={<DeleteOutlined />} size="small" danger onClick={() => handleDeleteAlert(record.id)} />
        </div>
      ),
    },
  ];

  const ruleColumns = [
    { title: '规则名称', dataIndex: 'name', key: 'name' },
    { title: '类型', dataIndex: 'type', key: 'type' },
    { title: '条件', dataIndex: 'condition', key: 'condition' },
    { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt' },
    { 
      title: '状态', 
      dataIndex: 'enabled', 
      key: 'enabled',
      render: (enabled: boolean) => (
        <Switch checked={enabled} />
      )
    },
    { 
      title: '操作', 
      key: 'action',
      render: (_: any, record: AlertRule) => (
        <div className="flex gap-2">
          <Button icon={<EditOutlined />} size="small" />
          <Button 
            icon={<DeleteOutlined />} 
            size="small" 
            danger 
            onClick={() => setAlertRules(alertRules.filter(rule => rule.id !== record.id))} 
          />
        </div>
      )
    },
  ];

  function getTypeColor(type: string) {
    switch (type) {
      case '市场': return 'blue';
      case '信号': return 'green';
      case '策略': return 'red';
      case '行业': return 'orange';
      case '个股': return 'purple';
      default: return 'gray';
    }
  }

  function getLevelColor(level: string) {
    switch (level) {
      case '高': return 'red';
      case '中': return 'orange';
      case '低': return 'green';
      default: return 'gray';
    }
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">告警系统</h1>
      
      <Tabs activeKey={activeTab} onChange={setActiveTab} className="mb-4">
        <Tabs.TabPane tab="告警列表" key="alerts">
          <Card className="mb-4">
            <div className="flex justify-between items-center mb-4">
              <div className="flex gap-2">
                <Input placeholder="搜索告警" style={{ width: 200 }} />
                <Select placeholder="告警类型" style={{ width: 120 }}>
                  <Option value="all">全部</Option>
                  <Option value="market">市场</Option>
                  <Option value="signal">信号</Option>
                  <Option value="strategy">策略</Option>
                  <Option value="sector">行业</Option>
                  <Option value="stock">个股</Option>
                </Select>
                <Button type="primary">筛选</Button>
              </div>
              <Button danger>清空已读</Button>
            </div>
            <Table 
              columns={alertColumns} 
              dataSource={alerts} 
              rowKey="id"
              pagination={{ pageSize: 10 }}
            />
          </Card>
        </Tabs.TabPane>
        <Tabs.TabPane tab="告警规则" key="rules">
          <Card className="mb-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-medium">告警规则管理</h3>
              <Button type="primary" icon={<PlusOutlined />}>添加规则</Button>
            </div>
            <Table 
              columns={ruleColumns} 
              dataSource={alertRules} 
              rowKey="id"
              onRow={(record) => ({
                onClick: () => handleToggleRule(record.id, !record.enabled),
              })}
            />
          </Card>
        </Tabs.TabPane>
        <Tabs.TabPane tab="告警设置" key="settings">
          <Card className="mb-4">
            <h3 className="font-medium mb-4">告警设置</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span>邮件通知</span>
                <Switch defaultChecked />
              </div>
              <div className="flex justify-between items-center">
                <span>短信通知</span>
                <Switch />
              </div>
              <div className="flex justify-between items-center">
                <span>站内信通知</span>
                <Switch defaultChecked />
              </div>
              <div className="flex justify-between items-center">
                <span>WebSocket推送</span>
                <Switch defaultChecked />
              </div>
              <div className="mt-4">
                <Button type="primary">保存设置</Button>
              </div>
            </div>
          </Card>
        </Tabs.TabPane>
      </Tabs>
    </div>
  );
};

export default Alert;