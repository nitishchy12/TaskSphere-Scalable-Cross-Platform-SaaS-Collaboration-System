import { Router } from "express";
import * as taskController from "../controllers/task.controller";

const taskRouter = Router();

taskRouter.post("/", taskController.createTask);
taskRouter.put("/:id", taskController.updateTask);
taskRouter.get("/project/:projectId", taskController.listTasksByProject);

export { taskRouter };
