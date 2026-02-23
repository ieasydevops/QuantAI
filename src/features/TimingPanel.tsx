
import React, { useState } from 'react';
import { ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Bar } from 'recharts';
import { MarketStatus, TradingPosition } from '../types';
import { evolveStrategy } from '../services/geminiService';

const data = Array.from({ length: 40 }).map((_, i) => ({
  date: `2024-03-${i + 1}`,
  price: 2900 + Math.random() * 200 - 100,
  volume: 5000 + Math.random() * 2000,
  ma5: 2950 + Math.random() * 50,
}));

const TimingPanel: React.FC = () => {
  const [marketStatus, setMarketStatus] = useState<MarketStatus>(MarketStatus.SIDEWAYS);
  const [position, setPosition] = useState<TradingPosition>(TradingPosition.HALF);
  const [aiInsight, setAiInsight] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAiEvolution = async () => {
    setLoading(true);
    try {
      const insight = await evolveStrategy({ data: data.slice(-5) });
      setAiInsight(insight);
      // Auto adjust status based on AI
      if (insight.positionLevel > 70) {
        setMarketStatus(MarketStatus.UPTREND);
        setPosition(TradingPosition.HEAVY);
      } else if (insight.positionLevel < 30) {
        setMarketStatus(MarketStatus.DOWNTREND);
        setPosition(TradingPosition.NONE);
      } else {
        setMarketStatus(MarketStatus.SIDEWAYS);
        setPosition(TradingPosition.HALF);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const getSignalColor = (level: number) => {
    if (level > 70) return 'text-red-500'; // Bullish/Strong
    if (level < 30) return 'text-green-500'; // Bearish/Weak
    return 'text-yellow-500'; // Neutral
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] border border-[#1f2937] rounded-sm overflow-hidden">
      <div className="px-3 py-2 border-b border-[#1f2937] flex justify-between items-center bg-[#1a1a1a]">
        <h2 className="text-[11px] font-bold flex items-center gap-2">
          <span className="w-1.5 h-4 bg-red-600 rounded-sm"></span>
          择时系统 - 指数沙盘
        </h2>
        <button 
          onClick={handleAiEvolution}
          disabled={loading}
          className="px-2 py-0.5 bg-red-900/20 hover:bg-red-900/40 border border-red-800 text-[10px] text-red-400 rounded transition-all flex items-center gap-1"
        >
          {loading ? 'AI 进化中...' : 'AI 模型进化'}
        </button>
      </div>
      
      <div className="flex-1 p-1 min-h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#161b22" vertical={false} />
            <XAxis dataKey="date" hide />
            <YAxis stroke="#444" fontSize={9} domain={['auto', 'auto']} orientation="right" />
            <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1f2937', fontSize: '10px' }} />
            <Area type="monotone" dataKey="price" fill="#7f1d1d" stroke="#f87171" fillOpacity={0.05} strokeWidth={1} />
            <Line type="monotone" dataKey="ma5" stroke="#eab308" dot={false} strokeWidth={1} />
            <Bar dataKey="volume" fill="#333" opacity={0.3} yAxisId={1} />
            <YAxis yAxisId={1} hide />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="p-3 bg-black border-t border-[#1f2937] grid grid-cols-2 gap-3">
        <div>
          <p className="text-gray-500 text-[10px] mb-0.5 uppercase tracking-wider">市场状态</p>
          <div className={`text-sm font-bold ${marketStatus === MarketStatus.UPTREND ? 'text-red-500' : marketStatus === MarketStatus.DOWNTREND ? 'text-green-500' : 'text-yellow-500'}`}>
            {marketStatus}
          </div>
        </div>
        
        <div>
          <p className="text-gray-500 text-[10px] mb-0.5 uppercase tracking-wider">仓位建议</p>
          <div className="text-sm font-bold text-gray-100">
            {position} {aiInsight ? `(${aiInsight.positionLevel}%)` : ''}
          </div>
        </div>

        {aiInsight && (
          <div className="col-span-2 pt-2 border-t border-[#1f2937]/50 mt-1">
            <p className="text-gray-500 text-[10px] mb-1 uppercase tracking-wider">AI 择时信号</p>
            <div className={`text-[11px] font-bold mb-2 ${getSignalColor(aiInsight.positionLevel)}`}>
              {aiInsight.suggestion}
            </div>
            <div className="p-2 bg-blue-900/10 border border-blue-900/20 rounded text-[10px] text-blue-300 leading-relaxed italic">
              <span className="font-bold text-blue-400 not-italic mr-1">进化逻辑:</span>
              {aiInsight.logic}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TimingPanel;
