import { Role } from "@prisma/client";
import { prisma } from "../config/db";
import { ApiError } from "../utils/api-error";

export const createProject = async (input: {
  title: string;
  description: string;
  ownerId: string;
  memberIds?: string[];
}) => {
  return prisma.project.create({
    data: {
      title: input.title,
      description: input.description,
      ownerId: input.ownerId,
      members: {
        create: [
          { userId: input.ownerId, role: "ADMIN" },
          ...(input.memberIds ?? []).map((memberId) => ({ userId: memberId, role: "MEMBER" as Role }))
        ]
      }
    },
    include: {
      members: { include: { user: true } }
    }
  });
};

export const getProjectById = async (projectId: string, userId: string) => {
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      members: {
        some: { userId }
      }
    },
    include: {
      owner: true,
      members: { include: { user: true } },
      tasks: true,
      comments: { include: { user: true }, orderBy: { createdAt: "desc" }, take: 20 }
    }
  });

  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  return project;
};

export const listProjectsForUser = async (userId: string) => {
  return prisma.project.findMany({
    where: { members: { some: { userId } } },
    include: { tasks: true },
    orderBy: { updatedAt: "desc" }
  });
};

export const updateProject = async (
  projectId: string,
  userId: string,
  input: { title?: string; description?: string }
) => {
  const membership = await prisma.projectMember.findFirst({
    where: { projectId, userId, role: "ADMIN" }
  });

  if (!membership) {
    throw new ApiError(403, "Only project admins can update project details");
  }

  return prisma.project.update({
    where: { id: projectId },
    data: {
      title: input.title,
      description: input.description
    }
  });
};
