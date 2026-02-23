import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  DashboardOutlined, 
  ClockCircleOutlined, 
  LineChartOutlined, 
  WarningOutlined, 
  BarChartOutlined, 
  StockOutlined, 
  HistoryOutlined, 
  BellOutlined, 
  UserOutlined 
} from '@ant-design/icons';

interface SidebarProps {
  collapsed: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // 侧边栏菜单
  const menuItems = [
    { key: '/', label: '仪表盘', icon: <DashboardOutlined /> },
    { key: '/timing', label: '择时系统', icon: <ClockCircleOutlined /> },
    { key: '/strategy', label: '策略系统', icon: <LineChartOutlined /> },
    { key: '/signal', label: '信号监控', icon: <WarningOutlined /> },
    { key: '/market', label: '市场概览', icon: <BarChartOutlined /> },
    { key: '/stock', label: '个股分析', icon: <StockOutlined /> },
    { key: '/backtest', label: '回测系统', icon: <HistoryOutlined /> },
    { key: '/alert', label: '预警管理', icon: <BellOutlined /> },
    { key: '/user', label: '用户中心', icon: <UserOutlined /> },
  ];

  return (
    <aside 
      className={`bg-[#0a0a0a] border-r border-[#374151] flex-shrink-0 transition-all duration-300 overflow-hidden ${
        collapsed ? 'w-[60px]' : 'w-[180px]'
      }`}
    >
      <nav className="h-full flex flex-col py-4">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.key || 
            (item.key === '/stock' && location.pathname.startsWith('/stock/'));
          
          return (
            <button
              key={item.key}
              onClick={() => navigate(item.key)}
              className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                isActive
                  ? 'bg-dark-gray text-primary'
                  : 'text-medium-gray hover:bg-dark-gray hover:text-white'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}

        {/* 底部空间 */}
        <div className="flex-1"></div>

        {/* 版本信息 */}
        {!collapsed && (
          <div className="px-4 py-2 text-xs text-medium-gray border-t border-[#374151]">
            Version 1.0.0
          </div>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;