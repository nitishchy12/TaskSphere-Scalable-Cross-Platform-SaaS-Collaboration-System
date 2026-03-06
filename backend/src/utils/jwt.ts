import jwt from "jsonwebtoken";
import { env } from "../config/env";

export const signToken = (payload: { userId: string; role: string; email: string }) => {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, env.JWT_SECRET) as {
    userId: string;
    role: "ADMIN" | "MEMBER";
    email: string;
  };
};
