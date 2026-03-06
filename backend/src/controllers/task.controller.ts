import { Request, Response } from "express";
import { z } from "zod";
import * as taskService from "../services/task.service";

const createTaskSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(3),
  status: z.enum(["TODO", "IN_PROGRESS", "REVIEW", "DONE"]).optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).optional(),
  dueDate: z.string().datetime().optional(),
  projectId: z.string().min(1),
  assignedTo: z.string().optional()
});

const updateTaskSchema = z.object({
  title: z.string().min(3).optional(),
  description: z.string().min(3).optional(),
  status: z.enum(["TODO", "IN_PROGRESS", "REVIEW", "DONE"]).optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).optional(),
  dueDate: z.string().datetime().optional(),
  assignedTo: z.string().nullable().optional()
});

export const createTask = async (req: Request, res: Response) => {
  const payload = createTaskSchema.parse(req.body);
  const task = await taskService.createTask({ ...payload, userId: req.user!.userId });
  res.status(201).json(task);
};

export const updateTask = async (req: Request, res: Response) => {
  const payload = updateTaskSchema.parse(req.body);
  const task = await taskService.updateTask(req.params.id, req.user!.userId, payload);
  res.status(200).json(task);
};

export const listTasksByProject = async (req: Request, res: Response) => {
  const tasks = await taskService.getTasksByProject(req.params.projectId, req.user!.userId);
  res.status(200).json(tasks);
};
