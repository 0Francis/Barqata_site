# BARQATA - Smart Farming Platform

BARQATA is a full-stack smart farming platform built with React, TypeScript, Fastify, and Prisma. It provides solar-powered IoT sensor monitoring for smallholder farmers in arid and semi-arid regions of Kenya.

## Project Summary

### What This Demo Does
This MVP demonstrates the core capabilities of the BARQATA platform:

1. **Live Sensor Simulation** - Real-time sensor data visualization with simulated readings that update every 5 seconds, showing temperature, humidity, soil moisture, and battery levels.

2. **Smart Alerts** - Threshold-based alerts that appear when sensor readings exceed normal parameters (e.g., temperature > 35°C) and automatically clear when readings return to normal.

3. **User Profile Reports** - Comprehensive farmer profiles extracted from the database showing sensor stats, usage patterns, and cold storage bookings.

4. **Cold Storage Service** - Tier-based cold storage booking system (Pilot, Growth, Anchor) with pricing calculator and booking management.

5. **Interactive Dashboard** - Quick action buttons for adding sensors, viewing reports, booking cold storage, accessing settings, and contacting support.

### What It Does in Production
In a live deployment with physical sensors:

1. **Real Sensor Data** - IoT sensors transmit actual environmental data via LoRaWAN/cellular to the cloud backend.

2. **Predictive Analytics** - Machine learning models analyze historical data to predict crop yields, optimal irrigation schedules, and pest/disease outbreaks.

3. **SMS/Push Alerts** - Critical alerts sent via SMS to farmers without smartphones, push notifications for app users.

4. **Cold Chain Integration** - Real-time temperature monitoring of cold storage facilities with automated alerts for temperature excursions.

5. **Payment Integration** - M-Pesa integration for subscription payments and cold storage fees.

6. **Offline-First PWA** - Progressive Web App that works offline and syncs when connectivity is restored.

## Features

- **Real-time sensor monitoring** with live updating charts
- **Smart alert system** with auto-clearing when readings normalize
- **Cold storage booking** with tier-based pricing
- **User profile reports** with usage analytics
- **Data analytics and visualization** using Recharts
- **Farm management tools** for sensor and hub management
- **JWT authentication** with token rotation
- **Rate limiting and caching** for performance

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