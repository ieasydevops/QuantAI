import React, { useState } from 'react';
import TimingColumn from '../../features/TimingColumn';
import MarketCenter from '../../features/MarketCenter';
import AnalysisColumn from '../../features/AnalysisColumn';
import PatternAlert from '../../features/PatternAlert';

const TimingSystem: React.FC = () => {
  const [selectedStock, setSelectedStock] = useState<any>({
    code: '002865',
    name: '钧达股份',
    change: 1.62,
    concepts: ['光伏', '商业航天', '海南自贸', '新能源车']
  });

  return (
    <div className="h-full flex flex-col bg-black overflow-hidden">
      {/* 主内容区域 */}
      <div className="flex-1 flex overflow-hidden p-0.5 gap-0.5 relative">
        {/* Left Column */}
        <div className="w-[22%] flex flex-col gap-0.5 h-full overflow-y-auto">
          <TimingColumn />
        </div>
        {/* Center Column */}
        <div className="flex-1 flex flex-col gap-0.5 h-full min-w-0">
          <MarketCenter onSelectStock={setSelectedStock} selectedStockCode={selectedStock?.code} />
        </div>
        {/* Right Column */}
        <div className="w-[25%] flex flex-col gap-0.5 h-full overflow-y-auto">
          <AnalysisColumn stock={selectedStock} />
        </div>

        {/* Floating Pattern Alert Window */}
        <div className="absolute bottom-10 right-4 w-72 z-50">
          <PatternAlert />
        </div>
      </div>
    </div>
  );
};

export default TimingSystem;
