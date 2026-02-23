#!/usr/bin/env node

/**
 * Knowledge Graph Builder for QuantAI Project
 * This script builds a knowledge graph of the QuantAI project using the MCP Memory Server
 */

import fs from 'fs';
import path from 'path';

class KnowledgeGraphBuilder {
  constructor() {
    this.entities = [];
    this.relations = [];
    this.observations = [];
  }

  /**
   * Create entities for the knowledge graph
   */
  createEntities() {
    // Project entity
    this.entities.push({
      name: 'QuantAI',
      entityType: 'project',
      observations: [
        '智能量化交易终端',
        '包含前端和后端服务',
        '使用 Docker Compose 部署',
        '支持 AI 分析和交易信号'
      ]
    });

    // Frontend entities
    this.entities.push({
      name: 'React',
      entityType: 'technology',
      observations: [
        '前端框架',
        '版本: ^19.2.4',
        '用于构建用户界面'
      ]
    });

    this.entities.push({
      name: 'TypeScript',
      entityType: 'programming_language',
      observations: [
        '静态类型编程语言',
        '版本: ~5.8.2',
        'JavaScript 的超集'
      ]
    });

    // Frontend components
    const frontendComponents = [
      'AINews',
      'AnalysisColumn',
      'BacktestDashboard',
      'BottomTicker',
      'MainLinePanel',
      'MarketCenter',
      'PatternAlert',
      'StockPicker',
      'TimingColumn',
      'TimingPanel'
    ];

    frontendComponents.forEach(component => {
      this.entities.push({
        name: component,
        entityType: 'frontend_component',
        observations: [
          `前端组件`,
          `位于 components/${component}.tsx`,
          `React 组件`
        ]
      });
    });

    // Charts components
    const chartComponents = ['GaugeChart', 'HeatMap', 'KLineChart', 'SignalChart'];
    chartComponents.forEach(chart => {
      this.entities.push({
        name: chart,
        entityType: 'chart_component',
        observations: [
          `图表组件`,
          `位于 src/components/Charts/${chart}/`,
          `用于数据可视化`
        ]
      });
    });

    // Market components
    const marketComponents = ['IndexPanel', 'MarketStatus', 'SectorFlow'];
    marketComponents.forEach(market => {
      this.entities.push({
        name: market,
        entityType: 'market_component',
        observations: [
          `市场组件`,
          `位于 src/components/Market/${market}/`,
          `显示市场数据`
        ]
      });
    });

    // Signal components
    const signalComponents = ['EmotionSignal', 'MainLineSignal', 'TimingSignal'];
    signalComponents.forEach(signal => {
      this.entities.push({
        name: signal,
        entityType: 'signal_component',
        observations: [
          `信号组件`,
          `位于 src/components/Signal/${signal}/`,
          `显示交易信号`
        ]
      });
    });

    // Backend entities
    this.entities.push({
      name: 'Go',
      entityType: 'programming_language',
      observations: [
        '后端编程语言',
        '用于构建 API 网关和服务',
        '编译型语言'
      ]
    });

    this.entities.push({
      name: 'APIGateway',
      entityType: 'backend_service',
      observations: [
        'API 网关服务',
        '位于 quantai-backend/cmd/api-gateway/',
        '处理 HTTP 请求'
      ]
    });

    this.entities.push({
      name: 'BacktestEngine',
      entityType: 'backend_service',
      observations: [
        '回测引擎服务',
        '位于 quantai-backend/internal/service/backtest/',
        '用于策略回测'
      ]
    });

    this.entities.push({
      name: 'SignalEngine',
      entityType: 'backend_service',
      observations: [
        '信号引擎服务',
        '位于 quantai-backend/internal/service/impl/',
        '生成交易信号'
      ]
    });

    this.entities.push({
      name: 'ModelManager',
      entityType: 'backend_service',
      observations: [
        '模型管理服务',
        '位于 quantai-backend/internal/service/impl/',
        '管理 AI 模型'
      ]
    });

    // Infrastructure entities
    this.entities.push({
      name: 'Docker',
      entityType: 'infrastructure',
      observations: [
        '容器化平台',
        '用于部署项目',
        '使用 docker-compose 管理'
      ]
    });

    this.entities.push({
      name: 'PostgreSQL',
      entityType: 'database',
      observations: [
        '关系型数据库',
        '版本: 15-alpine',
        '用于存储项目数据'
      ]
    });

    this.entities.push({
      name: 'Redis',
      entityType: 'cache',
      observations: [
        '内存缓存',
        '版本: 7-alpine',
        '用于缓存数据'
      ]
    });

    this.entities.push({
      name: 'Kafka',
      entityType: 'message_queue',
      observations: [
        '消息队列',
        '版本: 3.5',
        '用于服务间通信'
      ]
    });

    this.entities.push({
      name: 'Prometheus',
      entityType: 'monitoring',
      observations: [
        '监控系统',
        '版本: v2.43.0',
        '用于监控服务状态'
      ]
    });

    this.entities.push({
      name: 'Grafana',
      entityType: 'visualization',
      observations: [
        '数据可视化工具',
        '版本: 9.5.2',
        '用于展示监控数据'
      ]
    });

    // Dependencies
    this.entities.push({
      name: 'AntDesign',
      entityType: 'ui_library',
      observations: [
        'UI 组件库',
        '版本: ^5.18.0',
        '用于前端界面'
      ]
    });

    this.entities.push({
      name: 'ECharts',
      entityType: 'chart_library',
      observations: [
        '图表库',
        '版本: ^5.5.0',
        '用于数据可视化'
      ]
    });

    this.entities.push({
      name: 'Recharts',
      entityType: 'chart_library',
      observations: [
        'React 图表库',
        '版本: ^3.7.0',
        '用于数据可视化'
      ]
    });

    this.entities.push({
      name: 'GoogleGenAI',
      entityType: 'ai_service',
      observations: [
        'Google Gemini AI 服务',
        '版本: ^1.39.0',
        '用于 AI 分析'
      ]
    });

    console.log(`Created ${this.entities.length} entities`);
  }

