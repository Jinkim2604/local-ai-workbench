import { SupportedModel } from "../types/api";

export const SUPPORTED_MODELS: SupportedModel[] = [
  {
    id: "qwen2.5-coder:7b",
    label: "Qwen 2.5 Coder 7B",
    description: "Strong coding-focused local model for technical prompts."
  },
  {
    id: "llama3",
    label: "Llama 3",
    description: "Balanced general-purpose model for broad prompt comparison."
  },
  {
    id: "mistral",
    label: "Mistral",
    description: "Lightweight local model that is useful for fast iterations."
  }
];

export const SUPPORTED_MODEL_IDS = new Set(
  SUPPORTED_MODELS.map((model) => model.id)
);
