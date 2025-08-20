# Advanced Fullstack App - Backend (Spring Boot + PostgreSQL + JWT)

## Run locally
1. Start Postgres (or `docker compose up -d db`)
2. Update `src/main/resources/application.properties` if needed.
3. Build & run:
   ```bash
   mvn -q -DskipTests spring-boot:run
   ```

### Auth
- `POST /api/auth/register` {email,name,password}
- `POST /api/auth/login` {email,password} -> returns `{token}`
- Use header `Authorization: Bearer <token>` for protected routes.

### Projects
- `GET /api/projects?ownerId=1`
- `POST /api/projects`
- `PUT /api/projects/{id}`
- `DELETE /api/projects/{id}`

### Tasks
- `GET /api/tasks?projectId=1`
- `POST /api/tasks`
- `PUT /api/tasks/{id}`
- `DELETE /api/tasks/{id}`
