# Architecture

## High-Level Flow

Mobile App (Expo React Native)
-> REST + GraphQL API (Express)
-> PostgreSQL (Prisma ORM)
-> Redis (cache/session/event support)
-> Optional Smart Contract (reward layer)

## Backend Design

- Controller-Service split for maintainability
- Centralized error middleware
- Zod validation for request payloads
- Prisma data access and relation modeling
- Socket.IO room-based project events

## Mobile Design

- Zustand auth store with SecureStore token persistence
- Axios API layer with dynamic bearer token
- React Navigation stack-based flow
- Screen modules for auth, dashboard, project workspace

## Security Baseline

- Password hashing (bcrypt)
- JWT token auth
- Role and membership checks
- Input validation with zod
- Helmet and CORS middleware
