import {
  CompareRequestBody,
  CompareResponseBody,
  ModelsResponseBody
} from "@/types/api";

import { API_BASE_URL } from "./config";

const getErrorMessage = async (response: Response): Promise<string> => {
  try {
    const payload = (await response.json()) as { message?: string };
    if (payload.message) {
      return payload.message;
    }
  } catch {
    return "The server returned an unreadable response.";
  }

  return `Request failed with status ${response.status}.`;
};

export const fetchModels = async (): Promise<ModelsResponseBody> => {
  const response = await fetch(`${API_BASE_URL}/api/models`, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return (await response.json()) as ModelsResponseBody;
};

export const compareModels = async (
  payload: CompareRequestBody
): Promise<CompareResponseBody> => {
  const response = await fetch(`${API_BASE_URL}/api/compare`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return (await response.json()) as CompareResponseBody;
};
