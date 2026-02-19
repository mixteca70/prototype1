"use client";

import type { StockCandidate } from "@/types/strategy-lab";

interface StockCardProps {
  candidate: StockCandidate;
  rank: number;
}

export default function StockCard({ candidate, rank }: StockCardProps) {
  const isUp = candidate.changeRate >= 0;

  return (
    <article className="rounded-xl bg-slate-800/60 border border-slate-700/50 p-4 space-y-3 hover:border-slate-600/70 transition-colors">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-point-blue/20 text-point-blue text-xs font-bold flex items-center justify-center">
            {rank}
          </span>
          <div className="min-w-0">
            <h3 className="font-semibold text-slate-100 truncate">
              {candidate.stockName}
            </h3>
            <p className="text-xs text-slate-500">
              {candidate.stockCode} · {candidate.market}
            </p>
          </div>
        </div>
        <div className="flex-shrink-0 text-right">
          <p className="font-semibold text-slate-100">
            {candidate.price.toLocaleString()}원
          </p>
          <p
            className={`text-sm font-medium ${
              isUp ? "text-bullish-red" : "text-bearish-blue"
            }`}
          >
            {isUp ? "+" : ""}
            {candidate.changeRate}%
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        <div className="flex-1 rounded-lg bg-slate-900/50 px-3 py-2">
          <p className="text-xs text-slate-500">AI 점수</p>
          <p className="text-sm font-semibold text-point-blue">
            {candidate.aiScore}점
          </p>
        </div>
        <div className="flex-1 rounded-lg bg-slate-900/50 px-3 py-2">
          <p className="text-xs text-slate-500">Data 점수</p>
          <p className="text-sm font-semibold text-slate-200">
            {candidate.dataScore}점
          </p>
        </div>
        <div className="flex-1 rounded-lg bg-slate-900/50 px-3 py-2">
          <p className="text-xs text-slate-500">종합</p>
          <p className="text-sm font-bold text-point-blue">
            {candidate.totalScore}점
          </p>
        </div>
      </div>

      {(candidate.debtRatio !== undefined ||
        candidate.retentionRatio !== undefined) && (
        <div className="flex gap-2 text-xs text-slate-400">
          {candidate.debtRatio != null && (
            <span>부채 {candidate.debtRatio}%</span>
          )}
          {candidate.retentionRatio != null && (
            <span>유보 {candidate.retentionRatio}%</span>
          )}
          {candidate.hasMezzanine2Y && (
            <span className="text-amber-500/80">CB/BW 2년</span>
          )}
        </div>
      )}

      {candidate.summary && (
        <p className="text-xs text-slate-400 line-clamp-2">{candidate.summary}</p>
      )}
    </article>
  );
}
