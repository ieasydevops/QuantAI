
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

const breadthData = [
  { range: '跌停', count: 30 },
  { range: '>=7', count: 26 },
  { range: '5-7', count: 66 },
  { range: '2-5', count: 525 },
  { range: '0-2', count: 2403 },
  { range: '0--2', count: 1488 },
  { range: '-2--5', count: 329 },
  { range: '-5--7', count: 59 },
  { range: '-7--9', count: 41 },
  { range: '跌停', count: 60 },
].reverse();

const energyData = Array.from({ length: 50 }).map((_, i) => ({
  time: i,
  value: 80 + Math.sin(i / 5) * 20 + Math.random() * 10
}));

const HomeDashboard: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col gap-0.5 p-0.5 overflow-hidden bg-black text-[11px]">
      {/* Top Indices Mini Bar */}
      <div className="h-8 flex gap-2 items-center px-2 bg-[#0a0a0a] border border-[#1f2937] shrink-0">
        {['上证指数 3102.20 +0.85%', '深证成指 11045.30 +1.20%', '创业板指 2311.50 -0.40%', '科创50 945.20 +0.15%'].map((idx, i) => (
          <span key={i} className={`font-mono font-bold ${idx.includes('+') ? 'text-up' : 'text-down'}`}>{idx}</span>
        ))}
      </div>

      {/* Main Grid: Top Half */}
      <div className="flex-1 flex gap-0.5 min-h-0">
        {/* Left: Big Chart */}
        <div className="w-[45%] flex flex-col bg-[#0a0a0a] border border-[#1f2937]">
          <div className="p-2 border-b border-[#1f2937] bg-[#1a1a1a] flex justify-between">
            <span className="font-bold">上证指数 (000001) 实时走势</span>
            <span className="text-up">4138.33 领先 4134.98</span>
          </div>
          <div className="flex-1 p-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={energyData}>
                <CartesianGrid strokeDasharray="1 1" stroke="#161b22" />
                <XAxis hide />
                <YAxis domain={['auto', 'auto']} fontSize={9} stroke="#555" />
                <Area type="monotone" dataKey="value" fill="#2563eb" stroke="#2563eb" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Center: Market Energy & Stats */}
        <div className="flex-1 flex flex-col gap-0.5">
          <div className="flex-1 bg-[#0a0a0a] border border-[#1f2937] flex flex-col">
            <div className="p-2 border-b border-[#1f2937] bg-[#1a1a1a] font-bold">市场量能</div>
            <div className="grid grid-cols-2 gap-2 p-2 text-center">
              <div className="p-2 bg-[#161b22] border border-[#1f2937]">
                <div className="text-gray-500 text-[9px]">涨跌停</div>
                <div className="text-lg font-bold"><span className="text-up">51</span> : <span className="text-down">5</span></div>
              </div>
              <div className="p-2 bg-[#161b22] border border-[#1f2937]">
                <div className="text-gray-500 text-[9px]">涨跌对比</div>
                <div className="text-lg font-bold"><span className="text-up">2050</span> : <span className="text-down">3241</span></div>
              </div>
            </div>
            <div className="flex-1 p-2">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={energyData.slice(0, 20)}>
                   <Bar dataKey="value" fill="#eab308" opacity={0.6} />
                 </BarChart>
               </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right: Breadth Chart */}
        <div className="w-[30%] bg-[#0a0a0a] border border-[#1f2937] flex flex-col">
          <div className="p-2 border-b border-[#1f2937] bg-[#1a1a1a] font-bold">涨跌分布</div>
          <div className="flex-1 p-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={breadthData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="range" type="category" fontSize={9} width={40} stroke="#555" />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{backgroundColor: '#000', border: '1px solid #333'}} />
                <Bar dataKey="count" radius={[0, 2, 2, 0]}>
                  {breadthData.map((entry, index) => (
                    <rect key={`cell-${index}`} fill={index < 5 ? '#22c55e' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Grid: News & Lists */}
      <div className="h-[30%] flex gap-0.5 shrink-0">
        <div className="w-[45%] bg-[#0a0a0a] border border-[#1f2937] flex flex-col">
          <div className="p-1 border-b border-[#1f2937] bg-[#1a1a1a] flex gap-4 text-[10px]">
             <span className="text-gray-100 font-bold border-b-2 border-red-600">自选简述</span>
             <span className="text-gray-500">自选公告</span>
             <span className="text-gray-500">市场动态</span>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
             {[
               "海南自贸概念回暖 海马汽车涨停",
               "1.77亿元承诺逾期未付, 中来股份...",
               "中来股份2亿元理财履约结案...",
               "奥维通信联合创始人、董事、总裁..."
             ].map((news, i) => (
               <div key={i} className="flex justify-between border-b border-[#1f2937] pb-1 hover:bg-[#1a1a1a] cursor-pointer">
                  <span className="truncate">{news}</span>
                  <span className="text-gray-600 font-mono">2025-12-15</span>
               </div>
             ))}
          </div>
        </div>
        
        <div className="flex-1 bg-[#0a0a0a] border border-[#1f2937] flex flex-col overflow-hidden">
           <table className="w-full text-[10px]">
             <thead className="bg-[#1a1a1a] text-gray-500">
                <tr>
                  <th className="p-1 text-left">代码</th>
                  <th className="p-1 text-left">名称</th>
                  <th className="p-1 text-right">涨跌幅</th>
                  <th className="p-1 text-right">换手率</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-[#1f2937]">
                {[
                  {code: '002865', name: '钧达股份', change: 1.62, turn: 1.03},
                  {code: '600176', name: '中国巨石', change: 9.69, turn: 2.15}
                ].map(s => (
                  <tr key={s.code} className="hover:bg-[#1a1a1a]">
                    <td className="p-1 text-yellow-600">{s.code}</td>
                    <td className="p-1 font-bold">{s.name}</td>
                    <td className="p-1 text-right text-up">{s.change}%</td>
                    <td className="p-1 text-right text-gray-400">{s.turn}%</td>
                  </tr>
                ))}
             </tbody>
           </table>
        </div>

        <div className="w-[30%] bg-[#0a0a0a] border border-[#1f2937] flex flex-col p-2">
           <div className="text-[10px] text-gray-400 mb-1">涨跌停趋势</div>
           <ResponsiveContainer width="100%" height="100%">
             <LineChart data={energyData.slice(0, 30)}>
                <Line type="monotone" dataKey="value" stroke="#ef4444" dot={false} strokeWidth={1} />
             </LineChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default HomeDashboard;
