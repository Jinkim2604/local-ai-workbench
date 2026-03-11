import app from "./app";
import { SERVER_PORT } from "./config/ollama";

app.listen(SERVER_PORT, () => {
  console.log(
    `local-ai-workbench backend listening on http://localhost:${SERVER_PORT}`
  );
});
