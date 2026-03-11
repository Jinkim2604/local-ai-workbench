import { ResultCardState } from "@/types/api";

const formatDuration = (durationMs: number) =>
  `${new Intl.NumberFormat().format(durationMs)} ms`;

interface ResultCardProps {
  result: ResultCardState;
}

export const ResultCard = ({ result }: ResultCardProps) => {
  const statusLabel = result.loading
    ? "Loading"
    : result.success
      ? "Complete"
      : "Error";

  const statusClasses = result.loading
    ? "bg-amber-100 text-amber-900"
    : result.success
      ? "bg-emerald-100 text-emerald-900"
      : "bg-rose-100 text-rose-900";

  return (
    <article className="flex min-h-[280px] flex-col rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.35)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-lg font-semibold text-slate-950">{result.model}</p>
          <p className="mt-1 text-sm text-slate-500">
            {result.loading
              ? "Waiting for Ollama to return a response."
              : result.success
                ? `Finished in ${formatDuration(result.durationMs)}`
                : "This model request did not complete successfully."}
          </p>
        </div>
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${statusClasses}`}
        >
          {statusLabel}
        </span>
      </div>

      <div className="mt-5 flex-1 rounded-3xl bg-slate-50 p-4">
        {result.loading ? (
          <div className="space-y-3">
            <div className="h-4 w-3/4 animate-pulse rounded-full bg-slate-200" />
            <div className="h-4 w-full animate-pulse rounded-full bg-slate-200" />
            <div className="h-4 w-5/6 animate-pulse rounded-full bg-slate-200" />
            <div className="h-4 w-2/3 animate-pulse rounded-full bg-slate-200" />
          </div>
        ) : result.success ? (
          <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
            {result.output || "This model returned an empty response."}
          </p>
        ) : (
          <div className="space-y-3">
            <p className="text-sm font-medium text-rose-800">{result.error}</p>
            <p className="text-sm text-slate-600">
              Verify that Ollama is running locally and that the selected model is
              installed.
            </p>
          </div>
        )}
      </div>
    </article>
  );
};
