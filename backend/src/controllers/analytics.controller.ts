import { Request, Response } from "express";
import { ApiError } from "../utils/api-error";
import * as analyticsService from "../services/analytics.service";

export const getProjectAnalytics = async (req: Request, res: Response) => {
  const analytics = await analyticsService.getProjectAnalytics(req.params.id, req.user!.userId);

  if (!analytics) {
    throw new ApiError(403, "You do not have access to this project analytics");
  }

  res.status(200).json(analytics);
};
