import { Router } from "express";
import * as projectController from "../controllers/project.controller";

const projectRouter = Router();

projectRouter.post("/", projectController.createProject);
projectRouter.get("/", projectController.listProjects);
projectRouter.get("/:id", projectController.getProjectById);
projectRouter.put("/:id", projectController.updateProject);

export { projectRouter };
