
import React, { useState } from 'react';
import { MOCK_NEWS } from '../constants';
import { analyzeNewsImpact, generateInvestmentReport } from '../services/geminiService';

const AINews: React.FC = () => {
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<Record<string, any>>({});
  const [generatingReport, setGeneratingReport] = useState(false);
  const [report, setReport] = useState<any>(null);

  const handleAnalyze = async (id: string, text: string) => {
    setAnalyzingId(id);
    try {
      const res = await analyzeNewsImpact(text);
      setAnalysis(prev => ({ ...prev, [id]: res }));
    } catch (e) {
      console.error(e);
    } finally {
      setAnalyzingId(null);
    }
  };

  const handleGenerateReport = async () => {
    setGeneratingReport(true);
    try {
      const res = await generateInvestmentReport(MOCK_NEWS);
      setReport(res);
    } catch (e) {
      console.error(e);
    } finally {
      setGeneratingReport(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] border border-[#1f2937] rounded-sm overflow-hidden">
      <div className="p-2 border-b border-[#1f2937] bg-[#1a1a1a] flex justify-between items-center">
        <h2 className="text-[11px] font-bold flex items-center gap-2">
          <span className="w-1.5 h-4 bg-cyan-600 rounded-sm"></span>
          AI 智能内参 / 实时快讯
        </h2>
        <button 
          onClick={handleGenerateReport}
          disabled={generatingReport}
          className="px-2 py-0.5 bg-cyan-900/40 hover:bg-cyan-800/60 border border-cyan-800 text-[10px] text-cyan-400 rounded transition-all flex items-center gap-1"
        >
          {generatingReport ? (
            <span className="animate-pulse">报告生成中...</span>
          ) : (
            <><span>📝</span> 生成投资内参</>
          )}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {/* Report Section - Show if exists */}
        {report && (
          <div className="mb-6 p-4 bg-[#0d1117] border border-cyan-900/50 rounded animate-in fade-in slide-in-from-top-2 duration-500">
            <div className="flex justify-between items-start border-b border-[#1f2937] pb-2 mb-3">
              <h3 className="text-sm font-bold text-cyan-400">{report.reportTitle}</h3>
              <span className="text-[10px] text-gray-500 font-mono">TOP SECRET / INTERNAL</span>
            </div>
            
            <div className="space-y-4 text-[11px] leading-relaxed">
              <section>
                <h4 className="text-gray-400 font-bold mb-1 border-l-2 border-gray-600 pl-2">【市场综述】</h4>
                <p className="text-gray-300">{report.marketSummary}</p>
              </section>

              <section>
                <h4 className="text-gray-400 font-bold mb-2 border-l-2 border-gray-600 pl-2">【主线题材挖掘】</h4>
                <div className="grid grid-cols-1 gap-2">
                  {report.keyThemes.map((theme: any, idx: number) => (
                    <div key={idx} className="bg-[#161b22] p-2 border border-[#30363d] rounded">
                      <div className="flex justify-between mb-1">
                        <span className="font-bold text-yellow-500"># {theme.name}</span>
                        <span className="text-orange-500">{theme.rating}</span>
                      </div>
                      <p className="text-gray-400 text-[10px]">{theme.logic}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="text-gray-400 font-bold mb-1 border-l-2 border-gray-600 pl-2">【重点监控池】</h4>
                <div className="flex flex-wrap gap-2">
                  {report.potentialStocks.map((s: string) => (
                    <span key={s} className="px-2 py-0.5 bg-red-950/20 border border-red-900/30 text-red-400 rounded font-bold font-mono">
                      {s}
                    </span>
                  ))}
                </div>
              </section>

              <div className="mt-4 pt-3 border-t border-dashed border-[#1f2937]">
                <p className="text-red-500/80 italic text-[10px]">
                  ⚠️ 风险提示：{report.riskWarning}
                </p>
              </div>
            </div>
            <button 
              onClick={() => setReport(null)}
              className="mt-4 w-full py-1 text-[10px] text-gray-600 hover:text-gray-400 border border-transparent hover:border-[#1f2937] transition-all"
            >
              隐藏内参报告
            </button>
          </div>
        )}

        {/* Real-time News List */}
        <div className="space-y-5">
          {MOCK_NEWS.map((item) => (
            <div key={item.id} className="relative pl-4 border-l border-[#30363d] group">
              <div className="absolute -left-[3.5px] top-1 w-1.5 h-1.5 bg-cyan-800 rounded-full group-hover:bg-cyan-500 transition-colors"></div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-mono text-gray-500">{item.time}</span>
                <div className={`px-1 py-0.5 rounded text-[9px] font-bold ${item.impact === 'positive' ? 'text-red-500' : 'text-green-500'}`}>
                  {item.impact === 'positive' ? '● 利好' : '● 关注'}
                </div>
              </div>
              <h3 className="text-[12px] font-bold text-gray-200 mb-1.5 group-hover:text-cyan-400 transition-colors">{item.title}</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed mb-2 line-clamp-3">
                {item.content}
              </p>
              <div className="flex flex-wrap gap-2 items-center">
                {item.relatedSectors.map(s => (
                  <span key={s} className="text-[9px] text-blue-500/70">#{s}</span>
                ))}
                <button 
                  onClick={() => handleAnalyze(item.id, item.title + item.content)}
                  disabled={analyzingId === item.id}
                  className="ml-auto text-[10px] text-gray-500 hover:text-cyan-400 border border-transparent hover:border-[#1f2937] px-1 rounded transition-all"
                >
                  {analyzingId === item.id ? '正在穿透分析...' : 'AI 穿透解析'}
                </button>
              </div>
              
              {analysis[item.id] && (
                <div className="mt-2 p-2 bg-[#1a1a1a] border border-blue-900/30 rounded text-[10px] animate-in slide-in-from-left-2">
                  <div className="text-blue-400 font-bold mb-1 flex items-center gap-1">
                    <span className="w-1 h-3 bg-blue-500"></span> 深度解读
                  </div>
                  <p className="text-gray-400 mb-2 leading-tight">{analysis[item.id].reason}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">关联标的：</span>
                    {analysis[item.id].stocks.map((s: string) => (
                      <span key={s} className="text-yellow-600 font-bold hover:underline cursor-pointer">{s}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AINews;
