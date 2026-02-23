
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeNewsImpact = async (news: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `分析以下资讯对股市的影响，并给出关联题材和可能的标的：\n\n${news}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          impact: { type: Type.STRING, description: '利好/利空/中性' },
          reason: { type: Type.STRING },
          sectors: { type: Type.ARRAY, items: { type: Type.STRING } },
          stocks: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ['impact', 'reason', 'sectors', 'stocks']
      }
    }
  });
  return JSON.parse(response.text || '{}');
};

export const generateInvestmentReport = async (newsItems: any[]) => {
  const newsContext = newsItems.map(item => `[${item.time}] ${item.title}: ${item.content}`).join('\n\n');
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `请根据以下今日资讯，撰写一份专业的“QuantAI 每日投资内参”。要求包含：核心市场解读、重点挖掘题材（逻辑分析）、潜力标的筛选、以及风险规避建议。
    
    资讯内容：
    ${newsContext}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          reportTitle: { type: Type.STRING },
          marketSummary: { type: Type.STRING },
          keyThemes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                logic: { type: Type.STRING },
                rating: { type: Type.STRING, description: '5星评级' }
              },
              required: ['name', 'logic', 'rating']
            }
          },
          potentialStocks: { type: Type.ARRAY, items: { type: Type.STRING } },
          riskWarning: { type: Type.STRING }
        },
        required: ['reportTitle', 'marketSummary', 'keyThemes', 'potentialStocks', 'riskWarning']
      }
    }
  });
  return JSON.parse(response.text || '{}');
};

export const evolveStrategy = async (marketData: any) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `作为一名顶级量化交易员，请根据当前的指数表现、成交量、赚钱效应及主线情况，优化择时系统模型参数。
    当前数据：${JSON.stringify(marketData)}
    请给出择时建议及核心逻辑。`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          suggestion: { type: Type.STRING },
          positionLevel: { type: Type.NUMBER, description: '0-100' },
          logic: { type: Type.STRING },
          keyIndicators: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ['suggestion', 'positionLevel', 'logic']
      }
    }
  });
  return JSON.parse(response.text || '{}');
};
