/**
 * DART API 클라이언트
 * 환경변수 DART_API_KEY 필요
 * TODO: Phase 2에서 실제 API 연동 구현
 */

const DART_BASE_URL = "https://opendart.fss.or.kr/api";

export async function fetchDartList(params: {
  crtfc_key: string;
  corp_code?: string;
  bgn_de?: string;
  end_de?: string;
  last_reprt_at?: string;
  pblntf_ty?: string;
  pblntf_detail_ty?: string;
  corp_cls?: string;
  sort?: string;
  sort_mth?: string;
  page_no?: number;
  page_count?: number;
}): Promise<unknown> {
  const searchParams = new URLSearchParams(
    Object.fromEntries(
      Object.entries(params)
        .filter(([, v]) => v != null)
        .map(([k, v]) => [k, String(v)])
    )
  );
  const res = await fetch(`${DART_BASE_URL}/list.json?${searchParams}`);
  if (!res.ok) throw new Error(`DART API Error: ${res.status}`);
  return res.json();
}

export async function fetchFnlttSinglAcct(params: {
  crtfc_key: string;
  corp_code: string;
  bsns_year: string;
  reprt_code?: string;
}): Promise<unknown> {
  const searchParams = new URLSearchParams(
    Object.fromEntries(
      Object.entries(params)
        .filter(([, v]) => v != null)
        .map(([k, v]) => [k, String(v)])
    )
  );
  const res = await fetch(
    `${DART_BASE_URL}/fnlttSinglAcct.json?${searchParams}`
  );
  if (!res.ok) throw new Error(`DART API Error: ${res.status}`);
  return res.json();
}

export async function fetchHyslr(params: {
  crtfc_key: string;
  corp_code: string;
  bsns_year: string;
  reprt_code?: string;
}): Promise<unknown> {
  const searchParams = new URLSearchParams(
    Object.fromEntries(
      Object.entries(params)
        .filter(([, v]) => v != null)
        .map(([k, v]) => [k, String(v)])
    )
  );
  const res = await fetch(`${DART_BASE_URL}/hyslr.json?${searchParams}`);
  if (!res.ok) throw new Error(`DART API Error: ${res.status}`);
  return res.json();
}
