# API Documentation

## Auth

### POST /api/auth/register

Request body:

```json
{
  "name": "Demo Admin",
  "email": "admin@tasksphere.dev",
  "password": "password123",
  "role": "ADMIN"
}
```

### POST /api/auth/login

Request body:

```json
{
  "email": "admin@tasksphere.dev",
  "password": "password123"
}
```

## Projects

### POST /api/projects

Headers: `Authorization: Bearer <token>`

```json
{
  "title": "Mobile Sprint",
  "description": "Cross-platform sprint project"
}
```

### GET /api/projects

Returns projects for authenticated user.

## Tasks

### POST /api/tasks

```json
{
  "title": "Build Analytics API",
  "description": "Create endpoint and mobile cards",
  "projectId": "<projectId>",
  "priority": "HIGH"
}
```

### PUT /api/tasks/:id

```json
{
  "status": "DONE"
}
```

### GET /api/tasks/project/:projectId

Lists project tasks.

## Analytics

### GET /api/analytics/project/:id

Returns completion rate + leaderboard.

## GraphQL

Endpoint: `POST /graphql`

Use bearer token in headers.
