
import React from 'react';
import { ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Bar } from 'recharts';

const dummyData = Array.from({ length: 20 }).map((_, i) => ({
  time: i,
  price: 28000 + Math.random() * 1000,
  sentiment: 20 + Math.random() * 60,
  sentiment2: 2500 + Math.random() * 500,
}));

const ChartWidget = ({ title, data, dataKey, type = 'line', color = '#f87171' }: any) => (
  <div className="flex-1 bg-[#0a0a0a] border border-[#1f2937] flex flex-col overflow-hidden">
    <div className="bg-[#1a1a1a] px-2 py-1 flex justify-between items-center border-b border-[#1f2937]">
      <span className="text-[11px] font-bold text-gray-300">{title}</span>
      <span className="text-[10px] text-gray-500 font-mono">2026-02-04</span>
    </div>
    <div className="flex-1 p-1">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#161b22" vertical={false} />
          <XAxis dataKey="time" hide />
          <YAxis hide domain={['auto', 'auto']} />
          {type === 'area' ? (
             <Area type="monotone" dataKey={dataKey} fill={color} stroke={color} fillOpacity={0.1} />
          ) : (
             <Line type="monotone" dataKey={dataKey} stroke={color} dot={false} strokeWidth={1.5} />
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  </div>
);

const TimingColumn: React.FC = () => {
  return (
    <>
      <div className="h-[34%]">
        <ChartWidget title="指数择时 - 沙盘模式" data={dummyData} dataKey="price" color="#f87171" type="area" />
      </div>
      <div className="h-[33%]">
        <ChartWidget title="短线情绪研判一号" data={dummyData} dataKey="sentiment" color="#3b82f6" />
      </div>
      <div className="h-[33%]">
        <ChartWidget title="短线情绪研判二号" data={dummyData} dataKey="sentiment2" color="#eab308" />
      </div>
    </>
  );
};

export default TimingColumn;
