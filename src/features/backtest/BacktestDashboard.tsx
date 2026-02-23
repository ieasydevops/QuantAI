
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const curveData = Array.from({ length: 30 }).map((_, i) => ({
  date: `T-${30 - i}`,
  yield: 100 + Math.pow(i, 1.4) * (1 + Math.random() * 0.2),
  benchmark: 100 + i * 0.8,
}));

const BacktestDashboard: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#161b22] border border-[#30363d] rounded-lg">
      <div className="p-4 border-b border-[#30363d] bg-[#1c2128]">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <span className="w-2 h-6 bg-green-500 rounded-full"></span>
          收益率回测系统
        </h2>
      </div>
      <div className="grid grid-cols-4 gap-4 p-4">
        {[
          { label: '胜率', value: '68.5%', sub: '最近3个月' },
          { label: '累计收益', value: '+42.3%', sub: '超越大盘 15.2%' },
          { label: '最大回撤', value: '4.2%', sub: '低风险评级' },
          { label: '盈亏比', value: '2.4:1', sub: '模式优势显著' },
        ].map(stat => (
          <div key={stat.label} className="p-3 bg-[#0d1117] border border-[#30363d] rounded-lg">
            <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
            <p className="text-xl font-bold text-white">{stat.value}</p>
            <p className="text-[10px] text-gray-400 mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>
      <div className="flex-1 p-2 min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={curveData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#30363d" vertical={false} />
            <XAxis dataKey="date" stroke="#8b949e" fontSize={10} hide />
            <YAxis stroke="#8b949e" fontSize={10} />
            <Tooltip contentStyle={{ backgroundColor: '#0d1117', border: '1px solid #30363d' }} />
            <Line type="monotone" dataKey="yield" stroke="#238636" dot={false} strokeWidth={2} name="系统收益" />
            <Line type="monotone" dataKey="benchmark" stroke="#8b949e" dot={false} strokeDasharray="5 5" name="基准指数" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BacktestDashboard;
