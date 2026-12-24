# AI Design Brief Assistant

## Requirements

- Docker and Docker Compose
- An OpenRouter API key for AI responses

## Run the app

1. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

2. Fill in the values in `.env` (see the table below).
3. Build and start the app:

   ```bash
   docker compose up --build
   ```

   The backend applies database migrations and creates sample users and projects when it starts.

4. Open the app at [http://localhost:5173](http://localhost:5173).

To stop the app, press `Ctrl+C`. To remove the containers, run `docker compose down`. The database data is stored in a Docker volume.

## Login

The seed script creates users with the same password:

- Email: `test@lmesh.eu`
- Password: `password`

This user has no sample project, so create one after logging in. The seeded accounts `john.doe@yopmail.com` and `alena.party@yopmail.com` have sample projects and use the same password.

## Environment variables

Set these values in the root `.env` file. `.env.example` is the template.

| Variable | Required | Description |
| --- | --- | --- |
| `POSTGRES_USER` | Yes | PostgreSQL username |
| `POSTGRES_PASSWORD` | Yes | PostgreSQL password |
| `POSTGRES_DB` | Yes | Database name |
| `DB_PORT` | Yes | Host port for PostgreSQL; the container uses port `5432` |
| `ADA_BACKEND_PORT` | Yes | Host port for the backend; usually `3001` |
| `JWT_SECRET` | Yes | Secret used to sign login tokens; use a long random value (Generate one using `openssl rand -base64 32` or any prefer way) |
| `OPENROUTER_API_KEY` | Yes for AI | Your OpenRouter API key. Without it, AI chat and summaries will not work. |
| `AI_PROVIDER` | Yes | Set to `openrouter` |
| `ADA_FRONTEND_PORT` | No | Host port for the frontend; defaults to `5173` |

Example local values (replace the secrets with your own):

```env
POSTGRES_USER=ada
POSTGRES_PASSWORD=ada-local-password
DB_PORT=5439
POSTGRES_DB=ada
ADA_BACKEND_PORT=3007
JWT_SECRET=replace-with-a-long-random-secret
OPENROUTER_API_KEY=your-openrouter-api-key
AI_PROVIDER=openrouter
ADA_FRONTEND_PORT=5173
```

## API documentation

Swagger is available at [http://localhost:3007/api/docs](http://localhost:3007/api/docs) when `ADA_BACKEND_PORT=3007`. Most API routes require a bearer token; use the login endpoint to get one.

## Notes

- The AI integration currently supports OpenRouter. Although `.env.example` mentions `gemini` as an option, Gemini is not implemented yet.
