import { NextFunction, Request, Response } from "express";

export const errorHandler = (
  error: Error,
  _request: Request,
  response: Response,
  _next: NextFunction
) => {
  const statusCode =
    error.message.includes("CORS") || error.message.includes("JSON")
      ? 400
      : 500;

  response.status(statusCode).json({
    message: error.message || "Unexpected server error."
  });
};
