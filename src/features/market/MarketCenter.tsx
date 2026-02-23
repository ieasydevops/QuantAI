
import React, { useState } from 'react';

const SECTORS = [
  { name: '石油开采', change: 1.23, up: 21, down: 13, limitUp: 1, limitDown: 0, stocks: [
    { code: '600759', name: '洲际油气', change: 10.09, entryPrice: 4.66, entryChange: 4.48, pnl: 5.61, concepts: ['石油开采', '海南自贸', '一带一路'] },
    { code: '002207', name: '准油股份', change: 6.16, entryPrice: 9.65, entryChange: 2.44, pnl: 3.72, concepts: ['可燃冰', '页岩气', '天然气', '中俄贸易'] },
  ]},
  { name: '可燃冰', change: 3.00, up: 24, down: 20, limitUp: 3, limitDown: 2, stocks: [
    { code: '300157', name: '新鸿动力', change: 12.48, entryPrice: 6.22, entryChange: 14.13, pnl: -1.65, concepts: ['专用机械', '国防军工'] },
    { code: '000039', name: '中集集团', change: 10.03, entryPrice: 11.38, entryChange: 9.74, pnl: 0.29, concepts: ['运输设备', '国防军工'] },
  ]}
];

interface MarketCenterProps {
  onSelectStock?: (stock: any) => void;
  selectedStockCode?: string;
}

