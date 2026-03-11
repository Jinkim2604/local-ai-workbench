import { z } from "zod";

import { SUPPORTED_MODEL_IDS } from "../constants/models";

export const compareRequestSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(1, "Prompt is required.")
    .max(12000, "Prompt must be 12,000 characters or fewer."),
  models: z
    .array(z.string().trim().min(1))
    .min(1, "Select at least one model.")
    .refine((models) => new Set(models).size === models.length, {
      message: "Model selections must be unique."
    })
    .refine((models) => models.every((model) => SUPPORTED_MODEL_IDS.has(model)), {
      message: "One or more selected models are not supported."
    })
});
