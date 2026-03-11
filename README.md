# local-ai-workbench

A local full-stack AI comparison app for sending the same prompt to multiple Ollama models and reviewing the responses side by side.

Built for local development on a laptop with a typed Express backend, a Next.js frontend, and a simple version 1 scope.

## Screenshots

### Overview

![Local AI Workbench overview](docs/screenshot-overview.png)

### Prompt and model selection

![Local AI Workbench prompt and model selection](docs/screenshot-form.png)

## Features

- Compare the same prompt across multiple local Ollama models
- Select one or more models from a predefined supported list
- Review responses in separate side-by-side result cards
- See loading, success, error, and response duration states per model
- Validate requests on the backend before calling Ollama
- Run everything locally without a database or authentication

## Tech Stack

- Frontend: Next.js 14, TypeScript, App Router, Tailwind CSS
- Backend: Express, TypeScript
- API: REST
- Model provider: Ollama
- Package manager: npm

## Project Structure

```text
local-ai-workbench/
|-- backend/
|   |-- package.json
|   |-- tsconfig.json
|   `-- src/
|       |-- app.ts
|       |-- server.ts
|       |-- config/
|       |   `-- ollama.ts
|       |-- constants/
|       |   `-- models.ts
|       |-- controllers/
|       |   |-- compareController.ts
|       |   `-- modelController.ts
|       |-- middleware/
|       |   |-- errorHandler.ts
|       |   `-- notFound.ts
|       |-- routes/
|       |   `-- api.ts
|       |-- services/
|       |   `-- ollamaService.ts
|       |-- types/
|       |   `-- api.ts
|       `-- validation/
|           `-- compareSchema.ts
|-- frontend/
|   |-- next-env.d.ts
|   |-- next.config.mjs
|   |-- package.json
|   |-- postcss.config.mjs
|   |-- tsconfig.json
|   `-- src/
|       |-- app/
|       |   |-- globals.css
|       |   |-- layout.tsx
|       |   `-- page.tsx
|       |-- components/
|       |   |-- model-selector.tsx
|       |   |-- result-card.tsx
|       |   |-- results-grid.tsx
|       |   `-- workbench.tsx
|       |-- lib/
|       |   |-- api.ts
|       |   `-- config.ts
|       `-- types/
|           `-- api.ts
|-- docs/
|   |-- screenshot-form.png
|   `-- screenshot-overview.png
|-- package.json
|-- package-lock.json
`-- README.md
```

## How It Works

1. The frontend loads the supported model list from the backend.
2. The user enters a prompt and selects one or more models.
3. The frontend sends the request to `POST /api/compare`.
4. The backend validates the payload and calls Ollama once per selected model.
5. The frontend renders the returned results side by side.

## Supported Models

The default supported model list is:

- `qwen2.5-coder:7b`
- `llama3`
- `mistral`

The list is defined in `backend/src/constants/models.ts`.

## Quick Start

### Prerequisites

- Node.js 18.17 or newer
- npm
- Ollama installed locally

### 1. Install dependencies

```bash
npm install
```

Windows PowerShell fallback:

```bash
npm.cmd install
```

### 2. Start Ollama

```bash
ollama serve
```

### 3. Pull the default models

```bash
ollama pull qwen2.5-coder:7b
ollama pull llama3
ollama pull mistral
```

### 4. Start the backend

```bash
npm run dev:backend
```

Windows PowerShell fallback:

```bash
npm.cmd run dev:backend
```

Backend:

```text
http://localhost:4000
```

### 5. Start the frontend

In a second terminal:

```bash
npm run dev:frontend
```

Windows PowerShell fallback:

```bash
npm.cmd run dev:frontend
```

Frontend:

```text
http://localhost:3000
```

## Example Usage

1. Open `http://localhost:3000`
2. Enter a prompt
3. Select one or more models
4. Click `Compare selected models`
5. Review the output for each model

## API

### `GET /api/models`

Returns the list of supported local models.

Example response:

```json
{
  "models": [
    {
      "id": "qwen2.5-coder:7b",
      "label": "Qwen 2.5 Coder 7B",
      "description": "Strong coding-focused local model for technical prompts."
    },
    {
      "id": "llama3",
      "label": "Llama 3",
      "description": "Balanced general-purpose model for broad prompt comparison."
    },
    {
      "id": "mistral",
      "label": "Mistral",
      "description": "Lightweight local model that is useful for fast iterations."
    }
  ]
}
```

### `POST /api/compare`

Example request:

```json
{
  "prompt": "Summarize the benefits of TypeScript for API development.",
  "models": ["qwen2.5-coder:7b", "llama3"]
}
```

Example response:

```json
{
  "results": [
    {
      "model": "qwen2.5-coder:7b",
      "output": "TypeScript improves API development by adding type safety...",
      "durationMs": 1234,
      "success": true,
      "error": null
    },
    {
      "model": "llama3",
      "output": "TypeScript helps catch interface mismatches earlier...",
      "durationMs": 1421,
      "success": true,
      "error": null
    }
  ]
}
```

## Local Commands

Run a model directly in Ollama:

```bash
ollama run llama3
```

Call the models endpoint:

```bash
curl http://localhost:4000/api/models
```

Call the compare endpoint:

```bash
curl -X POST http://localhost:4000/api/compare \
  -H "Content-Type: application/json" \
  -d "{\"prompt\":\"Say hello in one sentence.\",\"models\":[\"qwen2.5-coder:7b\",\"llama3\"]}"
```

PowerShell example:

```powershell
$body = @{
  prompt = "Say hello in one sentence."
  models = @("qwen2.5-coder:7b", "llama3")
} | ConvertTo-Json

Invoke-WebRequest `
  -Uri http://localhost:4000/api/compare `
  -Method POST `
  -ContentType "application/json" `
  -Body $body
```

## Configuration

The app works out of the box with no extra configuration.

### Backend environment variables

- `PORT`
  default: `4000`
- `OLLAMA_BASE_URL`
  default: `http://localhost:11434`
- `CLIENT_ORIGINS`
  default: `http://localhost:3000,http://127.0.0.1:3000`

### Frontend environment variables

- `NEXT_PUBLIC_API_BASE_URL`
  default: `http://localhost:4000`

## Troubleshooting

### PowerShell blocks `npm`

Use:

```bash
npm.cmd install
npm.cmd run dev:backend
npm.cmd run dev:frontend
```

### Port `3000` or `4000` is already in use

Stop the existing process using that port, then restart the affected app.

### Ollama requests fail

Check the following:

- `ollama serve` is running
- the requested model is installed
- Ollama is reachable on `http://localhost:11434`
- `OLLAMA_BASE_URL` points to the correct address

Verify installed models:

```bash
ollama list
```

### Next.js dev server shows stale chunk or missing module errors

Clear the frontend build cache and restart the frontend:

```bash
rm -rf frontend/.next
npm run dev:frontend
```

PowerShell:

```powershell
Remove-Item frontend\.next -Recurse -Force
npm.cmd run dev:frontend
```

## Current Limitations

- no database or saved history
- no authentication
- no streaming token output
- supported model list is static in version 1
- intended for local development rather than deployment-ready infrastructure

## License

No license file is included yet. Add one before publishing the repository.
