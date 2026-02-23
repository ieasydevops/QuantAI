import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import BottomTicker from '../Common/BottomTicker';
import ErrorBoundary from '../Common/ErrorBoundary';

const Layout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex flex-col h-full bg-dark text-white">
      {/* 顶部导航栏 */}
      <Header collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* 主内容区域 */}
      <div className="flex flex-1 overflow-hidden">
        {/* 侧边栏 */}
        <Sidebar collapsed={collapsed} />

        {/* 内容区域 */}
        <main className="flex-1 overflow-y-auto scrollbar-thin p-4">
          <ErrorBoundary>
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>

      {/* 底部滚动条 */}
      <BottomTicker />

      {/* 底部信息栏 */}
      <Footer />
    </div>
  );
};

export default Layout;