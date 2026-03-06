import { TaskStatus } from "@prisma/client";
import { prisma } from "../config/db";

export const getProjectAnalytics = async (projectId: string, userId: string) => {
  const membership = await prisma.projectMember.findUnique({
    where: {
      projectId_userId: { projectId, userId }
    }
  });

  if (!membership) {
    return null;
  }

  const tasks = await prisma.task.findMany({ where: { projectId } });

  const totalTasks = tasks.length;
  const doneTasks = tasks.filter((task) => task.status === TaskStatus.DONE).length;
  const inProgressTasks = tasks.filter((task) => task.status === TaskStatus.IN_PROGRESS).length;
  const completionRate = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const leaderboardRaw = await prisma.task.groupBy({
    by: ["assignedTo"],
    where: {
      projectId,
      status: TaskStatus.DONE,
      assignedTo: { not: null }
    },
    _count: { _all: true }
  });

  const leaderboard = await Promise.all(
    leaderboardRaw.map(async (entry) => {
      if (!entry.assignedTo) {
        return null;
      }
      const user = await prisma.user.findUnique({ where: { id: entry.assignedTo } });
      return {
        userId: entry.assignedTo,
        name: user?.name ?? "Unknown",
        completedTasks: entry._count._all
      };
    })
  );

  return {
    totalTasks,
    doneTasks,
    inProgressTasks,
    completionRate,
    leaderboard: leaderboard.filter(Boolean)
  };
};
