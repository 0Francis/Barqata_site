# BARQATA Architecture Documentation

## System Overview

BARQATA is a full-stack smart farming platform with real-time sensor monitoring, data analytics, and farm management tools.

## Technology Stack

### Frontend
- **React 18** with hooks
- **TypeScript** for type safety
- **Vite** for fast builds
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Recharts** for data visualization
- **Lucide React** for icons
- **PWA** capabilities

### Backend
- **Fastify** high-performance framework
- **TypeScript** for type safety
- **Prisma** ORM for PostgreSQL
- **JWT** with access/refresh token rotation
- **bcryptjs** for password hashing
- **Zod** for validation

### Infrastructure
- **Supabase** - PostgreSQL hosting (recommended)
- **Vercel** - Frontend hosting
- **Railway/Render** - Backend hosting

## Architecture Patterns

```
Request → Routes → Controllers → Services → Repositories → Database
                      ↓
              Rate Limiting
                      ↓
              Authentication
```

### Frontend Architecture
- Component-based UI
- Custom hooks for business logic
- Service layer for API calls
- Context API for auth state

## API surface

The backend is organized into route modules mounted under:

- `/api/auth`
- `/api/sensors`
- `/api/farmers`
- `/api/admin`
- `/api/reports`
- `/api/cold-storage`
- `/api/contact`
- `/api/tasks`

## Rate Limiting

| Endpoint Type | Limit | Window |
|---------------|-------|--------|
| Auth | 10 req | 1 min |
| API | 100 req | 1 min |
| Strict | 5 req | 1 min |

In-memory rate limiting is used (with optional Redis later).

## Database Schema

### Core Tables
- `users` - Authentication
- `profiles` - User details
- `sensors` - IoT devices
- `sensor_readings` - Time-series data
- `hubs` - Sensor gateways
- `payments` - Billing
- `refresh_tokens` - JWT rotation
- `cache` - Ephemeral data
- `audit_logs` - Activity tracking

### Key Indexes
- `refresh_tokens(userId, expiresAt, tokenHash)`
- `cache(expiresAt, key)`
- `sensor_readings(sensorId, timestamp)`

## Security

- JWT with rotation
- Rate limiting on auth endpoints
- Helmet security headers (enabled outside development)
- CORS configuration
- Input validation (Zod)
- SQL injection prevention (Prisma)
- Password hashing (bcrypt, 12 rounds)

## File Structure

```
Barqata_Mvp/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── routes/         # API endpoints
│   │   ├── services/       # Business logic
│   │   ├── repositories/   # Database access
│   │   ├── middleware/     # Auth, validation
│   │   └── utils/          # Helpers, error handler
│   └── prisma/schema.prisma
├── frontend/
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/          # Route pages
│   │   ├── services/       # API client
│   │   └── hooks/          # Custom hooks
└── PROGRESS.md 
```

## New Features (MVP 0.1)

### Live Sensor Simulation
- `useSensorSimulation` hook generates realistic sensor readings every 5 seconds
- Threshold-based alerts for temperature, humidity, soil moisture, battery
- Alerts auto-clear when readings return to normal parameters

### Live Charts
- `LiveSensorChart` component accumulates readings over time
- Real-time updates with animated indicators
- Threshold reference lines for warning/critical levels

### Cold Storage Service
- Tier-based pricing (Pilot: KES 3/kg/day, Growth: KES 2.5, Anchor: KES 2)
- Product type support (Vegetables, Fruits, Dairy, Meat, Fish)
- Booking management with status tracking

### User Profile Reports
- Sample user extraction from database
- Comprehensive stats: sensors, readings, cold storage
- 30-day sensor report with daily averages

## To Restore After Demo

1. Set `DEMO_MODE = false` in `ProtectedRoute.tsx`
2. Uncomment `useAuth` imports and usage in `Home.tsx`, `Navbar.tsx`
3. Remove mock user fallbacks from `FarmerDashboard.tsx` and `AdminDashboard.tsx`
4. Remove direct demo routes from `App.tsx`

## Contact

All contact forms and support requests are sent to: **isackfardosa4@gmail.com**