
import React, { useState } from 'react';

const SECTORS = [
  { name: '石油开采', change: 1.23, up: 21, down: 13, limitUp: 1, limitDown: 0, stocks: [
    { code: '600759', name: '洲际油气', change: 10.09, entryPrice: 4.66, entryChange: 4.48, pnl: 5.61, concepts: ['石油开采', '海南自贸', '一带一路'] },
    { code: '002207', name: '准油股份', change: 6.16, entryPrice: 9.65, entryChange: 2.44, pnl: 3.72, concepts: ['可燃冰', '页岩气', '天然气', '中俄贸易'] },
  ]},
  { name: '可燃冰', change: 3.00, up: 24, down: 20, limitUp: 3, limitDown: 2, stocks: [
    { code: '300157', name: '新鸿动力', change: 12.48, entryPrice: 6.22, entryChange: 14.13, pnl: -1.65, concepts: ['专用机械', '国防军工'] },
    { code: '000039', name: '中集集团', change: 10.03, entryPrice: 11.38, entryChange: 9.74, pnl: 0.29, concepts: ['运输设备', '国防军工'] },
  ]}
];

interface MarketCenterProps {
  onSelectStock?: (stock: any) => void;
  selectedStockCode?: string;
}

const MarketCenter: React.FC<MarketCenterProps> = ({ onSelectStock, selectedStockCode }) => {
  const [activeTab, setActiveTab] = useState('主线模式');

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] border border-[#1f2937] overflow-hidden">
      {/* Internal Tabs */}
      <div className="bg-[#111] border-b border-[#1f2937] flex shrink-0">
        {['主线模式', 'ETF模式', '个股模式', '个股汇总'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 text-[11px] border-r border-[#1f2937] ${activeTab === tab ? 'bg-[#1e1e1e] text-gray-100 font-bold' : 'text-gray-500 hover:text-gray-300'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {SECTORS.map((sector) => (
          <div key={sector.name} className="flex flex-col border-b border-[#1f2937]">
            {/* Sector Summary Row */}
            <div className="flex items-center p-2 bg-[#161b22]/50 sticky top-0 z-10">
              <div className="w-24">
                <span className="text-sm font-bold text-gray-100 cursor-pointer hover:text-red-400">{sector.name}</span>
                <span className="ml-2 text-up font-bold text-xs">+{sector.change}%</span>
              </div>
              <div className="flex-1 grid grid-cols-4 gap-4 text-[10px] text-gray-500">
                <div className="flex gap-2"><span>今涨</span> <span className="text-up font-mono">{sector.up}</span></div>
                <div className="flex gap-2"><span>今跌</span> <span className="text-down font-mono">{sector.down}</span></div>
                <div className="flex gap-2"><span>今涨停</span> <span className="text-up font-mono">{sector.limitUp}</span></div>
                <div className="flex gap-2"><span>今跌停</span> <span className="text-down font-mono">{sector.limitDown}</span></div>
              </div>
            </div>

            {/* Stock List Table */}
            <table className="w-full text-[11px] text-left border-collapse">
              <thead className="bg-[#0f172a] text-gray-500 font-mono sticky top-9 z-10 border-b border-[#1f2937]">
                <tr>
                  <th className="p-1.5 font-normal pl-4">序</th>
                  <th className="p-1.5 font-normal">代码</th>
                  <th className="p-1.5 font-normal">名称</th>
                  <th className="p-1.5 font-normal text-right">涨幅</th>
                  <th className="p-1.5 font-normal text-right">入选价格</th>
                  <th className="p-1.5 font-normal text-right">入选涨幅</th>
                  <th className="p-1.5 font-normal text-right">今日盈亏</th>
                  <th className="p-1.5 font-normal pr-4 text-right">所属板块</th>
                </tr>
              </thead>
              <tbody>
                {sector.stocks.map((stock, idx) => (
                  <tr 
                    key={stock.code} 
                    onClick={() => onSelectStock?.(stock)}
                    className={`hover:bg-[#1a1a1a] border-b border-[#1f2937]/30 last:border-0 group cursor-pointer ${selectedStockCode === stock.code ? 'bg-blue-900/10' : ''}`}
                  >
                    <td className="p-1.5 pl-4 text-gray-600">{idx + 1}</td>
                    <td className="p-1.5 text-yellow-600 font-mono">{stock.code}</td>
                    <td className="p-1.5 font-bold text-gray-200">
                      {stock.name} 
                      <span className="ml-1 px-1 bg-red-900/30 text-red-500 border border-red-900/50 rounded-[2px] text-[9px]">首板模式</span>
                    </td>
                    <td className={`p-1.5 text-right font-mono font-bold ${stock.change >= 0 ? 'text-up' : 'text-down'}`}>
                      {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                    </td>
                    <td className="p-1.5 text-right font-mono text-gray-300">{stock.entryPrice.toFixed(2)}</td>
                    <td className={`p-1.5 text-right font-mono ${stock.entryChange >= 0 ? 'text-up' : 'text-down'}`}>
                      {stock.entryChange >= 0 ? '+' : ''}{stock.entryChange.toFixed(2)}%
                    </td>
                    <td className={`p-1.5 text-right font-mono font-bold ${stock.pnl >= 0 ? 'text-up' : 'text-down'}`}>
                      {stock.pnl >= 0 ? '+' : ''}{stock.pnl.toFixed(2)}%
                    </td>
                    <td className="p-1.5 text-right pr-4 text-gray-500 truncate max-w-[80px]">{sector.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketCenter;
