import React, { useState, useEffect } from 'react';
import { Card, Tabs, Button, Input, Select, Table, Form, Upload, Avatar, message } from 'antd';
import { UserOutlined, SettingOutlined, HistoryOutlined, LogoutOutlined, FileTextOutlined, KeyOutlined, BellOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';

const { Option } = Select;
const { TextArea } = Input;

interface UserProfile {
  id: string;
  username: string;
  email: string;
  phone: string;
  avatar: string;
  role: string;
  createdAt: string;
}

interface Activity {
  id: string;
  type: string;
  description: string;
  createdAt: string;
}

interface Notification {
  id: string;
  title: string;
  type: string;
  status: string;
  createdAt: string;
}

const User: React.FC = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [userProfile, setUserProfile] = useState<UserProfile>({
    id: '1',
    username: 'admin',
    email: 'admin@example.com',
    phone: '13800138000',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    role: '管理员',
    createdAt: '2023-07-01',
  });
  const [activities, setActivities] = useState<Activity[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [form] = Form.useForm();

  useEffect(() => {
    // 模拟获取用户活动
    setActivities([
      { id: '1', type: '登录', description: '用户登录系统', createdAt: '2023-07-21 10:30' },
      { id: '2', type: '操作', description: '修改了策略参数', createdAt: '2023-07-21 09:45' },
      { id: '3', type: '操作', description: '启动了回测任务', createdAt: '2023-07-20 16:30' },
      { id: '4', type: '操作', description: '添加了告警规则', createdAt: '2023-07-20 14:15' },
      { id: '5', type: '登录', description: '用户登录系统', createdAt: '2023-07-20 09:00' },
    ]);

    // 模拟获取用户通知
    setNotifications([
      { id: '1', title: '系统更新', type: '系统', status: '未读', createdAt: '2023-07-21 10:00' },
      { id: '2', title: '回测完成', type: '回测', status: '未读', createdAt: '2023-07-21 09:00' },
      { id: '3', title: '告警触发', type: '告警', status: '已读', createdAt: '2023-07-20 16:00' },
      { id: '4', title: '策略异常', type: '策略', status: '已读', createdAt: '2023-07-20 14:00' },
      { id: '5', title: '系统通知', type: '系统', status: '已读', createdAt: '2023-07-19 10:00' },
    ]);
  }, []);

  const handleUpdateProfile = () => {
    form.validateFields().then(values => {
      setUserProfile({ ...userProfile, ...values });
      message.success('个人信息更新成功');
    });
  };

  const handleChangePassword = () => {
    message.success('密码修改成功');
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, status: '已读' } : notification
    ));
    message.success('标记为已读');
  };

  const activityColumns = [
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (text: string) => (
        <span className={`px-2 py-1 rounded ${text === '登录' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
          {text}
        </span>
      ),
    },
    { title: '描述', dataIndex: 'description', key: 'description' },
    { title: '时间', dataIndex: 'createdAt', key: 'createdAt' },
  ];

  const notificationColumns = [
    {
      title: '标题',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (text: string) => (
        <span className={`px-2 py-1 rounded ${text === '系统' ? 'bg-blue-100 text-blue-600' : text === '回测' ? 'bg-green-100 text-green-600' : text === '告警' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'}`}>
          {text}
        </span>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (text: string) => (
        <span className={`px-2 py-1 rounded ${text === '未读' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
          {text}
        </span>
      ),
    },
    { title: '时间', dataIndex: 'createdAt', key: 'createdAt' },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: Notification) => (
        <div>
          {record.status === '未读' && (
            <Button size="small" onClick={() => handleMarkAsRead(record.id)}>标记已读</Button>
          )}
        </div>
      ),
    },
  ];

  const uploadProps: UploadProps = {
    name: 'avatar',
    action: 'https://run.mocky.io/v3/435e224c-44fb-4773-9faf-380c5e6a2188',
    headers: {
      authorization: 'authorization-text',
    },
    onChange(info) {
      if (info.file.status === 'uploading') {
        console.log('Uploading...');
      } else if (info.file.status === 'done') {
        setUserProfile({ ...userProfile, avatar: info.file.response.url });
        message.success('头像上传成功');
      } else if (info.file.status === 'error') {
        message.error('头像上传失败');
      }
    },
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">个人中心</h1>
      
      <Tabs activeKey={activeTab} onChange={setActiveTab} className="mb-4">
        <Tabs.TabPane tab="个人信息" key="profile">
          <Card className="mb-4">
            <Form form={form} layout="vertical" initialValues={userProfile}>
              <div className="flex items-center mb-6">
                <Upload {...uploadProps}>
                  <Avatar size={100} src={userProfile.avatar} icon={<UserOutlined />} className="cursor-pointer" />
                </Upload>
                <div className="ml-4">
                  <h3 className="text-xl font-medium">{userProfile.username}</h3>
                  <p className="text-gray-500">{userProfile.role}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <Form.Item name="username" label="用户名" rules={[{ required: true, message: '请输入用户名' }]}>
                  <Input />
                </Form.Item>
                <Form.Item name="email" label="邮箱" rules={[{ required: true, message: '请输入邮箱' }, { type: 'email', message: '请输入正确的邮箱格式' }]}>
                  <Input />
                </Form.Item>
                <Form.Item name="phone" label="手机号" rules={[{ required: true, message: '请输入手机号' }]}>
                  <Input />
                </Form.Item>
                <Form.Item name="role" label="角色" rules={[{ required: true, message: '请选择角色' }]}>
                  <Select>
                    <Option value="管理员">管理员</Option>
                    <Option value="普通用户">普通用户</Option>
                    <Option value="访客">访客</Option>
                  </Select>
                </Form.Item>
              </div>
              
              <Form.Item name="bio" label="个人简介">
                <TextArea rows={4} placeholder="请输入个人简介" />
              </Form.Item>
              
              <div className="flex justify-end">
                <Button type="primary" onClick={handleUpdateProfile}>保存修改</Button>
              </div>
            </Form>
          </Card>
        </Tabs.TabPane>
        <Tabs.TabPane tab="账号安全" key="security">
          <Card className="mb-4">
            <h3 className="font-medium mb-4">账号安全</h3>
            <Form layout="vertical" className="w-1/2">
              <Form.Item label="当前密码" rules={[{ required: true, message: '请输入当前密码' }]}>
                <Input.Password />
              </Form.Item>
              <Form.Item label="新密码" rules={[{ required: true, message: '请输入新密码' }, { min: 6, message: '密码长度至少为6位' }]}>
                <Input.Password />
              </Form.Item>
              <Form.Item label="确认新密码" rules={[{ required: true, message: '请确认新密码' }, ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('newPassword') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次输入的密码不一致'));
                },
              })]}>
                <Input.Password />
              </Form.Item>
              <div className="flex justify-end">
                <Button type="primary" onClick={handleChangePassword}>修改密码</Button>
              </div>
            </Form>
          </Card>
        </Tabs.TabPane>
        <Tabs.TabPane tab="活动记录" key="activity">
          <Card className="mb-4">
            <h3 className="font-medium mb-4">活动记录</h3>
            <Table 
              columns={activityColumns} 
              dataSource={activities} 
              rowKey="id"
              pagination={{ pageSize: 10 }}
            />
          </Card>
        </Tabs.TabPane>
        <Tabs.TabPane tab="通知中心" key="notification">
          <Card className="mb-4">
            <h3 className="font-medium mb-4">通知中心</h3>
            <Table 
              columns={notificationColumns} 
              dataSource={notifications} 
              rowKey="id"
              pagination={{ pageSize: 10 }}
            />
          </Card>
        </Tabs.TabPane>
      </Tabs>
    </div>
  );
};

export default User;