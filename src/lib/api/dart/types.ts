/**
 * DART API 연동을 위한 타입 정의
 * Open DART API 문서: https://opendart.fss.or.kr/
 */

/** 공시 목록 응답 (list API) */
export interface DartListResponse {
  status: string;
  message: string;
  list?: DartDisclosure[];
}

/** 공시 항목 */
export interface DartDisclosure {
  corp_cls: string;
  corp_name: string;
  corp_code: string;
  stock_code: string;
  report_nm: string;
  rcept_no: string;
  flr_nm: string;
  rcept_dt: string;
  rm: string;
}

/** 재무제표 단일회사 응답 (fnlttSinglAcct API) */
export interface DartFnlttResponse {
  status: string;
  message: string;
  list?: DartFinancialItem[];
}

/** 재무제표 항목 */
export interface DartFinancialItem {
  rcept_no: string;
  reprt_code: string;
  bsns_year: string;
  corp_code: string;
  sj_div: string;
  sj_nm: string;
  account_id: string;
  account_nm: string;
  account_detail: string;
  thstrm_nm: string;
  thstrm_amount: string;
  thstrm_add_amount: string;
  frmtrm_nm: string;
  frmtrm_amount: string;
  frmtrm_add_amount: string;
  bfefrmtrm_nm: string;
  bfefrmtrm_amount: string;
  ord: string;
  currency: string;
}

/** 최대주주 현황 응답 (hyslr API) */
export interface DartHyslrResponse {
  status: string;
  message: string;
  list?: DartShareholder[];
}

/** 최대주주 항목 */
export interface DartShareholder {
  rcept_no: string;
  corp_cls: string;
  corp_code: string;
  corp_name: string;
  mxmm_shrholdr_stock_knd: string;
  mxmm_shrholdr_stock_qty: string;
  mxmm_shrholdr_posesn_stock_qty: string;
  mxmm_shrholdr_posesn_stock_qty_rt: string;
  change_on: string;
  change_cause: string;
}
