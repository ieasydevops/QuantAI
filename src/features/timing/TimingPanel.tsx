import React from 'react';
import { Card, Row, Col, Progress, Tag, Statistic, Space, Divider } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, ClockCircleOutlined, BarChartOutlined } from '@ant-design/icons';

interface TimingPanelProps {
  // 可以添加自定义属性
}

export const TimingPanel: React.FC<TimingPanelProps> = () => {
  // 模拟市场时机分析数据
  const timingAnalysisData = {
    market: {
      name: '沪深300',
      current: 3850.25,
      change: 25.75,
      changePercent: 0.67,
      timingScore: 75,
      trend: '上升',
      signal: '买入',
    },
    technicalIndicators: [
      { name: 'MACD', value: '金叉', status: 'bullish' },
      { name: 'RSI', value: '65', status: '中性' },
      { name: 'KDJ', value: '金叉', status: 'bullish' },
      { name: '布林带', value: '中轨上方', status: 'bullish' },
    ],
    sentiment: {
      score: 68,
      trend: '乐观',
      description: '市场情绪乐观，资金流入明显',
    },
    volume: {
      current: '1200亿',
      previous: '950亿',
      changePercent: 26.32,
      status: '放量上涨',
    },
    supportResistance: {
      support: 3800,
      resistance: 3900,
      current: 3850.25,
    },
  };

  return (
    <div className="timing-panel">
      <Row gutter={[16, 16]}>
        {/* 市场概览 */}
        <Col xs={24} md={12}>
          <Card className="bg-[#161b22] border-[#30363d]">
            <h4 className="text-base font-medium text-white mb-4">市场概览</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">{timingAnalysisData.market.name}</span>
                <div className="text-right">
                  <div className="text-white font-medium">{timingAnalysisData.market.current}</div>
                  <div className={`text-sm ${timingAnalysisData.market.changePercent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {timingAnalysisData.market.changePercent >= 0 ? '+' : ''}
                    {timingAnalysisData.market.changePercent}%
                    ({timingAnalysisData.market.changePercent >= 0 ? '+' : ''}{timingAnalysisData.market.change})
                  </div>
                </div>
              </div>
              <Divider className="bg-[#30363d] my-2" />
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm text-gray-400 mb-1">
                    <span>择时得分</span>
                    <span>{timingAnalysisData.market.timingScore}/100</span>
                  </div>
                  <Progress 
                    percent={timingAnalysisData.market.timingScore} 
                    strokeColor={timingAnalysisData.market.timingScore >= 60 ? '#52c41a' : '#faad14'}
                    showInfo={false}
                    className="bg-[#30363d]"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">市场趋势</span>
                  <Tag color={timingAnalysisData.market.trend === '上升' ? 'green' : 'red'}>
                    {timingAnalysisData.market.trend}
                  </Tag>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">择时信号</span>
                  <Tag color={timingAnalysisData.market.signal === '买入' ? 'green' : timingAnalysisData.market.signal === '卖出' ? 'red' : 'blue'}>
                    {timingAnalysisData.market.signal}
                  </Tag>
                </div>
              </div>
            </div>
          </Card>
        </Col>

        {/* 技术指标 */}
        <Col xs={24} md={12}>
          <Card className="bg-[#161b22] border-[#30363d]">
            <h4 className="text-base font-medium text-white mb-4">技术指标</h4>
            <div className="grid grid-cols-2 gap-4">
              {timingAnalysisData.technicalIndicators.map((indicator, index) => (
                <div key={index} className="bg-[#0d1117] p-3 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">{indicator.name}</div>
                  <div className="flex justify-between items-center">
                    <span className="text-white font-medium">{indicator.value}</span>
                    <Tag color={indicator.status === 'bullish' ? 'green' : indicator.status === 'bearish' ? 'red' : 'blue'}>
                      {indicator.status}
                    </Tag>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Col>

        {/* 市场情绪 */}
        <Col xs={24} md={8}>
          <Card className="bg-[#161b22] border-[#30363d]">
            <h4 className="text-base font-medium text-white mb-4">市场情绪</h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm text-gray-400 mb-1">
                  <span>情绪得分</span>
                  <span>{timingAnalysisData.sentiment.score}/100</span>
                </div>
                <Progress 
                  percent={timingAnalysisData.sentiment.score} 
                  strokeColor={timingAnalysisData.sentiment.score >= 60 ? '#52c41a' : '#faad14'}
                  showInfo={false}
                  className="bg-[#30363d]"
                />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">情绪趋势</span>
                <Tag color={timingAnalysisData.sentiment.trend === '乐观' ? 'green' : 'red'}>
                  {timingAnalysisData.sentiment.trend}
                </Tag>
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">情绪描述</div>
                <div className="text-white text-sm">{timingAnalysisData.sentiment.description}</div>
              </div>
            </div>
          </Card>
        </Col>

        {/* 成交量分析 */}
        <Col xs={24} md={8}>
          <Card className="bg-[#161b22] border-[#30363d]">
            <h4 className="text-base font-medium text-white mb-4">成交量分析</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">当前成交量</span>
                <span className="text-white font-medium">{timingAnalysisData.volume.current}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">昨日成交量</span>
                <span className="text-white">{timingAnalysisData.volume.previous}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">成交量变化</span>
                <span className="text-green-500">+{timingAnalysisData.volume.changePercent}%</span>
              </div>
              <Divider className="bg-[#30363d] my-2" />
              <div className="flex justify-between items-center">
                <span className="text-gray-400">量能状态</span>
                <Tag color="green">{timingAnalysisData.volume.status}</Tag>
              </div>
            </div>
          </Card>
        </Col>

        {/* 支撑阻力 */}
        <Col xs={24} md={8}>
          <Card className="bg-[#161b22] border-[#30363d]">
            <h4 className="text-base font-medium text-white mb-4">支撑阻力</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">支撑位</span>
                <span className="text-white font-medium">{timingAnalysisData.supportResistance.support}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">当前价格</span>
                <span className="text-white font-medium">{timingAnalysisData.supportResistance.current}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">阻力位</span>
                <span className="text-white font-medium">{timingAnalysisData.supportResistance.resistance}</span>
              </div>
              <Divider className="bg-[#30363d] my-2" />
              <div className="text-sm text-gray-400">
                当前价格位于支撑位和阻力位之间，距离阻力位还有{timingAnalysisData.supportResistance.resistance - timingAnalysisData.supportResistance.current}点。
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default TimingPanel;