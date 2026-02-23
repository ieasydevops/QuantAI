
import React from 'react';
import { MOCK_THEMES } from '../constants';

const MainLinePanel: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#161b22] border border-[#30363d] rounded-lg">
      <div className="p-4 border-b border-[#30363d] bg-[#1c2128]">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <span className="w-2 h-6 bg-yellow-500 rounded-full"></span>
          主线系统 - 赚钱效应
        </h2>
      </div>
      <div className="p-4 space-y-4 overflow-y-auto flex-1">
        {MOCK_THEMES.map((theme) => (
          <div key={theme.name} className="p-3 bg-[#0d1117] border border-[#30363d] rounded-lg hover:border-gray-500 transition-all cursor-default">
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="text-sm font-bold text-gray-200">{theme.name}</span>
                <span className={`ml-2 text-xs ${theme.change >= 0 ? 'text-red-500' : 'text-green-500'}`}>
                  {theme.change >= 0 ? '+' : ''}{theme.change}%
                </span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xs text-gray-500">热度值</span>
                <span className="text-sm font-mono text-blue-400">{theme.heat}</span>
              </div>
            </div>
            <div className="w-full bg-[#30363d] h-1 rounded-full mb-3">
              <div className="bg-blue-500 h-1 rounded-full" style={{ width: `${theme.heat}%` }}></div>
            </div>
            <div className="flex gap-2 flex-wrap">
              {theme.stocks.map(stock => (
                <span key={stock} className="px-2 py-0.5 bg-[#161b22] text-[10px] text-gray-400 border border-[#30363d] rounded">
                  {stock}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MainLinePanel;
