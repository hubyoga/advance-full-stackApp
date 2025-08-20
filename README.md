# Advanced Fullstack App (Spring Boot + React + PostgreSQL + JWT)

## Features
- JWT Authentication (login/register)
- Role support (USER/ADMIN)
- Project & Task CRUD
- React + Vite frontend with protected routes
- Docker Compose for full stack

## Quick start (Docker)
```bash
docker compose up --build
```
- Frontend: http://localhost:5173
- Backend: http://localhost:8080
- DB: localhost:5432 (postgres/postgres)

## Local dev
- Start Postgres or edit `backend/src/main/resources/application.properties`.
- Run backend: `mvn -q -DskipTests -f backend/pom.xml spring-boot:run`
- Run frontend: `cd frontend && npm install && npm run dev`

## Default login
- `admin@example.com` / `admin123`

## Push to GitHub
```bash
git init
git add .
git commit -m "feat: advanced fullstack app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/advanced-fullstack-app.git
git push -u origin main
```
