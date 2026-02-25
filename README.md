# GTA 5 RP Money Cabinet

Production-ready monorepo: NestJS + Prisma + PostgreSQL backend, Next.js frontend.

## Quick start (local)

### macOS / Linux (bash, zsh)
```bash
cp apps/backend/.env.example apps/backend/.env && cp apps/frontend/.env.example apps/frontend/.env && npm i && npm --workspace @gta5rp/backend run prisma:migrate:dev && npm --workspace @gta5rp/backend run prisma:seed && npm run dev
```

### Windows CMD
```cmd
copy apps\backend\.env.example apps\backend\.env && copy apps\frontend\.env.example apps\frontend\.env && npm i && npm --workspace @gta5rp/backend run prisma:migrate:dev && npm --workspace @gta5rp/backend run prisma:seed && npm run dev
```

### Windows PowerShell
```powershell
Copy-Item apps/backend/.env.example apps/backend/.env; Copy-Item apps/frontend/.env.example apps/frontend/.env; npm i; npm --workspace @gta5rp/backend run prisma:migrate:dev; npm --workspace @gta5rp/backend run prisma:seed; npm run dev
```

## Quick start (docker)

### macOS / Linux (bash, zsh)
```bash
docker compose up --build -d && docker compose exec backend npm run prisma:migrate:dev && docker compose exec backend npm run prisma:seed
```

### Windows CMD
```cmd
docker compose up --build -d && docker compose exec backend npm run prisma:migrate:dev && docker compose exec backend npm run prisma:seed
```

### Windows PowerShell
```powershell
docker compose up --build -d; docker compose exec backend npm run prisma:migrate:dev; docker compose exec backend npm run prisma:seed
```

## If command is not recognized
- `"cp" не является ...` → use `copy` (CMD) or `Copy-Item` (PowerShell), not `cp`.
- `"docker" не является ...` → Docker Desktop is not installed (or CLI is not in PATH). Install Docker Desktop for Windows and reopen terminal.

## URLs
- Frontend: http://localhost:3000
- Backend API: http://localhost:4000/api
- Swagger: http://localhost:4000/api/docs

## Seed admin
- Email: `admin@gta5rp.local`
- Password: `Admin123!`

## Features
- JWT auth (access + refresh cookie)
- RBAC (`USER`, `ADMIN`)
- Characters, transactions, categories, budgets, goals, templates
- Soft delete + restore for transactions
- CSV export/import
- Admin panel endpoints + analytics
- Rate limit auth, helmet, CORS, pino logs
