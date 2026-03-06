import { prisma } from "../config/db";

export const createGraphQLRoot = (userId: string) => ({
  projects: async () => {
    return prisma.project.findMany({
      where: { members: { some: { userId } } },
      include: { tasks: true }
    });
  },
  project: async ({ id }: { id: string }) => {
    return prisma.project.findFirst({
      where: { id, members: { some: { userId } } },
      include: { tasks: true }
    });
  }
});
