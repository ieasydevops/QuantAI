
import React from 'react';

const NEWS = [
  "20:54 俄罗斯央行调查：预计2026年关键利率平均为14.1%",
  "20:55 【炮轰AI手机？零一万物CEO李开复：AI领域里手机绝地对错...】",
  "20:56 美国加州天然气公司向公共事业委员会提交申请，调高天然气管输费用...",
  "20:58 工信部发布算力基础设施高质量发展行动计划..."
];

const BottomTicker: React.FC = () => {
  return (
    <footer className="h-8 bg-[#0a0a0a] border-t border-[#1f2937] flex items-center px-2 shrink-0 overflow-hidden text-[10px]">
      <div className="flex items-center bg-[#111] px-2 h-full border-r border-[#1f2937] shrink-0 mr-4">
        <span className="text-yellow-500 font-bold mr-2">快讯</span>
        <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></div>
      </div>
      
      <div className="flex-1 overflow-hidden relative">
        <div className="whitespace-nowrap flex animate-[scroll_30s_linear_infinite] gap-12">
          {NEWS.map((n, i) => (
            <span key={i} className="text-gray-400 hover:text-white cursor-pointer transition-colors">{n}</span>
          ))}
          {/* Duplicate for seamless loop if needed, for now just simple list */}
        </div>
      </div>

      <div className="flex items-center gap-4 pl-4 border-l border-[#1f2937] shrink-0 text-gray-500">
        <div className="flex gap-1.5">
          <span>上证</span> <span className="text-up font-mono">3102.20</span> <span className="text-up">+0.85%</span>
        </div>
        <div className="flex gap-1.5">
          <span>成交额</span> <span className="text-gray-300 font-mono">1.06万亿</span>
        </div>
        <div className="flex gap-1.5">
          <span>创指</span> <span className="text-down font-mono">2311.51</span> <span className="text-down">-0.40%</span>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </footer>
  );
};

export default BottomTicker;
