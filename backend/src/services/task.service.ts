import { Priority, TaskStatus } from "@prisma/client";
import { prisma } from "../config/db";
import { ApiError } from "../utils/api-error";

const ensureProjectMembership = async (projectId: string, userId: string) => {
  const membership = await prisma.projectMember.findUnique({
    where: {
      projectId_userId: {
        projectId,
        userId
      }
    }
  });

  if (!membership) {
    throw new ApiError(403, "You do not have access to this project");
  }
};

export const createTask = async (input: {
  title: string;
  description: string;
  status?: TaskStatus;
  priority?: Priority;
  dueDate?: string;
  projectId: string;
  assignedTo?: string;
  userId: string;
}) => {
  await ensureProjectMembership(input.projectId, input.userId);

  return prisma.task.create({
    data: {
      title: input.title,
      description: input.description,
      status: input.status ?? "TODO",
      priority: input.priority ?? "MEDIUM",
      dueDate: input.dueDate ? new Date(input.dueDate) : null,
      projectId: input.projectId,
      assignedTo: input.assignedTo
    }
  });
};

export const updateTask = async (
  taskId: string,
  userId: string,
  input: {
    title?: string;
    description?: string;
    status?: TaskStatus;
    priority?: Priority;
    dueDate?: string;
    assignedTo?: string;
  }
) => {
  const task = await prisma.task.findUnique({ where: { id: taskId } });

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  await ensureProjectMembership(task.projectId, userId);

  return prisma.task.update({
    where: { id: taskId },
    data: {
      title: input.title,
      description: input.description,
      status: input.status,
      priority: input.priority,
      dueDate: input.dueDate ? new Date(input.dueDate) : undefined,
      assignedTo: input.assignedTo
    }
  });
};

export const getTasksByProject = async (projectId: string, userId: string) => {
  await ensureProjectMembership(projectId, userId);

  return prisma.task.findMany({
    where: { projectId },
    include: { assignee: true },
    orderBy: [{ status: "asc" }, { updatedAt: "desc" }]
  });
};
