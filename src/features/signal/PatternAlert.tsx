
import React from 'react';

const ALERTS = [
  { time: '14:57:00', name: '中证1000ETF', change: '0.15%', model: 'ETF模式' },
  { time: '09:39:00', name: '可燃冰', change: '3.00%', model: '首板模式' },
  { time: '09:37:40', name: '石油开采', change: '1.23%', model: '首板模式' },
  { time: '09:25:00', name: '白酒概念', change: '2.71%', model: '趋势主线' },
];

const PatternAlert: React.FC = () => {
  return (
    <div className="bg-[#111] border border-red-900/50 shadow-2xl rounded shadow-red-900/10 overflow-hidden">
      <div className="bg-red-900/20 px-3 py-1.5 flex justify-between items-center border-b border-red-900/30">
        <div className="flex items-center gap-1.5">
           <span className="text-red-500">⚡</span>
           <span className="text-[11px] font-bold text-gray-200">模式预警</span>
        </div>
        <button className="text-gray-500 hover:text-gray-300">×</button>
      </div>
      <div className="max-h-48 overflow-y-auto">
        <table className="w-full text-[10px] text-left">
          <thead className="text-gray-600 bg-black/50 sticky top-0">
            <tr>
              <th className="p-1.5 font-normal pl-3">时间</th>
              <th className="p-1.5 font-normal">名称</th>
              <th className="p-1.5 font-normal text-right">涨幅</th>
              <th className="p-1.5 font-normal pr-3 text-right">预警模型</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1f2937]">
            {ALERTS.map((a, i) => (
              <tr key={i} className="hover:bg-red-950/10">
                <td className="p-1.5 pl-3 text-gray-500 font-mono">{a.time}</td>
                <td className="p-1.5 text-blue-400 font-bold">{a.name}</td>
                <td className="p-1.5 text-right text-up font-mono">{a.change}</td>
                <td className="p-1.5 pr-3 text-right text-gray-400">{a.model}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PatternAlert;