  /**
   * Create relations between entities
   */
  createRelations() {
    // Project contains components
    const frontendComponents = [
      'AINews', 'AnalysisColumn', 'BacktestDashboard', 'BottomTicker',
      'MainLinePanel', 'MarketCenter', 'PatternAlert', 'StockPicker',
      'TimingColumn', 'TimingPanel'
    ];

    frontendComponents.forEach(component => {
      this.relations.push({
        from: 'QuantAI',
        to: component,
        relationType: 'contains'
      });
    });

    // Project contains backend services
    const backendServices = ['APIGateway', 'BacktestEngine', 'SignalEngine', 'ModelManager'];
    backendServices.forEach(service => {
      this.relations.push({
        from: 'QuantAI',
        to: service,
        relationType: 'contains'
      });
    });

    // Project contains infrastructure
    const infrastructure = ['Docker', 'PostgreSQL', 'Redis', 'Kafka', 'Prometheus', 'Grafana'];
    infrastructure.forEach(item => {
      this.relations.push({
        from: 'QuantAI',
        to: item,
        relationType: 'uses'
      });
    });

    // Project uses technologies
    const technologies = ['React', 'TypeScript', 'Go', 'AntDesign', 'ECharts', 'Recharts', 'GoogleGenAI'];
    technologies.forEach(tech => {
      this.relations.push({
        from: 'QuantAI',
        to: tech,
        relationType: 'uses'
      });
    });

    // Frontend components use technologies
    frontendComponents.forEach(component => {
      this.relations.push({
        from: component,
        to: 'React',
        relationType: 'uses'
      });
      this.relations.push({
        from: component,
        to: 'TypeScript',
        relationType: 'uses'
      });
    });

    // Backend services use Go
    backendServices.forEach(service => {
      this.relations.push({
        from: service,
        to: 'Go',
        relationType: 'uses'
      });
    });

    // SignalEngine depends on ModelManager
    this.relations.push({
      from: 'SignalEngine',
      to: 'ModelManager',
      relationType: 'depends_on'
    });

    // Backend depends on database and cache
    this.relations.push({
      from: 'APIGateway',
      to: 'PostgreSQL',
      relationType: 'depends_on'
    });

    this.relations.push({
      from: 'APIGateway',
      to: 'Redis',
      relationType: 'depends_on'
    });

    this.relations.push({
      from: 'APIGateway',
      to: 'Kafka',
      relationType: 'depends_on'
    });

    // Frontend interacts with backend
    this.relations.push({
      from: 'React',
      to: 'APIGateway',
      relationType: 'interacts_with'
    });

    console.log(`Created ${this.relations.length} relations`);
  }

