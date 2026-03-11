import { ModelOption } from "@/types/api";

interface ModelSelectorProps {
  disabled?: boolean;
  models: ModelOption[];
  selectedModels: string[];
  onToggle: (modelId: string) => void;
}

export const ModelSelector = ({
  disabled = false,
  models,
  selectedModels,
  onToggle
}: ModelSelectorProps) => {
  if (models.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-6 text-sm text-slate-600">
        No models are currently available.
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
      {models.map((model) => {
        const isSelected = selectedModels.includes(model.id);

        return (
          <label
            key={model.id}
            className={`flex cursor-pointer items-start gap-3 rounded-3xl border p-4 transition ${
              isSelected
                ? "border-slate-900 bg-slate-950 text-white shadow-lg shadow-slate-950/10"
                : "border-slate-200 bg-white text-slate-900 hover:border-slate-300"
            } ${disabled ? "cursor-not-allowed opacity-70" : ""}`}
          >
            <input
              checked={isSelected}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-500"
              disabled={disabled}
              onChange={() => onToggle(model.id)}
              type="checkbox"
            />
            <div className="space-y-1">
              <p className="font-semibold">{model.label}</p>
              <p
                className={`text-sm ${
                  isSelected ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {model.description}
              </p>
              <p
                className={`font-mono text-xs ${
                  isSelected ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {model.id}
              </p>
            </div>
          </label>
        );
      })}
    </div>
  );
};
