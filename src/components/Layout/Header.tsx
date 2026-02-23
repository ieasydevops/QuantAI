import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MenuFoldOutlined, MenuUnfoldOutlined, BellOutlined, SettingOutlined } from '@ant-design/icons';

interface HeaderProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ collapsed, setCollapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');

  // 更新当前时间和日期
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('zh-CN', { hour12: false });
      const dateString = now.toLocaleDateString('zh-CN', { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit',
        weekday: 'short'
      });
      setCurrentTime(timeString);
      setCurrentDate(dateString);
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // 导航菜单
  const navItems = [
    { key: '/', label: '首页' },
    { key: '/timing', label: '择时系统' },
    { key: '/strategy', label: '策略系统' },
    { key: '/signal', label: '信号监控' },
    { key: '/market', label: '市场概览' },
    { key: '/stock', label: '个股分析' },
    { key: '/backtest', label: '回测系统' },
    { key: '/alert', label: '预警管理' },
  ];

  return (
    <header className="h-[36px] border-b border-gray-800 bg-[#0a0a0a] flex items-center px-4 justify-between flex-shrink-0">
      {/* 左侧 Logo 和菜单按钮 */}
      <div className="flex items-center gap-4">
        {/* 菜单折叠/展开按钮 */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-white p-1 rounded-md hover:bg-dark-gray transition-colors"
        >
          {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-error rounded-sm flex items-center justify-center font-bold text-white text-xs italic">
            AI
          </div>
          <h1 className="text-md font-bold text-white">
            QuantAI <span className="text-medium-gray font-normal">交易大师</span>
          </h1>
        </div>

        {/* 导航菜单 */}
        <nav className="hidden md:flex gap-1 h-full items-center">
          {navItems.map((item) => {
            const isActive = location.pathname === item.key || 
              (item.key === '/stock' && location.pathname.startsWith('/stock/'));
            
            return (
              <button
                key={item.key}
                onClick={() => navigate(item.key)}
                className={`px-3 h-full flex items-center text-sm rounded-sm transition-colors ${
                  isActive
                    ? 'bg-gray-800 text-white border-b-2 border-red-500'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* 右侧用户信息和操作 */}
      <div className="flex items-center gap-4">
        {/* 日期和时间 */}
        <div className="flex items-center gap-4 text-xs text-gray-400">
          <span>{currentDate}</span>
          <span>{currentTime}</span>
        </div>

        {/* 交易状态 */}
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          交易中
        </div>

        {/* 用户信息 */}
        <div className="flex items-center gap-2">
          <div className="text-xs text-gray-400">登录</div>
          <div className="text-xs text-gray-400">注册</div>
        </div>

        {/* 操作按钮 */}
        <div className="flex gap-2">
          <button className="text-gray-400 hover:text-white p-1 rounded-md hover:bg-gray-800 transition-colors">
            <SettingOutlined />
          </button>
          <button className="text-gray-400 hover:text-white p-1 rounded-md hover:bg-gray-800 transition-colors">
            <BellOutlined />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;