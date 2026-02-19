"use client";

import { useState } from "react";

interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  isLoading?: boolean;
}

const PLACEHOLDERS = [
  "현금이 많고 승계가 끝난 기업",
  "부채비율 낮은 성장주",
  "2차전지 관련 우량주",
  "반도체 업황 개선 수혜",
];

export default function PromptInput({ onSubmit, isLoading }: PromptInputProps) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onSubmit(prompt.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="relative">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={PLACEHOLDERS[0]}
          disabled={isLoading}
          className="w-full min-h-touch px-4 py-3 pr-12 rounded-xl bg-slate-800/80 border border-slate-600/50 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-point-blue/50 focus:border-point-blue transition-all"
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={isLoading || !prompt.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 min-h-touch min-w-touch flex items-center justify-center rounded-lg bg-point-blue text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
        >
          {isLoading ? (
            <span className="animate-spin text-lg">⏳</span>
          ) : (
            <span className="text-lg">🔍</span>
          )}
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {PLACEHOLDERS.slice(1).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPrompt(p)}
            className="px-3 py-1.5 rounded-lg text-sm bg-slate-700/60 text-slate-300 hover:bg-slate-600/60 hover:text-slate-100 transition-colors"
          >
            {p}
          </button>
        ))}
      </div>
    </form>
  );
}
