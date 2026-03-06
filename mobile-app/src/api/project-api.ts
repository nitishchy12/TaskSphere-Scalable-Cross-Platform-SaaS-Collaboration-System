import { api } from "./client";
import { Project, Task } from "../types";

export const getProjects = async (): Promise<Project[]> => {
  const { data } = await api.get("/api/projects");
  return data;
};

export const createProject = async (title: string, description: string) => {
  const { data } = await api.post("/api/projects", { title, description });
  return data;
};

export const getTasks = async (projectId: string): Promise<Task[]> => {
  const { data } = await api.get(`/api/tasks/project/${projectId}`);
  return data;
};

export const createTask = async (payload: {
  projectId: string;
  title: string;
  description: string;
  priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
}) => {
  const { data } = await api.post("/api/tasks", payload);
  return data;
};

export const updateTaskStatus = async (taskId: string, status: "TODO" | "IN_PROGRESS" | "REVIEW" | "DONE") => {
  const { data } = await api.put(`/api/tasks/${taskId}`, { status });
  return data;
};

export const getAnalytics = async (projectId: string) => {
  const { data } = await api.get(`/api/analytics/project/${projectId}`);
  return data;
};
