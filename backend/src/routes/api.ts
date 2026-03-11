import { Router } from "express";

import { compareModels } from "../controllers/compareController";
import { getModels } from "../controllers/modelController";

const apiRouter = Router();

apiRouter.get("/models", getModels);
apiRouter.post("/compare", compareModels);

export default apiRouter;
