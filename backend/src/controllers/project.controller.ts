import { Request, Response } from "express";
import { z } from "zod";
import * as projectService from "../services/project.service";

const createProjectSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  memberIds: z.array(z.string()).optional()
});

const updateProjectSchema = z.object({
  title: z.string().min(3).optional(),
  description: z.string().min(10).optional()
});

export const createProject = async (req: Request, res: Response) => {
  const payload = createProjectSchema.parse(req.body);
  const result = await projectService.createProject({ ...payload, ownerId: req.user!.userId });
  res.status(201).json(result);
};

export const listProjects = async (req: Request, res: Response) => {
  const projects = await projectService.listProjectsForUser(req.user!.userId);
  res.status(200).json(projects);
};

export const getProjectById = async (req: Request, res: Response) => {
  const project = await projectService.getProjectById(req.params.id, req.user!.userId);
  res.status(200).json(project);
};

export const updateProject = async (req: Request, res: Response) => {
  const payload = updateProjectSchema.parse(req.body);
  const updated = await projectService.updateProject(req.params.id, req.user!.userId, payload);
  res.status(200).json(updated);
};
