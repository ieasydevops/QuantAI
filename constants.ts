
import { StockSelection, MarketTheme, NewsItem } from './types';

export const MOCK_STOCKS: StockSelection[] = [
  { code: '601869', name: '长飞光纤', mode: '趋势主线二', sector: 'CPO概念', price: 153.00, change: 6.62, entryPrice: 153.00, entryChange: 2.60 },
  { code: '600481', name: '双良节能', mode: '首板模式', sector: 'HJT电池', price: 9.53, change: 3.26, entryPrice: 9.53, entryChange: 7.20 },
  { code: '002792', name: '通宇通讯', mode: '首板模式', sector: '通信设备', price: 48.60, change: 2.48, entryPrice: 48.60, entryChange: 3.74 },
  { code: '603052', name: '可川科技', mode: '趋势主线二', sector: 'CPO概念', price: 65.38, change: 0.29, entryPrice: 65.38, entryChange: -5.34 },
  { code: '000995', name: '皇台酒业', mode: '趋势主线一', sector: '白酒概念', price: 19.27, change: 9.99, entryPrice: 19.27, entryChange: 9.99 },
];

export const MOCK_THEMES: MarketTheme[] = [
  { name: 'CPO概念', heat: 95, change: 3.45, stocks: ['长飞光纤', '可川科技'] },
  { name: 'HJT电池', heat: 82, change: 1.22, stocks: ['双良节能'] },
  { name: '白酒概念', heat: 75, change: 5.12, stocks: ['皇台酒业'] },
  { name: '通信设备', heat: 68, change: -0.5, stocks: ['通宇通讯'] },
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    time: '14:30',
    title: '工信部印发《中小型数据中心节能降碳指导意见》',
    content: '意见指出到2025年底，中小型数据中心PUE值需降低至1.3以下，液冷技术普及率将提升。',
    impact: 'positive',
    relatedSectors: ['数据中心', '液冷技术'],
    relatedStocks: ['长飞光纤', '英维克']
  },
  {
    id: '2',
    time: '13:15',
    title: '全球最大光伏展在上海开幕，多项新技术发布',
    content: 'HJT电池转换效率再创新高，行业进入大规模商业化前夜，相关设备厂商订单饱和。',
    impact: 'positive',
    relatedSectors: ['HJT电池', '光伏'],
    relatedStocks: ['双良节能', '隆基绿能']
  },
  {
    id: '3',
    time: '11:05',
    title: '商业航天发射频率近期显著提升',
    content: '多枚民营火箭成功入轨，低轨卫星互联网星座建设加速进入组网期。',
    impact: 'positive',
    relatedSectors: ['商业航天', '卫星互联网'],
    relatedStocks: ['航天电子', '上海瀚讯']
  },
  {
    id: '4',
    time: '09:45',
    title: '国际原油价格出现剧烈波动',
    content: '受地缘因素影响，布伦特原油突破阶段性高点，石油石化板块整体走强。',
    impact: 'positive',
    relatedSectors: ['石油开采', '可燃冰'],
    relatedStocks: ['洲际油气', '准油股份']
  }
];
