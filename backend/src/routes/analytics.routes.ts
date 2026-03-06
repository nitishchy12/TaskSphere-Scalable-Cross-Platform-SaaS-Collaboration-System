import { Router } from "express";
import * as analyticsController from "../controllers/analytics.controller";

const analyticsRouter = Router();

analyticsRouter.get("/project/:id", analyticsController.getProjectAnalytics);

export { analyticsRouter };
