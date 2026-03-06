# TaskSphere - Scalable Cross-Platform SaaS Collaboration System

TaskSphere is a monorepo project with:
- A backend API for authentication, project/task management, analytics, GraphQL, and real-time comments
- A React Native Expo mobile app for Android/iOS
- An optional Solidity reward token module

## Repository Structure

- `backend/` - Express + TypeScript + Prisma + PostgreSQL + Redis + GraphQL + Socket.IO
- `mobile-app/` - React Native Expo + TypeScript
- `smart-contract/` - Hardhat + Solidity (ERC20 reward token)
- `docs/` - Architecture, API, and publishing notes

## Implemented Features

- JWT-based authentication (`register`, `login`)
- Role model (`ADMIN`, `MEMBER`)
- Project creation, listing, detail fetch, and update
- Task creation, update, and list by project
- Project analytics (completion rate, done/in-progress counts, leaderboard)
- GraphQL endpoint for project/task query
- Real-time comments using Socket.IO (`project:join`, `comment:create`, `comment:new`, `comment:typing`)
- Mobile screens: auth, dashboard, project workspace

## Tech Stack

- Backend: Node.js, Express, TypeScript, Prisma, PostgreSQL, Redis, GraphQL, Socket.IO, Zod
- Mobile: Expo, React Native, TypeScript, React Navigation, Zustand, Axios, SecureStore
- Smart Contract: Solidity, Hardhat, OpenZeppelin

## Setup and Run

### 1. Backend

```bash
cd backend
cp .env.example .env
docker compose up -d
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

Backend default URL: `http://localhost:4000`

Health check:
```bash
GET http://localhost:4000/health
```

### 2. Mobile App

```bash
cd mobile-app
cp .env.example .env
npm install
npx expo start --clear
```

For physical devices, set `EXPO_PUBLIC_API_BASE_URL` to your machine LAN IP in `.env`.

### 3. Smart Contract (Optional)

```bash
cd smart-contract
npm install
npm run compile
npm run test
```

## Environment Variables

### Backend (`backend/.env`)

- `PORT`
- `DATABASE_URL`
- `REDIS_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CORS_ORIGIN`

Template available in `backend/.env.example`.

### Mobile (`mobile-app/.env`)

- `EXPO_PUBLIC_API_BASE_URL`

Template available in `mobile-app/.env.example`.

## REST API

Base URL: `http://localhost:4000`

Auth:
- `POST /api/auth/register`
- `POST /api/auth/login`

Projects (auth required):
- `POST /api/projects`
- `GET /api/projects`
- `GET /api/projects/:id`
- `PUT /api/projects/:id`

Tasks (auth required):
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `GET /api/tasks/project/:projectId`

Analytics (auth required):
- `GET /api/analytics/project/:id`

## GraphQL

Endpoint: `POST /graphql`

Example query:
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

## Real-Time Events (Socket.IO)

Client emits:
- `project:join` with `projectId`
- `comment:create` with `{ projectId, userId, text }`
- `comment:typing` with `{ projectId, userName }`

Server emits:
- `comment:new`
- `comment:typing`

## Available Scripts

Backend:
- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run test`
- `npm run prisma:generate`
- `npm run prisma:migrate`

Mobile:
- `npm start`
- `npm run android`
- `npm run ios`

Smart Contract:
- `npm run compile`
- `npm run test`
- `npm run deploy:local`
