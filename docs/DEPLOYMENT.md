# BARQATA Deployment Guide

## Architecture Overview

| Component | Platform | Purpose |
|-----------|----------|---------|
| Frontend | Vercel | React SPA hosting |
| Backend | Railway/Render | Fastify API server |
| Database | Supabase | PostgreSQL + Auth |

## Prerequisites

- Node.js 18+
- npm or yarn
- Vercel CLI: `npm i -g vercel`
- Railway CLI: `npm i -g @railway/cli` (optional)

## Environment Variables

### Backend (Production)

```env
NODE_ENV=production
PORT=3001
DATABASE_URL=postgresql://...@pooler.supabase.com:6543/postgres?pgbouncer=true
DIRECT_URL=postgresql://...@pooler.supabase.com:5432/postgres
SUPABASE_URL=https://[project].supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-key
JWT_SECRET=your-production-jwt-secret-min-32-chars
JWT_ACCESS_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
FRONTEND_URL=https://your-frontend.vercel.app
CRON_SECRET=your-cron-secret
```

### Frontend (Vercel)

```env
VITE_API_URL=https://your-backend.railway.app/api
VITE_SUPABASE_URL=https://[project].supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## Frontend Deployment (Vercel)

### Option 1: Vercel CLI

```bash
cd frontend
vercel --prod
```

### Option 2: Git Integration

1. Connect repo to Vercel
2. Set root directory: `frontend`
3. Framework: Vite
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add environment variables

### Vercel Configuration

The `vercel.json` in repo root handles:
- SPA routing (rewrites to index.html)
- Asset caching (1 year for /assets/)
- Security headers

## Backend Deployment

### Option A: Railway

```bash
cd backend
railway login
railway init
railway up
```

**Railway Settings:**
- Build: `npm run build`
- Start: `npm start`
- Add all env vars in dashboard

### Option B: Render

1. Create Web Service
2. Connect GitHub repo
3. Root directory: `backend`
4. Build: `npm install && npm run build`
   5. Start: `npm start`
6. Add environment variables

### Option C: Vercel Serverless (Not Recommended)

Fastify on Vercel serverless has cold start issues. Use Railway/Render for backend.

## Database Setup

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Copy connection strings from Settings > Database

### 2. Run Migrations

```bash
cd backend
npx prisma migrate deploy
```

### 3. Seed Data (Optional)

```bash
npx prisma db seed
```

## Build Commands

### Local Build Test

```bash
# Root directory
npm run build

# Or separately
cd frontend && npm run build
cd backend && npm run build
```

### Verify Build

```bash
# Frontend - check dist folder exists
ls frontend/dist

# Backend - check dist folder exists
ls backend/dist
```

## Post-Deployment Checklist

- [ ] Frontend loads at production URL
- [ ] API health check: `GET /health` returns 200
- [ ] Database connected (check health response)
- [ ] Login/register works
- [ ] Protected routes require auth
- [ ] CORS configured for frontend domain

## Scheduled Tasks

### GitHub Actions Cron

Create `.github/workflows/cron-cleanup.yml`:

```yaml
name: Cleanup Tasks
on:
  schedule:
    - cron: '*/15 * * * *'  # Every 15 minutes
jobs:
  cleanup:
    runs-on: ubuntu-latest
    steps:
      - name: Clean cache
        run: |
          curl -X POST ${{ secrets.API_URL }}/api/tasks/clean-cache \
            -H "x-cron-secret: ${{ secrets.CRON_SECRET }}"
      - name: Clean tokens
        run: |
          curl -X POST ${{ secrets.API_URL }}/api/tasks/clean-tokens \
            -H "x-cron-secret: ${{ secrets.CRON_SECRET }}"
```

## Rollback Procedure

### Frontend (Vercel)

1. Go to Vercel dashboard
2. Select project > Deployments
3. Find previous working deployment
4. Click "..." > "Promote to Production"

### Backend (Railway)

```bash
railway rollback
```

### Database

```bash
# Revert last migration
cd backend
npx prisma migrate resolve --rolled-back <migration-name>
```

## Monitoring

### Health Endpoints

- `GET /health` - API + DB status
- `GET /api/tasks/cache-stats` - Cache metrics (requires CRON_SECRET)

### Recommended Services

- **Uptime**: UptimeRobot, Pingdom
- **Errors**: Sentry
- **Logs**: Logflare, Papertrail

## Troubleshooting

### Build Fails

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Database Connection Issues

1. Check DATABASE_URL format
2. Verify IP allowlist in Supabase
3. Use pooled connection (port 6543)

### CORS Errors

Ensure `FRONTEND_URL` matches your Vercel domain exactly.
