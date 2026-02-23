import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Table, Tag, Alert, Badge, Space, Button, Tabs, Statistic } from 'antd';
import { useParams } from 'react-router-dom';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import LineChart from '../../components/Charts/LineChart';
import KLineChart from '../../components/Charts/KLineChart';
import StockPicker from '../../features/stock/StockPicker';
import useDefaultWebSocket from '../../hooks/useWebSocket';

const StockAnalysis: React.FC = () => {
  // 使用WebSocket钩子
  const { isConnected } = useDefaultWebSocket();
  
  // 获取路由参数
  const params = useParams<{ code: string }>();
  const [stockCode, setStockCode] = useState(params?.code || '600519');

  // 模拟股票基本信息
  const stockInfo = {
    code: stockCode,
    name: stockCode === '600519' ? '贵州茅台' : stockCode === '000858' ? '五粮液' : stockCode === '600036' ? '招商银行' : '股票名称',
    price: stockCode === '600519' ? 1687.50 : stockCode === '000858' ? 145.67 : stockCode === '600036' ? 38.76 : 100.00,
    change: stockCode === '600519' ? 86.50 : stockCode === '000858' ? 5.67 : stockCode === '600036' ? 1.26 : 5.00,
    changePercent: stockCode === '600519' ? 5.38 : stockCode === '000858' ? 4.05 : stockCode === '600036' ? 3.37 : 5.00,
    open: stockCode === '600519' ? 1610.00 : stockCode === '000858' ? 140.00 : stockCode === '600036' ? 37.50 : 95.00,
    high: stockCode === '600519' ? 1695.00 : stockCode === '000858' ? 146.50 : stockCode === '600036' ? 39.00 : 102.00,
    low: stockCode === '600519' ? 1605.00 : stockCode === '000858' ? 139.50 : stockCode === '600036' ? 37.40 : 94.50,
    volume: stockCode === '600519' ? 2345678 : stockCode === '000858' ? 3456789 : stockCode === '600036' ? 4567890 : 1234567,
    amount: stockCode === '600519' ? 3956789012 : stockCode === '000858' ? 503456789 : stockCode === '600036' ? 177890123 : 123456789,
    marketCap: stockCode === '600519' ? 2118900000000 : stockCode === '000858' ? 678900000000 : stockCode === '600036' ? 102345678900 : 50000000000,
    pe: stockCode === '600519' ? 32.5 : stockCode === '000858' ? 28.7 : stockCode === '600036' ? 12.3 : 15.0,
    pb: stockCode === '600519' ? 15.2 : stockCode === '000858' ? 12.8 : stockCode === '600036' ? 1.8 : 2.5,
    roe: stockCode === '600519' ? 30.5 : stockCode === '000858' ? 25.7 : stockCode === '600036' ? 15.3 : 10.0,
  };

  // 模拟股票技术指标
  const technicalIndicators = [
    { name: 'MACD', value: '金叉', signal: '买入', confidence: 85 },
    { name: 'KDJ', value: '金叉', signal: '买入', confidence: 80 },
    { name: 'RSI', value: '65', signal: '中性', confidence: 75 },
    { name: 'BOLL', value: '上轨', signal: '买入', confidence: 70 },
    { name: 'MA', value: '多头排列', signal: '买入', confidence: 90 },
  ];

  // 模拟资金流向
  const fundFlow = {
    today: {
      netFlow: 125678901,
      largeOrder: 89765432,
      mediumOrder: 23456789,
      smallOrder: 12456680,
    },
    fiveDays: {
      netFlow: 456789012,
      largeOrder: 321456789,
      mediumOrder: 98765432,
      smallOrder: 36566791,
    },
    tenDays: {
      netFlow: 897654321,
      largeOrder: 654321987,
      mediumOrder: 187654321,
      smallOrder: 55678013,
    },
  };

  // 模拟历史价格数据
  const priceHistory = {
    xAxis: ['1月', '2月', '3月', '4月', '5月', '6月'],
    series: [
      {
        name: '股票价格',
        data: stockCode === '600519' ? [1450, 1520, 1580, 1620, 1650, 1687.5] : stockCode === '000858' ? [120, 125, 130, 135, 140, 145.67] : stockCode === '600036' ? [32, 34, 35, 36, 37, 38.76] : [80, 85, 90, 95, 98, 100],
        color: '#1890ff',
      },
    ],
  };

  // 模拟K线数据
  const klineData = Array.from({ length: 30 }, (_, i) => {
    const basePrice = stockInfo.price * (1 - (30 - i) * 0.01);
    return {
      date: new Date(Date.now() - (30 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      open: basePrice * (1 + Math.random() * 0.02 - 0.01),
      high: basePrice * (1 + Math.random() * 0.04),
      low: basePrice * (1 - Math.random() * 0.04),
      close: basePrice * (1 + Math.random() * 0.02 - 0.01),
      volume: Math.floor(Math.random() * 1000000) + 100000,
    };
  });

  // 表格列定义
  const indicatorColumns = [
    { title: '指标名称', dataIndex: 'name', key: 'name', render: (text: string) => <span className="text-white">{text}</span> },
    { title: '指标值', dataIndex: 'value', key: 'value', render: (text: string) => <span className="text-white">{text}</span> },
    { 
      title: '信号', 
      dataIndex: 'signal', 
      key: 'signal', 
      render: (signal: string) => {
        let color = '';
        switch (signal) {
          case '买入':
            color = 'green';
            break;
          case '卖出':
            color = 'red';
            break;
          default:
            color = 'blue';
        }
        return <Tag color={color}>{signal}</Tag>;
      }
    },
    { 
      title: '置信度', 
      dataIndex: 'confidence', 
      key: 'confidence', 
      render: (confidence: number) => (
        <div className="flex items-center">
          <span className="text-white mr-2">{confidence}%</span>
          <div className="flex-1 bg-gray-700 rounded-full h-2">
            <div 
              className="bg-green-500 h-2 rounded-full" 
              style={{ width: `${confidence}%` }}
            ></div>
          </div>
        </div>
      )
    },
  ];

  return (
    <div className="stock-analysis">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">个股分析</h1>
        <p className="text-medium-gray">深入分析个股走势，把握投资机会</p>
      </div>

      {/* WebSocket 连接状态 */}
      <div className="mb-6">
        <Alert
          message={`WebSocket 连接状态: ${isConnected ? '已连接' : '未连接'}`}
          type={isConnected ? 'success' : 'error'}
          showIcon
          className="bg-dark-gray border-medium-gray"
        />
      </div>

      {/* 股票选择器 */}
      <Card className="bg-dark-gray border-medium-gray/30 mb-6">
        <StockPicker selectedCode={stockCode} onSelectCode={setStockCode} />
      </Card>

      {/* 股票基本信息 */}
      <Card className="bg-dark-gray border-medium-gray/30 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
          <div>
            <h2 className="text-xl font-bold text-white">{stockInfo.name} ({stockInfo.code})</h2>
            <div className="text-3xl font-bold mt-2" style={{ color: stockInfo.change >= 0 ? '#52c41a' : '#f5222d' }}>
              {stockInfo.price.toFixed(2)}
              <span className="text-lg ml-2">
                {stockInfo.change >= 0 ? '+' : ''}{stockInfo.change.toFixed(2)} ({stockInfo.changePercent.toFixed(2)}%)
              </span>
            </div>
          </div>
          <div className="mt-4 md:mt-0 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-medium-gray text-sm">开盘</div>
              <div className="text-white">{stockInfo.open.toFixed(2)}</div>
            </div>
            <div>
              <div className="text-medium-gray text-sm">最高</div>
              <div className="text-white">{stockInfo.high.toFixed(2)}</div>
            </div>
            <div>
              <div className="text-medium-gray text-sm">最低</div>
              <div className="text-white">{stockInfo.low.toFixed(2)}</div>
            </div>
            <div>
              <div className="text-medium-gray text-sm">成交量</div>
              <div className="text-white">{stockInfo.volume.toLocaleString()}</div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-medium-gray text-sm">成交额</div>
            <div className="text-white">{stockInfo.amount.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-medium-gray text-sm">市值</div>
            <div className="text-white">{stockInfo.marketCap.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-medium-gray text-sm">市盈率</div>
            <div className="text-white">{stockInfo.pe.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-medium-gray text-sm">市净率</div>
            <div className="text-white">{stockInfo.pb.toFixed(2)}</div>
          </div>
        </div>
      </Card>

      {/* 股票走势图和K线图 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24}>
          <Card className="bg-dark-gray border-medium-gray/30">
            <Tabs
              defaultActiveKey="1"
              items={[
                {
                  key: '1',
                  label: 'K线图',
                  children: (
                    <div className="mt-4">
                      <KLineChart data={klineData} height={400} />
                    </div>
                  ),
                },
                {
                  key: '2',
                  label: '分时图',
                  children: (
                    <div className="mt-4">
                      <LineChart data={priceHistory} height={400} />
                    </div>
                  ),
                },
                {
                  key: '3',
                  label: '日线图',
                  children: (
                    <div className="mt-4">
                      <LineChart data={priceHistory} height={400} />
                    </div>
                  ),
                },
                {
                  key: '4',
                  label: '周线图',
                  children: (
                    <div className="mt-4">
                      <LineChart data={priceHistory} height={400} />
                    </div>
                  ),
                },
              ]}
            />
          </Card>
        </Col>
      </Row>

      {/* 技术指标和资金流向 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} lg={12}>
          <Card className="bg-dark-gray border-medium-gray/30 h-full">
            <h3 className="text-lg font-medium text-white mb-4">技术指标</h3>
            <Table
              dataSource={technicalIndicators}
              columns={indicatorColumns}
              rowKey="name"
              pagination={false}
              className="bg-dark-gray"
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card className="bg-dark-gray border-medium-gray/30 h-full">
            <h3 className="text-lg font-medium text-white mb-4">资金流向</h3>
            <Tabs
              defaultActiveKey="1"
              items={[
                {
                  key: '1',
                  label: '今日',
                  children: (
                    <div className="mt-4 space-y-4">
                      <div className="flex justify-between">
                        <span className="text-medium-gray">净流入</span>
                        <span className="text-success font-medium">{fundFlow.today.netFlow.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-medium-gray">大单</span>
                        <span className="text-success">{fundFlow.today.largeOrder.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-medium-gray">中单</span>
                        <span className="text-success">{fundFlow.today.mediumOrder.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-medium-gray">小单</span>
                        <span className="text-success">{fundFlow.today.smallOrder.toLocaleString()}</span>
                      </div>
                    </div>
                  ),
                },
                {
                  key: '2',
                  label: '5日',
                  children: (
                    <div className="mt-4 space-y-4">
                      <div className="flex justify-between">
                        <span className="text-medium-gray">净流入</span>
                        <span className="text-success font-medium">{fundFlow.fiveDays.netFlow.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-medium-gray">大单</span>
                        <span className="text-success">{fundFlow.fiveDays.largeOrder.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-medium-gray">中单</span>
                        <span className="text-success">{fundFlow.fiveDays.mediumOrder.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-medium-gray">小单</span>
                        <span className="text-success">{fundFlow.fiveDays.smallOrder.toLocaleString()}</span>
                      </div>
                    </div>
                  ),
                },
                {
                  key: '3',
                  label: '10日',
                  children: (
                    <div className="mt-4 space-y-4">
                      <div className="flex justify-between">
                        <span className="text-medium-gray">净流入</span>
                        <span className="text-success font-medium">{fundFlow.tenDays.netFlow.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-medium-gray">大单</span>
                        <span className="text-success">{fundFlow.tenDays.largeOrder.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-medium-gray">中单</span>
                        <span className="text-success">{fundFlow.tenDays.mediumOrder.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-medium-gray">小单</span>
                        <span className="text-success">{fundFlow.tenDays.smallOrder.toLocaleString()}</span>
                      </div>
                    </div>
                  ),
                },
              ]}
            />
          </Card>
        </Col>
      </Row>

      {/* 基本面分析 */}
      <Card className="bg-dark-gray border-medium-gray/30 mb-6">
        <h3 className="text-lg font-medium text-white mb-4">基本面分析</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="text-white font-medium mb-2">公司概况</h4>
            <p className="text-medium-gray">{stockInfo.name}是一家{stockCode === '600519' || stockCode === '000858' ? '白酒' : '金融'}行业的龙头企业，主要从事{stockCode === '600519' || stockCode === '000858' ? '白酒的生产和销售' : '银行业务'}。公司拥有{stockCode === '600519' ? '茅台酒' : stockCode === '000858' ? '五粮液' : '优质'}品牌，市场份额领先，盈利能力强。</p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-2">财务状况</h4>
            <p className="text-medium-gray">公司财务状况良好，{stockCode === '600519' || stockCode === '000858' ? '毛利率超过90%' : '不良贷款率低于1%'}，净利润持续增长。近三年平均ROE为{stockInfo.roe.toFixed(1)}%，高于行业平均水平。现金流充沛，资产负债率合理。</p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-2">发展前景</h4>
            <p className="text-medium-gray">公司未来发展前景{stockCode === '600519' || stockCode === '000858' ? '广阔，受益于消费升级和高端白酒需求增长' : '稳定，受益于金融改革和数字化转型'}。{stockCode === '600519' || stockCode === '000858' ? '国际化战略推进，海外市场潜力巨大' : '零售业务和财富管理业务增长迅速'}。</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default StockAnalysis;
