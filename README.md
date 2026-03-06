# TaskSphere - Scalable Cross-Platform SaaS Collaboration System

TaskSphere is an end-to-end SaaS + mobile platform for team collaboration, task orchestration, analytics, and optional Web3 rewards.

## Monorepo Structure

- `backend/` - Node.js + Express + TypeScript + Prisma + PostgreSQL + Redis + GraphQL + Socket.IO
- `mobile-app/` - React Native Expo + TypeScript (Android and iOS)
- `smart-contract/` - Hardhat + Solidity ERC20 contributor reward module
- `docs/` - API, architecture, and publishing notes

## Core Features

- JWT auth and role-based access (Admin/Member)
- Project and task lifecycle management
- Real-time collaboration via comments and typing events
- Analytics endpoint with completion and leaderboard metrics
- GraphQL query support for nested project-task data
- Optional on-chain reward distribution for contributors

## Quick Start

## 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

Run infrastructure (Postgres + Redis):

```bash
docker compose up -d
```

Backend starts on `http://localhost:4000`

## 2. Mobile App

```bash
cd mobile-app
cp .env.example .env
npm install
npm start
```

Update `EXPO_PUBLIC_API_BASE_URL` for a physical device (replace localhost with your machine LAN IP).

## 3. Smart Contract (Optional)

```bash
cd smart-contract
npm install
npm run compile
npm run test
```

## REST API Summary

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/projects`
- `GET /api/projects`
- `GET /api/projects/:id`
- `PUT /api/projects/:id`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `GET /api/tasks/project/:projectId`
- `GET /api/analytics/project/:id`
- `POST /graphql` (query projects/project)

## GraphQL Example

```graphql
query {
  projects {
    id
    title
    tasks {
      id
      title
      status
    }
  }
}
```

## Deployment

- Backend: Render/AWS EC2 (Dockerfile ready)
- Database: Neon or Supabase Postgres
- Redis: Upstash or Redis Cloud
- Mobile: Expo EAS build, then Play Internal + TestFlight

## Resume-Ready Description

Built and deployed TaskSphere, a production-oriented cross-platform SaaS collaboration app using React Native Expo, Node.js, TypeScript, PostgreSQL, Redis, GraphQL, and Socket.IO, with JWT-based auth, role-aware workflows, real-time team collaboration, analytics dashboarding, and optional Solidity + Ethers.js reward automation for top contributors.
