import { Request, Response } from "express";

import { SUPPORTED_MODELS } from "../constants/models";

export const getModels = (_request: Request, response: Response) => {
  response.status(200).json({
    models: SUPPORTED_MODELS
  });
};