const MarketCenter: React.FC<MarketCenterProps> = ({ onSelectStock, selectedStockCode }) => {
  const [activeTab, setActiveTab] = useState('主线模式');

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      backgroundColor: '#0a0a0a',
      border: '1px solid #374151',
      overflow: 'hidden'
    }}>
      {/* Internal Tabs */}
      <div style={{
        backgroundColor: '#111',
        borderBottom: '1px solid #374151',
        display: 'flex',
        flexShrink: 0
      }}>
        {['主线模式', 'ETF模式', '个股模式', '个股汇总'].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '0 16px',
              height: '28px',
              fontSize: '11px',
              border: 'none',
              borderRight: '1px solid #374151',
              backgroundColor: activeTab === tab ? '#1e1e1e' : 'transparent',
              color: activeTab === tab ? '#f3f4f6' : '#6b7280',
              fontWeight: activeTab === tab ? 'bold' : 'normal',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              if (activeTab !== tab) {
                e.currentTarget.style.color = '#d1d5db';
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== tab) {
                e.currentTarget.style.color = '#6b7280';
              }
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{
        flex: 1,
        overflowY: 'auto'
      }}>
        {SECTORS.map((sector) => (
          <div key={sector.name} style={{
            display: 'flex',
            flexDirection: 'column',
            borderBottom: '1px solid #374151'
          }}>
            {/* Sector Summary Row */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              padding: '8px',
              backgroundColor: 'rgba(22, 27, 34, 0.5)',
              position: 'sticky',
              top: 0,
              zIndex: 10
            }}>
              <div style={{ width: '96px' }}>
                <span style={{
                  fontSize: '14px',
                  fontWeight: 'bold',
                  color: '#f3f4f6',
                  cursor: 'pointer'
                }} onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#f87171';
                }} onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#f3f4f6';
                }}>
                  {sector.name}
                </span>
                <span style={{
                  marginLeft: '8px',
                  color: '#f87171',
                  fontWeight: 'bold',
                  fontSize: '12px'
                }}>
                  +{sector.change}%
                </span>
              </div>
              <div style={{
                flex: 1,
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '16px',
                fontSize: '10px',
                color: '#6b7280'
              }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span>今涨</span>
                  <span style={{ color: '#f87171', fontFamily: 'monospace' }}>{sector.up}</span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span>今跌</span>
                  <span style={{ color: '#4ade80', fontFamily: 'monospace' }}>{sector.down}</span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span>今涨停</span>
                  <span style={{ color: '#f87171', fontFamily: 'monospace' }}>{sector.limitUp}</span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span>今跌停</span>
                  <span style={{ color: '#4ade80', fontFamily: 'monospace' }}>{sector.limitDown}</span>
                </div>
              </div>
            </div>

            {/* Stock List Table */}
            <table style={{
              width: '100%',
              fontSize: '11px',
              textAlign: 'left',
              borderCollapse: 'collapse'
            }}>
              <thead style={{
                backgroundColor: '#0f172a',
                color: '#6b7280',
                fontFamily: 'monospace',
                position: 'sticky',
                top: '40px',
                zIndex: 10
              }}>
                <tr style={{ borderBottom: '1px solid #374151' }}>
                  <th style={{ padding: '6px', paddingLeft: '16px', fontWeight: 'normal' }}>序</th>
                  <th style={{ padding: '6px', fontWeight: 'normal' }}>代码</th>
                  <th style={{ padding: '6px', fontWeight: 'normal' }}>名称</th>
                  <th style={{ padding: '6px', textAlign: 'right', fontWeight: 'normal' }}>涨幅</th>
                  <th style={{ padding: '6px', textAlign: 'right', fontWeight: 'normal' }}>入选价格</th>
                  <th style={{ padding: '6px', textAlign: 'right', fontWeight: 'normal' }}>入选涨幅</th>
                  <th style={{ padding: '6px', textAlign: 'right', fontWeight: 'normal' }}>今日盈亏</th>
                  <th style={{ padding: '6px', paddingRight: '16px', textAlign: 'right', fontWeight: 'normal' }}>所属板块</th>
                </tr>
              </thead>
              <tbody>
                {sector.stocks.map((stock, idx) => (
                  <tr 
                    key={stock.code} 
                    onClick={() => onSelectStock?.(stock)}
                    style={{
                      backgroundColor: selectedStockCode === stock.code ? 'rgba(37, 99, 235, 0.1)' : 'transparent',
                      borderBottom: '1px solid rgba(55, 65, 81, 0.3)',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#1a1a1a';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = selectedStockCode === stock.code ? 'rgba(37, 99, 235, 0.1)' : 'transparent';
                    }}
                  >
                    <td style={{ padding: '6px', paddingLeft: '16px', color: '#6b7280' }}>{idx + 1}</td>
                    <td style={{ padding: '6px', color: '#eab308', fontFamily: 'monospace' }}>{stock.code}</td>
                    <td style={{ padding: '6px', fontWeight: 'bold', color: '#f3f4f6' }}>
                      {stock.name} 
                      <span style={{
                        marginLeft: '4px',
                        padding: '0 4px',
                        backgroundColor: 'rgba(127, 29, 29, 0.3)',
                        color: '#f87171',
                        border: '1px solid rgba(127, 29, 29, 0.5)',
                        borderRadius: '2px',
                        fontSize: '9px'
                      }}>
                        首板模式
                      </span>
                    </td>
                    <td style={{
                      padding: '6px',
                      textAlign: 'right',
                      fontFamily: 'monospace',
                      fontWeight: 'bold',
                      color: stock.change >= 0 ? '#f87171' : '#4ade80'
                    }}>
                      {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                    </td>
                    <td style={{
                      padding: '6px',
                      textAlign: 'right',
                      fontFamily: 'monospace',
                      color: '#d1d5db'
                    }}>
                      {stock.entryPrice.toFixed(2)}
                    </td>
                    <td style={{
                      padding: '6px',
                      textAlign: 'right',
                      fontFamily: 'monospace',
                      color: stock.entryChange >= 0 ? '#f87171' : '#4ade80'
                    }}>
                      {stock.entryChange >= 0 ? '+' : ''}{stock.entryChange.toFixed(2)}%
                    </td>
                    <td style={{
                      padding: '6px',
                      textAlign: 'right',
                      fontFamily: 'monospace',
                      fontWeight: 'bold',
                      color: stock.pnl >= 0 ? '#f87171' : '#4ade80'
                    }}>
                      {stock.pnl >= 0 ? '+' : ''}{stock.pnl.toFixed(2)}%
                    </td>
                    <td style={{
                      padding: '6px',
                      paddingRight: '16px',
                      textAlign: 'right',
                      color: '#6b7280',
                      maxWidth: '80px',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden'
                    }}>
                      {sector.name}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketCenter;
