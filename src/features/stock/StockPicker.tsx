
import React from 'react';
import { MOCK_STOCKS } from '../../../constants';

const StockPicker: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#161b22] border border-[#30363d] rounded-lg overflow-hidden">
      <div className="p-4 border-b border-[#30363d] bg-[#1c2128] flex justify-between items-center">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <span className="w-2 h-6 bg-purple-500 rounded-full"></span>
          个股模式库
        </h2>
        <div className="flex gap-2">
          <button className="px-2 py-1 text-xs bg-[#30363d] rounded hover:bg-[#484f58]">主线模式</button>
          <button className="px-2 py-1 text-xs bg-[#30363d] rounded hover:bg-[#484f58]">ETF模式</button>
          <button className="px-2 py-1 text-xs bg-[#30363d] rounded hover:bg-[#484f58]">首板模式</button>
        </div>
      </div>
      <div className="flex-1 overflow-auto">
        <table className="w-full text-sm text-left border-collapse">
          <thead className="sticky top-0 bg-[#1c2128] text-gray-400 text-xs border-b border-[#30363d]">
            <tr>
              <th className="p-3 font-normal">代码</th>
              <th className="p-3 font-normal">名称</th>
              <th className="p-3 font-normal">入选模式</th>
              <th className="p-3 font-normal text-right">涨幅</th>
              <th className="p-3 font-normal text-right">价格</th>
              <th className="p-3 font-normal text-right">入选涨幅</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#30363d]">
            {MOCK_STOCKS.map((stock) => (
              <tr key={stock.code} className="hover:bg-[#1c2128] transition-colors cursor-pointer group">
                <td className="p-3 font-mono text-gray-400">{stock.code}</td>
                <td className="p-3 font-bold text-yellow-500">{stock.name}</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 bg-[#21262d] text-gray-300 rounded border border-[#30363d] text-[10px]">
                    {stock.mode}
                  </span>
                </td>
                <td className={`p-3 text-right font-mono font-bold ${stock.change >= 0 ? 'text-red-500' : 'text-green-500'}`}>
                  {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                </td>
                <td className="p-3 text-right font-mono text-gray-200">{stock.price.toFixed(2)}</td>
                <td className={`p-3 text-right font-mono ${stock.entryChange >= 0 ? 'text-red-400' : 'text-green-400'}`}>
                   {stock.entryChange.toFixed(2)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StockPicker;
