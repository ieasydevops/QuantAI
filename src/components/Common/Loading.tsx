import React from 'react';
import { Spin } from 'antd';

const Loading: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-64 bg-dark">
      <Spin size="large" className="text-primary" />
      <div className="mt-4 text-gray-400">加载中...</div>
    </div>
  );
};

export default Loading;