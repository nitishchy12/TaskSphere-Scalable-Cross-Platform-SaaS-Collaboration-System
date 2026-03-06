export type User = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "MEMBER";
  walletAddress?: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
};

export type Task = {
  id: string;
  title: string;
  description: string;
  status: "TODO" | "IN_PROGRESS" | "REVIEW" | "DONE";
  priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  dueDate?: string;
  assignedTo?: string;
};
