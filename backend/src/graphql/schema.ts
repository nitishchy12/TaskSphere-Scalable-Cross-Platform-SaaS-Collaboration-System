import { buildSchema } from "graphql";

export const schema = buildSchema(`
  type User {
    id: String!
    name: String!
    email: String!
    role: String!
  }

  type Task {
    id: String!
    title: String!
    description: String!
    status: String!
    priority: String!
    dueDate: String
    assignedTo: String
  }

  type Project {
    id: String!
    title: String!
    description: String!
    ownerId: String!
    tasks: [Task!]!
  }

  type Query {
    projects: [Project!]!
    project(id: String!): Project
  }
`);
