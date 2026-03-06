import http from "http";
import { Server } from "socket.io";
import { app } from "./app";
import { env } from "./config/env";
import { prisma } from "./config/db";
import { redis } from "./config/redis";
import { registerCommentEvents } from "./socket/comments.socket";

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: env.CORS_ORIGIN === "*" ? "*" : env.CORS_ORIGIN.split(","),
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {
  registerCommentEvents(io, socket);
});

const start = async () => {
  await prisma.$connect();
  await redis.connect();

  server.listen(Number(env.PORT), () => {
    console.log(`TaskSphere backend listening on port ${env.PORT}`);
  });
};

start().catch(async (error) => {
  console.error("Failed to start server", error);
  await prisma.$disconnect();
  process.exit(1);
});
