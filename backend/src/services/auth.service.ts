import { Role } from "@prisma/client";
import bcrypt from "bcrypt";
import { prisma } from "../config/db";
import { ApiError } from "../utils/api-error";
import { signToken } from "../utils/jwt";

export const register = async (input: {
  name: string;
  email: string;
  password: string;
  role?: Role;
  walletAddress?: string;
}) => {
  const existingUser = await prisma.user.findUnique({ where: { email: input.email } });

  if (existingUser) {
    throw new ApiError(409, "Email already registered");
  }

  const passwordHash = await bcrypt.hash(input.password, 12);

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      passwordHash,
      role: input.role ?? "MEMBER",
      walletAddress: input.walletAddress
    }
  });

  const token = signToken({ userId: user.id, role: user.role, email: user.email });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      walletAddress: user.walletAddress
    }
  };
};

export const login = async (input: { email: string; password: string }) => {
  const user = await prisma.user.findUnique({ where: { email: input.email } });

  if (!user) {
    throw new ApiError(401, "Invalid credentials");
  }

  const isValidPassword = await bcrypt.compare(input.password, user.passwordHash);

  if (!isValidPassword) {
    throw new ApiError(401, "Invalid credentials");
  }

  const token = signToken({ userId: user.id, role: user.role, email: user.email });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      walletAddress: user.walletAddress
    }
  };
};
