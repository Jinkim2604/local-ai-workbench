"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

import { compareModels, fetchModels } from "@/lib/api";
import { ModelOption, ResultCardState } from "@/types/api";

import { ModelSelector } from "./model-selector";
import { ResultsGrid } from "./results-grid";

const DEFAULT_PROMPT =
  "Explain how you would structure a reusable TypeScript service layer for a local AI application.";

const buildLoadingResults = (models: string[]): ResultCardState[] =>
  models.map((model) => ({
    model,
    output: "",
    durationMs: 0,
    success: false,
    error: null,
    loading: true
  }));

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "An unexpected error occurred.";
};

export const Workbench = () => {
  const [prompt, setPrompt] = useState(DEFAULT_PROMPT);
  const [models, setModels] = useState<ModelOption[]>([]);
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [results, setResults] = useState<ResultCardState[]>([]);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isLoadingModels, setIsLoadingModels] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modelsError, setModelsError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadModels = async () => {
      try {
        setIsLoadingModels(true);
        const payload = await fetchModels();

        if (!active) {
          return;
        }

        setModels(payload.models);
        setSelectedModels(payload.models.slice(0, 2).map((model) => model.id));
        setModelsError(null);
      } catch (error) {
        if (!active) {
          return;
        }

        setModelsError(getErrorMessage(error));
      } finally {
        if (active) {
          setIsLoadingModels(false);
        }
      }
    };

    void loadModels();

    return () => {
      active = false;
    };
  }, []);

  const selectedCountLabel = useMemo(() => {
    if (selectedModels.length === 0) {
      return "No models selected";
    }

    if (selectedModels.length === 1) {
      return "1 model selected";
    }

    return `${selectedModels.length} models selected`;
  }, [selectedModels.length]);

  const toggleModel = (modelId: string) => {
    setSelectedModels((currentModels) =>
      currentModels.includes(modelId)
        ? currentModels.filter((id) => id !== modelId)
        : [...currentModels, modelId]
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedPrompt = prompt.trim();

    if (!trimmedPrompt) {
      setSubmitError("Enter a prompt before comparing models.");
      return;
    }

    if (selectedModels.length === 0) {
      setSubmitError("Select at least one model.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setHasSubmitted(true);
    setResults(buildLoadingResults(selectedModels));

    try {
      const payload = await compareModels({
        prompt: trimmedPrompt,
        models: selectedModels
      });

      const resultMap = new Map(
        payload.results.map((result) => [result.model, result])
      );

      setResults(
        selectedModels.map((model) => {
          const result = resultMap.get(model);

          if (!result) {
            return {
              model,
              output: "",
              durationMs: 0,
              success: false,
              error: "The backend did not return a result for this model.",
              loading: false
            };
          }

          return {
            ...result,
            loading: false
          };
        })
      );
    } catch (error) {
      const message = getErrorMessage(error);
      setSubmitError(message);
      setResults(
        selectedModels.map((model) => ({
          model,
          output: "",
          durationMs: 0,
          success: false,
          error: message,
          loading: false
        }))
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.16),_transparent_38%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_100%)] px-4 py-10 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="overflow-hidden rounded-[36px] border border-white/60 bg-white/85 p-8 shadow-[0_30px_120px_-60px_rgba(15,23,42,0.55)] backdrop-blur xl:p-10">
          <div className="grid gap-8 xl:grid-cols-[1.3fr_0.7fr]">
            <div className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-700">
                Local AI Workbench
              </p>
              <div className="space-y-3">
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                  Compare local Ollama models in one clean workspace.
                </h1>
                <p className="max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
                  Send a single prompt to multiple local models, inspect their
                  outputs side by side, and spot tradeoffs quickly without leaving
                  your laptop.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
              <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Connection target</p>
                <p className="mt-2 font-mono text-sm text-slate-900">
                  localhost:11434
                </p>
              </div>
              <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Selection</p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">
                  {selectedModels.length}
                </p>
              </div>
              <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Results</p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">
                  {results.length}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
          <form
            className="rounded-[36px] border border-white/60 bg-white/85 p-6 shadow-[0_30px_120px_-60px_rgba(15,23,42,0.55)] backdrop-blur sm:p-8"
            onSubmit={handleSubmit}
          >
            <div className="space-y-8">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-950">
                      Prompt
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Enter the prompt you want to send to every selected model.
                    </p>
                  </div>
                  <p className="text-sm text-slate-500">
                    {prompt.trim().length.toLocaleString()} chars
                  </p>
                </div>
                <textarea
                  className="min-h-[220px] w-full rounded-[28px] border border-slate-200 bg-slate-50 px-5 py-4 text-base leading-7 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
                  onChange={(event) => setPrompt(event.target.value)}
                  placeholder="Ask all selected models the same question..."
                  value={prompt}
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-950">
                      Models
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Choose one or more local Ollama models to compare.
                    </p>
                  </div>
                  <p className="text-sm font-medium text-slate-500">
                    {selectedCountLabel}
                  </p>
                </div>

                {isLoadingModels ? (
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                    {Array.from({ length: 3 }).map((_, index) => (
                      <div
                        key={index}
                        className="h-28 animate-pulse rounded-3xl border border-slate-200 bg-slate-100"
                      />
                    ))}
                  </div>
                ) : modelsError ? (
                  <div className="rounded-3xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-900">
                    {modelsError}
                  </div>
                ) : (
                  <ModelSelector
                    disabled={isSubmitting}
                    models={models}
                    onToggle={toggleModel}
                    selectedModels={selectedModels}
                  />
                )}
              </div>

              {submitError ? (
                <div className="rounded-3xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
                  {submitError}
                </div>
              ) : null}

              <button
                className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
                disabled={isSubmitting || isLoadingModels || !!modelsError}
                type="submit"
              >
                {isSubmitting ? "Comparing responses..." : "Compare selected models"}
              </button>
            </div>
          </form>

          <section className="space-y-4">
            <div className="flex items-end justify-between gap-4 px-1">
              <div>
                <h2 className="text-2xl font-semibold text-slate-950">
                  Results
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Review output, runtime, and errors for each selected model.
                </p>
              </div>
            </div>

            <ResultsGrid hasSubmitted={hasSubmitted} results={results} />
          </section>
        </section>
      </div>
    </main>
  );
};
