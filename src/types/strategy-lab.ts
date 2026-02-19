/**
 * AI Strategy Lab 관련 타입
 * Mock 데이터 및 DART/RAG 연동 시 공통 사용
 */

export interface StockCandidate {
  stockCode: string;
  stockName: string;
  market: "KOSPI" | "KOSDAQ";
  aiScore: number; // 0~100 정성 점수
  dataScore: number; // 0~100 정량 점수
  totalScore: number;
  price: number;
  changeRate: number;
  debtRatio?: number; // 부채비율 %
  retentionRatio?: number; // 유보율 %
  hasMezzanine2Y?: boolean; // 최근 2년 CB/BW 발행 여부
  summary?: string; // AI 요약
}

export interface StrategyLabFilters {
  debtRatioMax: number; // 부채비율 상한 (기본 100)
  retentionRatioMin: number; // 유보율 하한 (기본 500)
  excludeMezzanine2Y: boolean; // 메자닌 2년 필터 (true면 CB/BW 없는 기업 우선)
}

export interface StrategyLabQuery {
  prompt: string;
  filters: StrategyLabFilters;
}
