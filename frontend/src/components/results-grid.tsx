import { ResultCardState } from "@/types/api";

import { ResultCard } from "./result-card";

interface ResultsGridProps {
  hasSubmitted: boolean;
  results: ResultCardState[];
}

export const ResultsGrid = ({ hasSubmitted, results }: ResultsGridProps) => {
  if (!hasSubmitted) {
    return (
      <div className="rounded-[32px] border border-dashed border-slate-300 bg-white/75 p-10 text-center shadow-[0_16px_40px_-28px_rgba(15,23,42,0.3)]">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
          Ready
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-slate-950">
          Compare local model output side by side
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
          Submit a prompt and the responses from each selected Ollama model will
          appear here with status, runtime, and failure details.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {results.map((result) => (
        <ResultCard key={result.model} result={result} />
      ))}
    </div>
  );
};
