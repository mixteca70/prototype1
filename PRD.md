커서(Cursor) AI가 프로젝트의 전체 맥락을 완벽하게 파악하여 코드 생성 시 실수를 최소화할 수 있도록, **[Alpha-Navigator: 가치 투자 보조 시스템]**의 통합 개발 명세서를 마크다운 형식으로 작성해 드립니다.

이 문서를 `docs/PRD.md` 또는 `instructions.md`라는 이름으로 프로젝트 루트에 저장하고, 커서에게 **"이 문서의 지침을 엄격히 준수하여 개발해줘"**라고 명령하세요.

---

# 📑 Project Spec: Alpha-Navigator (V1.0)

## 1. 프로젝트 개요 (Overview)

본 프로젝트는 중장기 가치 투자자를 위한 **데이터 기반 의사결정 보조 도구**입니다. 실시간 시장 데이터(API)와 비정형 공시 데이터(RAG)를 결합하여, 8가지 투자 원칙에 따른 종목 선정 및 매매 타이밍을 제시합니다.

## 2. 기능 명세서 (Functional Specifications)

### [F1] AI Strategy Lab (종목 발굴)

* **자연어 쿼리 처리:** 사용자의 정성적 요구(예: "현금이 많고 승계가 끝난 기업")를 RAG 엔진을 통해 분석.
* **하드 필터링:** * 재무 건전성: 부채비율 100% 이하, 유보율 500% 이상 (Toggle 선택 가능).
* 메자닌 필터: 최근 2년 내 CB/BW 발행 이력이 없는 기업 우선순위.


* **후보군 생성:** 정성(AI) + 정량(Data) 점수를 합산하여 상위 10개 종목 카드 출력.

### [F2] Market & Theme Radar (시황)

* **실시간 수급 분석:** 외인/기관 순매수 상위 섹터 실시간 업데이트.
* **테마 맵:** 거래대금 급증 테마를 버블 차트로 시각화.
* **시장 강도:** 고객예탁금 및 코스피/코스닥 상대 강도 지수 표시.

### [F3] Deep-Dive Scorecard (분석)

* **지배구조 가시화:** 최대주주 지분율 및 최근 지분 변동 추이 그래프.
* **메자닌 추적기:** 미상환 사채의 전환가액, 리픽싱 조건, 오버행 리스크 분석표.
* **종합 판단:** 8가지 원칙을 수치화한 레이더 차트(Radar Chart) 생성.

### [F4] Execution Lab (타점)

* **기술적 지표:** 20/60/120일 이평선, 일목균형표(구름대), RSI, 스토캐스틱.
* **거래량 패턴:** 세력 매집봉(평균 거래량 300% 돌파) 및 눌림목 포착 기능.

---

## 3. 기능 맵 (Feature Map)

```mermaid
graph TD
    A[Root: Alpha-Navigator] --> B[AI Strategy Lab]
    A --> C[Market Radar]
    A --> D[Value Deep-Dive]
    A --> E[Execution Lab]

    B --> B1[RAG Prompt Engine]
    B --> B2[Financial Hard Filter]
    
    C --> C1[Theme Heatmap]
    C --> C2[Real-time Capital Flow]
    
    D --> D1[Mezzanine Tracker]
    D --> D2[Governance Chart]
    D --> D3[Total Value Score]
    
    E --> E1[Lightweight Chart]
    E --> E2[Technical Indicator Signals]

```

---

## 4. 디자인 가이드 (Design System)

### **Visual Styles**

* **Adaptive UI:** Mobile-First 기반의 웹앱 형태. 모든 버튼과 입력창은 엄지손가락으로 조작 가능한 크기(최소 44x44px) 확보.
* **Theme:** 다크/라이트 모드 지원 (기본 다크 모드: `#0F172A`).
* **Key Colors:**
* Point Blue: `#3B82F6` (신뢰감)
* Bullish Red: `#F43F5E` (상승)
* Bearish Blue: `#2563EB` (하락)



### **Layout Rules**

* **Bottom Navigation:** 하단 탭 바 고정 (발굴 | 시황 | 분석 | 차트).
* **Card UI:** 모든 종목 정보는 둥근 모서리(`rounded-xl`)를 가진 카드 형태 내에 배치.

---

## 5. 기술적 요구사항 및 데이터 가이드 (Technical Stack)

### **Frontend & Backend**

* **Framework:** Next.js 14 (App Router).
* **State Management:** TanStack Query (실시간 데이터 캐싱).
* **Data Visualization:** Recharts (스코어카드), Lightweight-charts (주식 차트).

### **Data Source Integration**

* **KRX/증권사 API:** 실시간 가격, 거래량, 이동평균선 데이터 수집.
* **Open DART API:** * `list`: 공시 검색 (메자닌 발행 공시 필터링).
* `fnlttSinglAcct`: 재무제표 수집.
* `hyslr`: 최대주주 현황.


* **Vector DB:** Pinecone 또는 local FAISS (사업보고서 정성 데이터 임베딩).

---

## 6. 개발 단계별 지침 (Implementation Roadmap)

1. **Phase 1 (Layout):** 하단 내비게이션과 4개 메인 페이지 스켈레톤 구축.
2. **Phase 2 (Data):** 한국투자증권 및 DART API 연동 모듈 작성.
3. **Phase 3 (AI/RAG):** OpenAI API를 연동하여 공시 텍스트 기반 검색 엔진 구현.
4. **Phase 4 (Chart):** 기술적 지표가 포함된 실시간 차트 구현.
5. **Phase 5 (Score):** 8가지 조건을 통합한 최종 의사결정 알고리즘 적용.

---


