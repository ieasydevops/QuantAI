
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const curveData = Array.from({ length: 30 }).map((_, i) => ({
  date: `2026-01-${(i % 30) + 1}`,
  yield: 10 + i * 0.5 + Math.random() * 2 - (i > 15 ? 5 : 0),
  benchmark: 10 + i * 0.2
}));

const MOCK_TRADES = [
  { id: 1, name: '沃特股份', buyTime: '2026/02/11 10:46', buyPrice: 24.61, yield: 6.81, status: '持仓' },
  { id: 2, name: '中国巨石', buyTime: '2026/02/11 10:46', buyPrice: 25.58, yield: 9.69, status: '持仓' },
  { id: 3, name: '德邦科技', buyTime: '2026/02/11 10:15', buyPrice: 58.52, yield: 13.59, status: '持仓' },
  { id: 4, name: '中国动力', buyTime: '2026/02/11 09:41', buyPrice: 32.66, yield: 9.41, status: '持仓' },
  { id: 5, name: '中文在线', buyTime: '2026/02/10 10:26', buyPrice: 40.68, yield: 15.31, status: '已卖出', sellTime: '2026/02/11 09:33', profit: 1.77 },
  { id: 6, name: '诺泰生物', buyTime: '2026/02/10 10:18', buyPrice: 12.88, yield: 11.23, status: '已卖出', sellTime: '2026/02/11 09:34', profit: 7.22 },
];

const BacktestDashboard: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] border border-[#1f2937] overflow-hidden text-[11px]">
      <div className="p-2 border-b border-[#1f2937] bg-[#1a1a1a] flex justify-between items-center">
        <h2 className="font-bold flex items-center gap-2">
          <span className="w-1.5 h-4 bg-green-500 rounded-sm"></span>
          策略累计收益
        </h2>
        <div className="flex gap-4">
           <span className="text-up font-bold">累计收益: +32.41%</span>
           <span className="text-gray-500">选择策略: <select className="bg-black border border-[#333] outline-none"><option>低吸模式</option></select></span>
        </div>
      </div>

      <div className="flex-1 flex flex-col min-h-0">
        {/* Equity Curve */}
        <div className="h-[40%] p-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={curveData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#161b22" vertical={false} />
              <XAxis dataKey="date" hide />
              <YAxis fontSize={9} stroke="#555" />
              <Tooltip contentStyle={{backgroundColor: '#000', border: '1px solid #333'}} />
              <Area type="monotone" dataKey="yield" stroke="#f87171" fill="#7f1d1d" fillOpacity={0.1} strokeWidth={2} name="策略收益" />
              <Line type="monotone" dataKey="benchmark" stroke="#2563eb" dot={false} strokeWidth={1} name="沪深300" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Trade Details Table */}
        <div className="flex-1 border-t border-[#1f2937] overflow-hidden flex flex-col">
          <div className="p-1.5 bg-[#161b22] text-gray-400 font-bold border-b border-[#1f2937]">历史交易明细</div>
          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#0f172a] text-gray-500 sticky top-0 border-b border-[#1f2937]">
                <tr>
                  <th className="p-2 font-normal">名称</th>
                  <th className="p-2 font-normal">买入时间</th>
                  <th className="p-2 font-normal text-right">买入价格</th>
                  <th className="p-2 font-normal text-right">买入涨幅</th>
                  <th className="p-2 font-normal">卖出时间</th>
                  <th className="p-2 font-normal text-right">单次收益</th>
                  <th className="p-2 font-normal pr-4">入选模式</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1f2937]">
                {MOCK_TRADES.map((t) => (
                  <tr key={t.id} className="hover:bg-[#1a1a1a]">
                    <td className="p-2 font-bold text-yellow-600">{t.name}</td>
                    <td className="p-2 text-gray-500 font-mono">{t.buyTime}</td>
                    <td className="p-2 text-right font-mono">{t.buyPrice}</td>
                    <td className="p-2 text-right text-up font-mono">{t.yield}%</td>
                    <td className="p-2 text-gray-500 font-mono">{t.sellTime || '--'}</td>
                    <td className={`p-2 text-right font-mono font-bold ${t.profit && t.profit > 0 ? 'text-up' : 'text-gray-400'}`}>
                      {t.profit ? `+${t.profit}%` : '0.00%'}
                    </td>
                    <td className="p-2 pr-4 text-blue-400">低吸模式</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BacktestDashboard;
