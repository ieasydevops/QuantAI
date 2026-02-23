import React from 'react';
import { Card, Row, Col, Tag, Alert } from 'antd';

interface MainLineSignalProps {
  data?: {
    trend1: string[];
    trend2: string[];
    theme: string[];
  };
}

const MainLineSignal: React.FC<MainLineSignalProps> = ({ data }) => {
  const defaultData = {
    trend1: ['人工智能', '新能源'],
    trend2: ['消费电子', '医药'],
    theme: ['元宇宙', '机器人'],
  };

  const mainLineData = data || defaultData;

  // 查找重合的板块
  const findOverlaps = () => {
    const trendSet = new Set([...mainLineData.trend1, ...mainLineData.trend2]);
    return mainLineData.theme.filter(item => trendSet.has(item));
  };

  const overlaps = findOverlaps();

  return (
    <Card title="主线系统" className="main-line-signal">
      <Row gutter={16}>
        <Col span={8}>
          <Card className="sector-card trend1">
            <h4>趋势主线一</h4>
            <p className="sector-desc">与指数共振的主线</p>
            <div className="sector-list">
              {mainLineData.trend1.map((item, index) => (
                <Tag key={index} color="blue">
                  {item}
                </Tag>
              ))}
            </div>
          </Card>
        </Col>
        <Col span={8}>
          <Card className="sector-card trend2">
            <h4>趋势主线二</h4>
            <p className="sector-desc">另一逻辑主线</p>
            <div className="sector-list">
              {mainLineData.trend2.map((item, index) => (
                <Tag key={index} color="green">
                  {item}
                </Tag>
              ))}
            </div>
          </Card>
        </Col>
        <Col span={8}>
          <Card className="sector-card theme">
            <h4>主流题材</h4>
            <p className="sector-desc">投机抱团，题材炒作</p>
            <div className="sector-list">
              {mainLineData.theme.map((item, index) => (
                <Tag key={index} color="orange">
                  {item}
                </Tag>
              ))}
            </div>
          </Card>
        </Col>
      </Row>
      
      {overlaps.length > 0 && (
        <Alert
          className="sector-alert mt-4"
          message="重合提示"
          description={
            <>
              当'趋势主线'与'主流题材'出现重合时，表明该板块为大题材，具备持续性强的特点。
              <div className="overlap-sectors mt-2">
                重合板块：
                {overlaps.map((item, index) => (
                  <Tag key={index} color="red" className="ml-2">
                    {item}
                  </Tag>
                ))}
              </div>
            </>
          }
          type="success"
          showIcon
        />
      )}
    </Card>
  );
};

export default MainLineSignal;