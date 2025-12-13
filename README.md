# BARQATA

Solar-powered smart farming MVP for Kenya: real-time (simulated) IoT sensor monitoring, smart alerts, reporting, and cold storage booking.

## Tech stack

- **Frontend**: React + TypeScript + Vite + Tailwind
- **Backend**: Fastify + TypeScript
- **DB**: PostgreSQL (Supabase) via Prisma

## Quick start

### Prerequisites

- Node.js 18+
- npm
- PostgreSQL (recommended via Supabase)

### Install

```bash
npm install
cd frontend && npm install
cd ../backend && npm install
```

### Configure environment

```bash
cp .env.example .env
```

Fill in values in `.env` (see `.env.example`). At minimum you will need a working `DATABASE_URL` and `JWT_SECRET`.

### Database

```bash
npm run db:generate
npm run db:migrate
```

### Run dev servers

```bash
npm run dev
```

### Development URLs

- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- Health: http://localhost:3001/health

## Documentation

- Docs index: [`docs/README.md`](./docs/README.md)
- Architecture: [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)
- Database: [`docs/DB.md`](./docs/DB.md)
- Deployment: [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md)
- UX: [`docs/UX.md`](./docs/UX.md)

## License

MIT
