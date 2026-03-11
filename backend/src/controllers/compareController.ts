import { Request, Response } from "express";
import { ZodError } from "zod";

import { comparePromptAcrossModels } from "../services/ollamaService";
import { CompareRequestBody } from "../types/api";
import { compareRequestSchema } from "../validation/compareSchema";

export const compareModels = async (
  request: Request<unknown, unknown, CompareRequestBody>,
  response: Response
) => {
  try {
    const { prompt, models } = compareRequestSchema.parse(request.body);
    const result = await comparePromptAcrossModels(prompt, models);

    response.status(200).json(result);
  } catch (error) {
    if (error instanceof ZodError) {
      response.status(400).json({
        message: "Invalid compare request.",
        details: error.flatten()
      });
      return;
    }

    response.status(500).json({
      message: "Failed to compare responses."
    });
  }
};
