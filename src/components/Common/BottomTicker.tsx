
import React from 'react';

const BottomTicker: React.FC = () => {
  const marketData = {
    上证指数: { price: 3102.20, change: 0.85, up: true },
    深证成指: { price: 9856.78, change: 1.23, up: true },
    创业板指: { price: 2311.51, change: -0.40, up: false },
    科创50: { price: 1123.45, change: 2.15, up: true },
    沪深300: { price: 3856.78, change: 0.95, up: true },
    成交额: "1.06万亿"
  };

  const news = [
    "20:54 俄罗斯央行调查：预计2026年关键利率平均为14.1%",
    "20:55 【炮轰AI手机？零一万物CEO李开复：AI领域里手机绝地对错...】",
    "20:56 美国加州天然气公司向公共事业委员会提交申请，调高天然气管输费用...",
    "20:58 工信部发布算力基础设施高质量发展行动计划...",
    "21:00 特斯拉第二季度交付量超预期，股价盘后上涨3%",
    "21:05 中国6月制造业PMI为50.2，连续4个月处于扩张区间"
  ];

  return (
    <footer className="h-7 bg-[#111] border-t border-[#1f2937] flex items-center px-2 shrink-0 overflow-hidden text-[10px]">
      {/* Left Section - News Ticker */}
      <div className="flex-1 flex items-center gap-2 overflow-hidden">
        <div className="flex items-center bg-[#1a1a1a] px-2 py-1 rounded mr-2 shrink-0">
          <span className="text-yellow-500 font-bold mr-1.5">快讯</span>
          <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
        </div>
        
        <div className="flex-1 overflow-hidden relative">
          <div className="whitespace-nowrap flex animate-[scroll_40s_linear_infinite] gap-8">
            {news.map((item, index) => (
              <span 
                key={index} 
                className="text-gray-400 hover:text-white cursor-pointer transition-colors"
              >
                {item}
              </span>
            ))}
            {/* Duplicate news for seamless loop */}
            {news.map((item, index) => (
              <span 
                key={`dup-${index}`} 
                className="text-gray-400 hover:text-white cursor-pointer transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right Section - Market Indices */}
      <div className="flex items-center gap-4 px-3 bg-[#1a1a1a] rounded-l border-l border-t border-b border-[#1f2937] shrink-0">
        {Object.entries(marketData).map(([name, data]) => {
          if (name === '成交额') {
            return (
              <div key={name} className="flex items-center gap-1.5 text-gray-400">
                <span>{name}</span>
                <span className="text-gray-300 font-mono">{data}</span>
              </div>
            );
          }
          return (
            <div key={name} className="flex items-center gap-1.5">
              <span className="text-gray-400">{name}</span>
              <span className={`font-mono ${data.up ? 'text-red-500' : 'text-green-500'}`}>
                {data.price.toFixed(2)}
              </span>
              <span className={`${data.up ? 'text-red-500' : 'text-green-500'}`}>
                {data.up ? '+' : ''}{data.change.toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </footer>
  );
};

export default BottomTicker;
