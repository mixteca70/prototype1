/**
 * AI Strategy Lab Mock 데이터
 * 사용자 프롬프트에 따라 다양한 응답 시뮬레이션
 * 추후 RAG + DART API 연동 시 교체
 */

import type { StockCandidate } from "@/types/strategy-lab";

const MOCK_CANDIDATES: StockCandidate[] = [
  {
    stockCode: "005930",
    stockName: "삼성전자",
    market: "KOSPI",
    aiScore: 85,
    dataScore: 92,
    totalScore: 88.5,
    price: 72500,
    changeRate: 1.2,
    debtRatio: 28.5,
    retentionRatio: 620,
    hasMezzanine2Y: false,
    summary: "현금흐름 우수, 반도체 회복 기대",
  },
  {
    stockCode: "000660",
    stockName: "SK하이닉스",
    market: "KOSPI",
    aiScore: 82,
    dataScore: 88,
    totalScore: 85,
    price: 245000,
    changeRate: -0.8,
    debtRatio: 45.2,
    retentionRatio: 580,
    hasMezzanine2Y: false,
    summary: "HBM 수요 급증, 메모리 업황 개선",
  },
  {
    stockCode: "051910",
    stockName: "LG화학",
    market: "KOSPI",
    aiScore: 78,
    dataScore: 85,
    totalScore: 81.5,
    price: 385000,
    changeRate: 2.1,
    debtRatio: 62.3,
    retentionRatio: 520,
    hasMezzanine2Y: true,
    summary: "2차전지 양극재 성장, 승계 완료",
  },
  {
    stockCode: "006400",
    stockName: "삼성SDI",
    market: "KOSPI",
    aiScore: 80,
    dataScore: 86,
    totalScore: 83,
    price: 412000,
    changeRate: 0.5,
    debtRatio: 38.1,
    retentionRatio: 610,
    hasMezzanine2Y: false,
    summary: "배터리·에너지저장 사업 확대",
  },
  {
    stockCode: "003670",
    stockName: "포스코퓨처엠",
    market: "KOSPI",
    aiScore: 76,
    dataScore: 82,
    totalScore: 79,
    price: 285000,
    changeRate: -1.2,
    debtRatio: 55.8,
    retentionRatio: 480,
    hasMezzanine2Y: false,
    summary: "2차전지 소재, 현금흐름 개선",
  },
  {
    stockCode: "373220",
    stockName: "LG에너지솔루션",
    market: "KOSPI",
    aiScore: 84,
    dataScore: 90,
    totalScore: 87,
    price: 385000,
    changeRate: 1.8,
    debtRatio: 42.1,
    retentionRatio: 550,
    hasMezzanine2Y: false,
    summary: "글로벌 배터리 1위, 북미 공장 확대",
  },
  {
    stockCode: "207940",
    stockName: "삼성바이오로직스",
    market: "KOSPI",
    aiScore: 88,
    dataScore: 91,
    totalScore: 89.5,
    price: 825000,
    changeRate: 0.3,
    debtRatio: 18.2,
    retentionRatio: 720,
    hasMezzanine2Y: false,
    summary: "바이오의약품 CMO, 현금 다량 보유",
  },
  {
    stockCode: "068270",
    stockName: "셀트리온",
    market: "KOSPI",
    aiScore: 72,
    dataScore: 78,
    totalScore: 75,
    price: 185000,
    changeRate: -0.5,
    debtRatio: 88.5,
    retentionRatio: 420,
    hasMezzanine2Y: true,
    summary: "바이오시밀러 포트폴리오 확대",
  },
  {
    stockCode: "035420",
    stockName: "NAVER",
    market: "KOSPI",
    aiScore: 79,
    dataScore: 84,
    totalScore: 81.5,
    price: 215000,
    changeRate: 1.5,
    debtRatio: 35.2,
    retentionRatio: 590,
    hasMezzanine2Y: false,
    summary: "플랫폼 성장, AI·커머스 투자",
  },
  {
    stockCode: "035720",
    stockName: "카카오",
    market: "KOSPI",
    aiScore: 68,
    dataScore: 74,
    totalScore: 71,
    price: 48500,
    changeRate: -2.1,
    debtRatio: 95.2,
    retentionRatio: 380,
    hasMezzanine2Y: true,
    summary: "광고·커머스 회복 대기",
  },
];

/**
 * 프롬프트 키워드에 따른 Mock 응답 필터링/정렬
 * 실제 RAG 연동 시 이 함수는 API 호출로 대체
 */
export function getMockCandidates(prompt: string): StockCandidate[] {
  const lower = prompt.toLowerCase().trim();

  // 빈 프롬프트: 전체 상위 10개
  if (!lower) {
    return [...MOCK_CANDIDATES]
      .sort((a, b) => b.totalScore - a.totalScore)
      .slice(0, 10);
  }

  // 키워드 기반 필터링 (Mock 시뮬레이션)
  let filtered = [...MOCK_CANDIDATES];

  if (
    lower.includes("현금") ||
    lower.includes("cash") ||
    lower.includes("유동")
  ) {
    filtered = filtered
      .filter((c) => (c.retentionRatio ?? 0) >= 500)
      .sort((a, b) => (b.retentionRatio ?? 0) - (a.retentionRatio ?? 0));
  }
  if (
    lower.includes("승계") ||
    lower.includes("지배") ||
    lower.includes("경영")
  ) {
    filtered = filtered
      .filter((c) => !c.hasMezzanine2Y)
      .sort((a, b) => b.aiScore - a.aiScore);
  }
  if (
    lower.includes("반도체") ||
    lower.includes("메모리") ||
    lower.includes("hbm")
  ) {
    filtered = filtered.filter(
      (c) =>
        c.stockName.includes("삼성전자") ||
        c.stockName.includes("SK하이닉스")
    );
  }
  if (
    lower.includes("배터리") ||
    lower.includes("2차전지") ||
    lower.includes("에너지")
  ) {
    filtered = filtered.filter(
      (c) =>
        c.stockName.includes("LG") ||
        c.stockName.includes("삼성SDI") ||
        c.stockName.includes("포스코")
    );
  }
  if (lower.includes("바이오") || lower.includes("제약")) {
    filtered = filtered.filter(
      (c) =>
        c.stockName.includes("바이오") ||
        c.stockName.includes("셀트리온")
    );
  }

  return filtered
    .sort((a, b) => b.totalScore - a.totalScore)
    .slice(0, 10);
}
