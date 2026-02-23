import React from 'react';

const Footer: React.FC = () => {
  const currentDate = new Date().toLocaleDateString();
  const currentTime = new Date().toLocaleTimeString();

  return (
    <footer className="h-[24px] border-t border-[#374151] bg-[#0a0a0a] flex items-center px-4 justify-between flex-shrink-0">
      {/* 左侧版权信息 */}
      <div className="text-xs text-medium-gray">
        © 2026 QuantAI. All rights reserved.
      </div>

      {/* 右侧时间和状态 */}
      <div className="flex items-center gap-4 text-xs text-medium-gray">
        {/* 系统状态 */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-success rounded-full animate-pulse"></span>
          系统正常
        </div>

        {/* 当前时间 */}
        <div className="font-mono">
          {currentDate} {currentTime}
        </div>

        {/* 刷新按钮 */}
        <button className="hover:text-white transition-colors">
          ↻
        </button>
      </div>
    </footer>
  );
};

export default Footer;