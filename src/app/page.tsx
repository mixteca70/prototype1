"use client";

import { useState, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import PromptInput from "@/components/strategy-lab/PromptInput";
import FilterToggles from "@/components/strategy-lab/FilterToggles";
import StockCard from "@/components/strategy-lab/StockCard";
import { getMockCandidates } from "@/lib/mock/strategy-lab";
import type { StrategyLabFilters, StockCandidate } from "@/types/strategy-lab";

const DEFAULT_FILTERS: StrategyLabFilters = {
  debtRatioMax: 100,
  retentionRatioMin: 500,
  excludeMezzanine2Y: false,
};

function applyFilters(
  candidates: StockCandidate[],
  filters: StrategyLabFilters
): StockCandidate[] {
  return candidates.filter((c) => {
    if (filters.debtRatioMax < 999 && (c.debtRatio ?? 999) > filters.debtRatioMax)
      return false;
    if (
      filters.retentionRatioMin > 0 &&
      (c.retentionRatio ?? 0) < filters.retentionRatioMin
    )
      return false;
    if (filters.excludeMezzanine2Y && c.hasMezzanine2Y) return false;
    return true;
  });
}

export default function AIStrategyLabPage() {
  const [prompt, setPrompt] = useState("");
  const [filters, setFilters] = useState<StrategyLabFilters>(DEFAULT_FILTERS);

  const { data: candidates, isLoading } = useQuery({
    queryKey: ["strategy-lab", prompt],
    queryFn: ({ queryKey }) => getMockCandidates(queryKey[1] as string),
    initialData: () => getMockCandidates(""),
  });

  const filteredCandidates = applyFilters(candidates ?? [], filters);

  const handleSearch = useCallback((newPrompt: string) => {
    setPrompt(newPrompt);
  }, []);

  return (
    <div className="min-h-dvh px-4 pt-6 pb-8 max-w-lg mx-auto">
      <header className="mb-6">
        <h1 className="text-xl font-bold text-slate-100">AI Strategy Lab</h1>
        <p className="text-sm text-slate-400 mt-1">
          자연어로 원하는 조건을 입력하면 AI가 종목을 추천합니다
        </p>
      </header>

      <section className="space-y-4 mb-8">
        <PromptInput onSubmit={handleSearch} isLoading={isLoading} />
        <FilterToggles filters={filters} onChange={setFilters} />
      </section>

      <section>
        <h2 className="text-sm font-semibold text-slate-300 mb-3">
          추천 종목 (상위 10개)
        </h2>
        {filteredCandidates.length === 0 ? (
          <div className="rounded-xl bg-slate-800/40 border border-slate-700/30 p-8 text-center text-slate-500">
            조건에 맞는 종목이 없습니다. 필터를 조정해 보세요.
          </div>
        ) : (
          <ul className="space-y-3">
            {filteredCandidates.map((candidate, i) => (
              <li key={candidate.stockCode}>
                <StockCard candidate={candidate} rank={i + 1} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
