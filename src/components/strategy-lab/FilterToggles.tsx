"use client";

import type { StrategyLabFilters } from "@/types/strategy-lab";

interface FilterTogglesProps {
  filters: StrategyLabFilters;
  onChange: (filters: StrategyLabFilters) => void;
}

export default function FilterToggles({ filters, onChange }: FilterTogglesProps) {
  const toggleDebt = () => {
    onChange({
      ...filters,
      debtRatioMax: filters.debtRatioMax === 100 ? 999 : 100,
    });
  };

  const toggleRetention = () => {
    onChange({
      ...filters,
      retentionRatioMin: filters.retentionRatioMin === 500 ? 0 : 500,
    });
  };

  const toggleMezzanine = () => {
    onChange({
      ...filters,
      excludeMezzanine2Y: !filters.excludeMezzanine2Y,
    });
  };

  return (
    <div className="space-y-2">
      <p className="text-xs text-slate-400 font-medium">하드 필터</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={toggleDebt}
          className={`min-h-touch px-4 rounded-xl text-sm font-medium transition-all ${
            filters.debtRatioMax <= 100
              ? "bg-point-blue/20 text-point-blue border border-point-blue/50"
              : "bg-slate-700/50 text-slate-400 border border-slate-600/30"
          }`}
        >
          부채비율 ≤100%
        </button>
        <button
          type="button"
          onClick={toggleRetention}
          className={`min-h-touch px-4 rounded-xl text-sm font-medium transition-all ${
            filters.retentionRatioMin >= 500
              ? "bg-point-blue/20 text-point-blue border border-point-blue/50"
              : "bg-slate-700/50 text-slate-400 border border-slate-600/30"
          }`}
        >
          유보율 ≥500%
        </button>
        <button
          type="button"
          onClick={toggleMezzanine}
          className={`min-h-touch px-4 rounded-xl text-sm font-medium transition-all ${
            filters.excludeMezzanine2Y
              ? "bg-point-blue/20 text-point-blue border border-point-blue/50"
              : "bg-slate-700/50 text-slate-400 border border-slate-600/30"
          }`}
        >
          CB/BW 2년 무발행
        </button>
      </div>
    </div>
  );
}
