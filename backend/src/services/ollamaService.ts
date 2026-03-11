import { OLLAMA_GENERATE_URL } from "../config/ollama";
import { CompareResponseBody, CompareResult } from "../types/api";

interface OllamaGenerateResponse {
  response?: string;
  error?: string;
}

const buildFailureResult = (
  model: string,
  durationMs: number,
  error: string
): CompareResult => ({
  model,
  output: "",
  durationMs,
  success: false,
  error
});

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Unexpected error while contacting Ollama.";
};

const requestModelCompletion = async (
  model: string,
  prompt: string
): Promise<CompareResult> => {
  const startedAt = Date.now();

  try {
    const response = await fetch(OLLAMA_GENERATE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        prompt,
        stream: false
      })
    });

    const durationMs = Date.now() - startedAt;

    if (!response.ok) {
      let errorMessage = `Ollama request failed with status ${response.status}.`;

      try {
        const payload = (await response.json()) as OllamaGenerateResponse;
        if (payload.error) {
          errorMessage = payload.error;
        }
      } catch {
        errorMessage = `${errorMessage} The response body could not be parsed.`;
      }

      return buildFailureResult(model, durationMs, errorMessage);
    }

    const payload = (await response.json()) as OllamaGenerateResponse;

    if (typeof payload.response !== "string") {
      return buildFailureResult(
        model,
        durationMs,
        "Ollama returned an invalid response payload."
      );
    }

    return {
      model,
      output: payload.response,
      durationMs,
      success: true,
      error: null
    };
  } catch (error) {
    return buildFailureResult(model, Date.now() - startedAt, getErrorMessage(error));
  }
};

export const comparePromptAcrossModels = async (
  prompt: string,
  models: string[]
): Promise<CompareResponseBody> => {
  const results = await Promise.all(
    models.map((model) => requestModelCompletion(model, prompt))
  );

  return { results };
};
