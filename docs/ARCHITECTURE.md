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
- **Supabase** - PostgreSQL + Auth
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

## Authentication Flow

```
1. Login → Access Token (15min) + Refresh Token (7d)
2. Access token in Authorization header
3. Refresh token stored, rotated on use
4. Token hash stored in DB for revocation
```

### Token Rotation
- Access tokens: Short-lived (15 min)
- Refresh tokens: Long-lived (7 days), hashed in DB
- On refresh: New tokens issued, old revoked

## Caching Strategy

### DB-backed Cache
- `cache` table with TTL (`expires_at`)
- Automatic cleanup via scheduled task
- JSON serialization for complex data

### Cleanup Schedule
- Every 15 minutes via cron
- Batch deletion (500 rows/run)
- Logs deleted count and duration

## Rate Limiting

| Endpoint Type | Limit | Window |
|---------------|-------|--------|
| Auth | 10 req | 1 min |
| API | 100 req | 1 min |
| Strict | 5 req | 1 min |

In-memory fallback when Redis unavailable.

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

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register
- `POST /api/auth/refresh` - Refresh tokens
- `POST /api/auth/logout` - Logout
- `GET /api/auth/profile` - Get profile

### Resources
- `GET/POST /api/sensors` - Sensors CRUD
- `GET /api/farmers` - Farmer list (admin)
- `GET /api/admin/analytics` - Dashboard stats

### Tasks
- `POST /api/tasks/clean-cache` - Cache cleanup
- `POST /api/tasks/clean-tokens` - Token cleanup

## Security

- JWT with rotation
- Rate limiting on auth endpoints
- Helmet.js security headers
- CORS configuration
- Input validation (Zod)
- SQL injection prevention (Prisma)
- Password hashing (bcrypt, 12 rounds)

## File Structure

```
Barqata_Mvp/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── contexts/
│   └── vite.config.ts
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── plugins/
│   │   └── middleware/
│   └── prisma/
├── docs/
└── vercel.json
```
To Restore After Demo
Set DEMO_MODE = false in 
ProtectedRoute.tsx
Uncomment useAuth imports and usage in 
Home.tsx
, 
Navbar.tsx
Remove mock user fallbacks from 
FarmerDashboard.tsx
 and 
AdminDashboard.tsx
Remove direct demo routes from 
App.tsx