import cors from "cors";
import express from "express";

import { CLIENT_ORIGINS } from "./config/ollama";
import { errorHandler } from "./middleware/errorHandler";
import { notFoundHandler } from "./middleware/notFound";
import apiRouter from "./routes/api";

const app = express();

app.use(
  cors({
    origin: CLIENT_ORIGINS
  })
);
app.use(express.json({ limit: "1mb" }));

app.use("/api", apiRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
