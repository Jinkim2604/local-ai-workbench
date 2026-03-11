export const OLLAMA_BASE_URL =
  process.env.OLLAMA_BASE_URL?.trim() || "http://localhost:11434";

export const OLLAMA_GENERATE_URL = `${OLLAMA_BASE_URL}/api/generate`;

export const SERVER_PORT = Number(process.env.PORT || 4000);

export const CLIENT_ORIGINS = (
  process.env.CLIENT_ORIGINS ||
  "http://localhost:3000,http://127.0.0.1:3000"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
