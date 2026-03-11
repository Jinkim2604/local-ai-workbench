export interface ModelOption {
  id: string;
  label: string;
  description: string;
}

export interface CompareRequestBody {
  prompt: string;
  models: string[];
}

export interface CompareResult {
  model: string;
  output: string;
  durationMs: number;
  success: boolean;
  error: string | null;
}

export interface CompareResponseBody {
  results: CompareResult[];
}

export interface ModelsResponseBody {
  models: ModelOption[];
}

export interface ResultCardState extends CompareResult {
  loading: boolean;
}
