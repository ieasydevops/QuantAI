import React, { Suspense, lazy } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import Loading from '../components/Common/Loading';
import ErrorBoundary from '../components/Common/ErrorBoundary';

// 懒加载页面组件
const Dashboard = lazy(() => import('../pages/Dashboard'));
const TimingSystem = lazy(() => import('../pages/TimingSystem'));
const StrategySystem = lazy(() => import('../pages/StrategySystem'));
const SignalMonitor = lazy(() => import('../pages/SignalMonitor'));
const MarketOverview = lazy(() => import('../pages/MarketOverview'));
const StockAnalysis = lazy(() => import('../pages/StockAnalysis'));
const Backtest = lazy(() => import('../pages/Backtest'));
const Alert = lazy(() => import('../pages/Alert'));
const User = lazy(() => import('../pages/User'));

// 创建路由
const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <ErrorBoundary>
        <Layout />
      </ErrorBoundary>
    ),
    children: [
      {
        path: '',
        element: (
          <Suspense fallback={<Loading />}>
            <Dashboard />
          </Suspense>
        ),
      },
      {
        path: 'timing',
        element: (
          <Suspense fallback={<Loading />}>
            <TimingSystem />
          </Suspense>
        ),
      },
      {
        path: 'strategy',
        element: (
          <Suspense fallback={<Loading />}>
            <StrategySystem />
          </Suspense>
        ),
      },
      {
        path: 'signal',
        element: (
          <Suspense fallback={<Loading />}>
            <SignalMonitor />
          </Suspense>
        ),
      },
      {
        path: 'market',
        element: (
          <Suspense fallback={<Loading />}>
            <MarketOverview />
          </Suspense>
        ),
      },
      {
        path: 'stock/:code?',
        element: (
          <Suspense fallback={<Loading />}>
            <StockAnalysis />
          </Suspense>
        ),
      },
      {
        path: 'backtest',
        element: (
          <Suspense fallback={<Loading />}>
            <Backtest />
          </Suspense>
        ),
      },
      {
        path: 'alert',
        element: (
          <Suspense fallback={<Loading />}>
            <Alert />
          </Suspense>
        ),
      },
      {
        path: 'user',
        element: (
          <Suspense fallback={<Loading />}>
            <User />
          </Suspense>
        ),
      },
    ],
  },
]);

// 路由提供者组件
const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;