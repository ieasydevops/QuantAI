
import React, { useState } from 'react';
import { ComposedChart, Area, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Bar, Line } from 'recharts';

const dummyIntraday = Array.from({ length: 120 }).map((_, i) => ({
  time: i,
  val: 9.5 + Math.sin(i / 20) * 0.5 + Math.random() * 0.1,
  vol: Math.random() * 5000,
  ma: 9.6 + Math.sin(i / 25) * 0.4
}));

const dummyKLine = Array.from({ length: 40 }).map((_, i) => {
  const open = 9 + Math.random() * 2;
  const close = open + (Math.random() - 0.5) * 1.5;
  const high = Math.max(open, close) + Math.random() * 0.5;
  const low = Math.min(open, close) - Math.random() * 0.5;
  return {
    date: `2025/12/${i % 30 + 1}`,
    open, close, high, low,
    vol: Math.random() * 10000,
    ma5: open + 0.2,
    ma10: open + 0.5
  };
});

interface AnalysisColumnProps {
  stock: any;
}

const AnalysisColumn: React.FC<AnalysisColumnProps> = ({ stock }) => {
  const [chartType, setChartType] = useState<'分时' | '日线'>('分时');

  if (!stock) return <div className="p-4 text-gray-500 text-xs italic">请选择个股进行分析...</div>;

  return (
    <div className="flex flex-col h-full gap-0.5 overflow-hidden">
      {/* Top Controls & Meta */}
      <div className="bg-[#0a0a0a] border border-[#1f2937] shrink-0 p-2">
        <div className="flex justify-between items-center mb-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-200">[{stock.code}] {stock.name}</span>
            <span className="text-[10px] text-gray-500">前复权</span>
          </div>
          <div className="flex gap-1">
            {['分时', '1分', '5分', '日线'].map(t => (
              <button 
                key={t}
                onClick={() => setChartType(t as any)}
                className={`px-1.5 py-0.5 text-[9px] rounded-sm border ${chartType === t ? 'bg-blue-900/30 border-blue-500 text-blue-400' : 'border-gray-800 text-gray-500'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="text-[10px] text-yellow-500 flex gap-2 overflow-hidden whitespace-nowrap">
           概念: {stock.concepts?.join(' ') || '行业标杆'}
        </div>
      </div>

      {/* Main Chart Area */}
      <div className="h-[40%] bg-[#0a0a0a] border border-[#1f2937] flex flex-col relative">
        <div className="absolute top-1 left-2 z-10 text-[9px] text-gray-500 font-mono">
           {chartType === '分时' ? '价格: 9.85' : 'BOLL(20) 中轨: 3.23'}
        </div>
        <div className="flex-1 p-0.5">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === '分时' ? (
              <ComposedChart data={dummyIntraday}>
                <CartesianGrid strokeDasharray="1 1" stroke="#161b22" />
                <XAxis dataKey="time" hide />
                <YAxis domain={['auto', 'auto']} orientation="right" fontSize={9} stroke="#555" />
                <Area type="monotone" dataKey="val" fill="#2563eb" stroke="#2563eb" fillOpacity={0.1} strokeWidth={1} />
                <Line type="monotone" dataKey="ma" stroke="#eab308" dot={false} strokeWidth={1} />
              </ComposedChart>
            ) : (
              <ComposedChart data={dummyKLine}>
                <CartesianGrid strokeDasharray="1 1" stroke="#161b22" />
                <XAxis dataKey="date" hide />
                <YAxis domain={['auto', 'auto']} orientation="right" fontSize={9} stroke="#555" />
                {/* Simplified K-line visualization using Bar for now as Recharts Candle is custom */}
                <Bar dataKey="close" fill="#f87171" barSize={4} />
                <Line type="monotone" dataKey="ma5" stroke="#fff" dot={false} strokeWidth={1} />
                <Line type="monotone" dataKey="ma10" stroke="#f0f" dot={false} strokeWidth={1} />
              </ComposedChart>
            )}
          </ResponsiveContainer>
        </div>
        {/* Volume Area */}
        <div className="h-12 border-t border-[#1f2937] p-0.5">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartType === '分时' ? dummyIntraday : dummyKLine}>
               <Bar dataKey="vol" fill="#333" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Lower Technical Area */}
      <div className="flex-1 bg-[#0a0a0a] border border-[#1f2937] flex flex-col p-2 overflow-y-auto">
        <div className="flex border-b border-[#1f2937] mb-2 shrink-0">
          {['指标', '模板', 'MACD', 'KDJ', 'RSI'].map(tab => (
            <span key={tab} className="px-2 py-1 text-[9px] text-gray-500 hover:text-gray-300 cursor-pointer">{tab}</span>
          ))}
        </div>
        
        <div className="space-y-3">
          <div className="p-2 bg-blue-900/10 border border-blue-900/30 rounded text-[10px] text-blue-300 leading-relaxed italic animate-in slide-in-from-right-4">
            "AI模型在 10:45 监测到主力买入信号。当前处于{stock.name}的主升阶段模式。建议在下方支撑位附近耐心持股，目标位关注前期高点..."
          </div>
          
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[10px]">
            <div className="flex justify-between"><span className="text-gray-600">换手率</span><span className="text-gray-300">7.74%</span></div>
            <div className="flex justify-between"><span className="text-gray-600">市盈率</span><span className="text-gray-300">28.6</span></div>
            <div className="flex justify-between"><span className="text-gray-600">总市值</span><span className="text-gray-300">124.5亿</span></div>
            <div className="flex justify-between"><span className="text-gray-600">主力买入</span><span className="text-up">+2400w</span></div>
          </div>

          <div className="mt-2 border-t border-[#1f2937] pt-2">
            <h4 className="text-[10px] font-bold text-gray-400 mb-1">分时监控预警:</h4>
            <ul className="text-[9px] space-y-1 text-gray-500">
              <li className="flex justify-between"><span>10:30:45</span> <span className="text-up">触发首板模式预警</span></li>
              <li className="flex justify-between"><span>09:45:12</span> <span className="text-blue-400">成交量异常放大</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisColumn;
