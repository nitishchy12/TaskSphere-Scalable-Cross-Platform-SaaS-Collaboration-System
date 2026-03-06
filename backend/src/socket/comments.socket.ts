import { Server, Socket } from "socket.io";
import { prisma } from "../config/db";

export const registerCommentEvents = (io: Server, socket: Socket) => {
  socket.on("project:join", (projectId: string) => {
    socket.join(projectId);
  });

  socket.on(
    "comment:create",
    async (payload: { projectId: string; userId: string; text: string }, callback: (data: unknown) => void) => {
      const comment = await prisma.comment.create({
        data: {
          projectId: payload.projectId,
          userId: payload.userId,
          text: payload.text
        },
        include: { user: true }
      });

      io.to(payload.projectId).emit("comment:new", comment);
      callback({ ok: true, comment });
    }
  );

  socket.on("comment:typing", (payload: { projectId: string; userName: string }) => {
    socket.to(payload.projectId).emit("comment:typing", payload);
  });
};
