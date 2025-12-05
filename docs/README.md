# BARQATA - Smart Farming Platform

BARQATA is a full-stack smart farming platform built with React, TypeScript, Fastify, and Prisma.

## Features

- Real-time sensor monitoring
- Data analytics and visualization
- Farm management tools
- JWT authentication with token rotation
- Rate limiting and caching

## Quick Start

### Prerequisites

- Node.js 18+
- npm
- PostgreSQL (via Supabase)

### Installation

```bash
# Clone and install
git clone <repository-url>
cd Barqata_Mvp
npm install
cd frontend && npm install
cd ../backend && npm install

# Configure environment
cp .env.example .env
# Edit .env with your credentials

# Generate Prisma client
npm run db:generate

# Run migrations
npm run db:migrate

# Start development servers
npm run dev
```

### Development URLs

- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- API Health: http://localhost:3001/health

## Environment Variables

Copy `.env.example` and configure:

```env
DATABASE_URL=postgresql://...
JWT_SECRET=your-secret-min-32-chars
JWT_ACCESS_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

## Project Structure

```
Barqata_Mvp/
├── frontend/          # React + Vite + Tailwind
├── backend/           # Fastify + Prisma
├── docs/              # Documentation
├── vercel.json        # Vercel config
├── DEPLOYMENT.md      # Deploy guide
├── DB.md              # Database docs
└── ASUNA_SUMMARY.md   # Change log
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login (returns access + refresh tokens)
- `POST /api/auth/register` - Register new user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout (revoke refresh token)
- `GET /api/auth/profile` - Get current user

### Resources
- `GET /api/sensors` - List sensors
- `GET /api/farmers` - List farmers (admin)
- `GET /api/admin/analytics` - Dashboard stats

### Tasks (Cron)
- `POST /api/tasks/clean-cache` - Clean expired cache
- `POST /api/tasks/clean-tokens` - Clean expired tokens

## Build

```bash
# Build both frontend and backend
npm run build

# Build separately
npm run build:frontend
npm run build:backend
```

## Documentation

- [ARCHITECTURE.md](docs/ARCHITECTURE.md) - System design
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deploy instructions
- [DB.md](DB.md) - Database schema and migrations

## Team

- Francis Wainaina
- Isack Fardosa
- Angela Thuo
- Angela Mburu

## License

MIT