  /**
   * Add observations to entities
   */
  addObservations() {
    // Add more detailed observations
    this.observations.push({
      entityName: 'QuantAI',
      contents: [
        '项目结构清晰，分为前端和后端',
        '使用 Docker Compose 进行容器化部署',
        '支持多视图切换：首页、AI资讯、模拟业绩、择时系统等',
        '集成了多种图表和数据可视化组件'
      ]
    });

    this.observations.push({
      entityName: 'MarketCenter',
      contents: [
        '市场中心组件',
        '显示股票列表',
        '支持股票选择功能',
        '提供市场数据展示'
      ]
    });

    this.observations.push({
      entityName: 'TimingColumn',
      contents: [
        '择时系统组件',
        '显示交易信号',
        '提供择时分析功能'
      ]
    });

    this.observations.push({
      entityName: 'AINews',
      contents: [
        'AI 资讯组件',
        '显示相关新闻',
        '集成了 Google Gemini AI 服务'
      ]
    });

    this.observations.push({
      entityName: 'BacktestDashboard',
      contents: [
        '模拟业绩组件',
        '显示回测结果',
        '提供策略评估功能'
      ]
    });

    this.observations.push({
      entityName: 'SignalEngine',
      contents: [
        '基于市场数据生成交易信号',
        '可能集成了 AI 分析能力',
        '为前端提供交易建议'
      ]
    });

    console.log(`Created ${this.observations.length} observation sets`);
  }

  /**
   * Build the knowledge graph
   */
  async buildGraph() {
    console.log('Building knowledge graph for QuantAI project...');
    
    // Create entities
    this.createEntities();
    
    // Create relations
    this.createRelations();
    
    // Add observations
    this.addObservations();

    // Save to file for reference
    const graphData = {
      entities: this.entities,
      relations: this.relations,
      observations: this.observations
    };

    fs.writeFileSync('knowledge-graph-data.json', JSON.stringify(graphData, null, 2));
    console.log('Knowledge graph data saved to knowledge-graph-data.json');

    // Now we would normally send this data to the Memory Server
    // For demonstration purposes, we'll just log what we would send
    console.log('\nWould send the following data to Memory Server:');
    console.log(`- Entities: ${this.entities.length}`);
    console.log(`- Relations: ${this.relations.length}`);
    console.log(`- Observations: ${this.observations.length}`);

    console.log('\nKnowledge graph build completed!');
  }

  /**
   * Generate a summary of the knowledge graph
   */
  generateSummary() {
    console.log('\n=== Knowledge Graph Summary ===');
    console.log(`Total entities: ${this.entities.length}`);
    console.log(`Total relations: ${this.relations.length}`);
    console.log(`Total observation sets: ${this.observations.length}`);

    // Count entity types
    const entityTypes = {};
    this.entities.forEach(entity => {
      entityTypes[entity.entityType] = (entityTypes[entity.entityType] || 0) + 1;
    });

    console.log('\nEntity Types:');
    Object.entries(entityTypes).forEach(([type, count]) => {
      console.log(`- ${type}: ${count}`);
    });

    // Count relation types
    const relationTypes = {};
    this.relations.forEach(relation => {
      relationTypes[relation.relationType] = (relationTypes[relation.relationType] || 0) + 1;
    });

    console.log('\nRelation Types:');
    Object.entries(relationTypes).forEach(([type, count]) => {
      console.log(`- ${type}: ${count}`);
    });

    console.log('\n=== End Summary ===');
  }
}

// Main execution
if (import.meta.url === `file://${process.argv[1]}`) {
  const builder = new KnowledgeGraphBuilder();
  builder.buildGraph().then(() => {
    builder.generateSummary();
  }).catch(error => {
    console.error('Error building knowledge graph:', error);
  });
}

export default KnowledgeGraphBuilder;