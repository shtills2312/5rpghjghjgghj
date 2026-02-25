# GTA 5 RP Money Cabinet

Production-ready monorepo: NestJS + Prisma + PostgreSQL backend, Next.js frontend.

## Quick start (local)
```bash
cp apps/backend/.env.example apps/backend/.env && cp apps/frontend/.env.example apps/frontend/.env && npm i && npm --workspace @gta5rp/backend run prisma:migrate && npm --workspace @gta5rp/backend run prisma:seed && npm run dev
```

## Quick start (docker)
```bash
docker compose up --build -d && docker compose exec backend npm run prisma:migrate && docker compose exec backend npm run prisma:seed
```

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
