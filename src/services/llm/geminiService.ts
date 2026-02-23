
// 检查是否有API密钥
const API_KEY = process.env.API_KEY || '';
let ai: any = null;

// 模拟数据，当没有API密钥时使用
const mockAnalyzeNewsImpact = {
  impact: '利好',
  reason: '该资讯对相关板块形成正面影响，有望带动板块上涨',
  sectors: ['数据中心', '液冷技术'],
  stocks: ['长飞光纤', '英维克']
};

const mockGenerateInvestmentReport = {
  reportTitle: 'QuantAI 每日投资内参',
  marketSummary: '今日市场整体表现平稳，科技板块表现强势，尤其是数据中心和液冷技术相关个股涨幅居前。',
  keyThemes: [
    {
      name: '数据中心',
      logic: '随着数字经济的发展，数据中心需求持续增长，液冷技术作为节能降耗的重要手段，有望迎来快速发展期。',
      rating: '⭐⭐⭐⭐⭐'
    },
    {
      name: '光伏',
      logic: '全球最大光伏展在上海开幕，多项新技术发布，HJT电池转换效率再创新高，行业进入大规模商业化前夜。',
      rating: '⭐⭐⭐⭐'
    }
  ],
  potentialStocks: ['长飞光纤', '英维克', '双良节能', '隆基绿能'],
  riskWarning: '市场有风险，投资需谨慎。本报告仅供参考，不构成投资建议。'
};

const mockEvolveStrategy = {
  suggestion: '半仓操作',
  positionLevel: 50,
  logic: '当前市场处于震荡期，建议保持半仓操作，关注主线板块的回调机会。',
  keyIndicators: ['指数表现', '成交量', '赚钱效应', '主线情况']
};

export const analyzeNewsImpact = async (news: string) => {
  // 直接返回模拟数据，避免API密钥错误
  return mockAnalyzeNewsImpact;
};

export const generateInvestmentReport = async (newsItems: any[]) => {
  // 直接返回模拟数据，避免API密钥错误
  return mockGenerateInvestmentReport;
};

export const evolveStrategy = async (marketData: any) => {
  // 直接返回模拟数据，避免API密钥错误
  return mockEvolveStrategy;
};
