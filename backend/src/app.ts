import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { createHandler } from "graphql-http/lib/use/express";
import { env } from "./config/env";
import { requireAuth } from "./middleware/auth";
import { errorHandler } from "./middleware/error-handler";
import { createGraphQLRoot } from "./graphql/resolvers";
import { schema } from "./graphql/schema";
import { analyticsRouter } from "./routes/analytics.routes";
import { authRouter } from "./routes/auth.routes";
import { projectRouter } from "./routes/project.routes";
import { taskRouter } from "./routes/task.routes";
import { verifyToken } from "./utils/jwt";

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN === "*" ? true : env.CORS_ORIGIN.split(",") }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/auth", authRouter);
app.use("/api/projects", requireAuth, projectRouter);
app.use("/api/tasks", requireAuth, taskRouter);
app.use("/api/analytics", requireAuth, analyticsRouter);

app.use(
  "/graphql",
  createHandler({
    schema,
    context: (req) => {
      const authHeader = req.headers.authorization;
      const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
      if (!token) {
        return { userId: "" };
      }
      const decoded = verifyToken(token);
      return { userId: decoded.userId };
    },
    rootValue: {
      projects: (_args: unknown, context: { userId: string }) => createGraphQLRoot(context.userId).projects(),
      project: (args: { id: string }, context: { userId: string }) => createGraphQLRoot(context.userId).project(args)
    }
  })
);

app.use(errorHandler);
