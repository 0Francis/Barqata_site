# BARQATA Database Documentation

## Overview

BARQATA uses PostgreSQL via Supabase with Prisma ORM for type-safe database access.

## Schema Highlights

### Core Models

| Model | Purpose | Key Fields |
|-------|---------|------------|
| `User` | Authentication & roles | `email`, `password`, `role` |
| `Profile` | Farmer/admin details | `name`, `farmName`, `farmSize` |
| `Sensor` | IoT devices | `type`, `status`, `farmerId` |
| `SensorReading` | Time-series data | `temperature`, `humidity`, `soilMoisture` |
| `Hub` | Sensor gateways | `name`, `location`, `status` |
| `Payment` | Billing records | `amount`, `status`, `dueDate` |
| `RefreshToken` | JWT rotation | `tokenHash`, `expiresAt`, `revoked` |
| `Cache` | Ephemeral data | `key`, `value`, `expiresAt` |

### Indexes

```sql
-- Automatically created by Prisma
@@index([userId])        -- RefreshToken
@@index([expiresAt])     -- RefreshToken, Cache
@@index([tokenHash])     -- RefreshToken
@@index([key])           -- Cache
```

## Migrations

### Run Migrations (Development)

```bash
cd backend
npx prisma migrate dev --name <migration-name>
```

### Deploy Migrations (Production)

```bash
cd backend
npx prisma migrate deploy
```

### Reset Database (Development Only)

```bash
cd backend
npx prisma migrate reset
```

### Generate Prisma Client

```bash
cd backend
npx prisma generate
```

## Cache Table Migration

If upgrading from an older version without the Cache table:

```sql
-- Run via Supabase SQL Editor or psql
CREATE TABLE IF NOT EXISTS cache (
  id TEXT PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  last_accessed_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cache_expires ON cache (expires_at);
CREATE INDEX IF NOT EXISTS idx_cache_key ON cache (key);
```

## RefreshToken Table Migration

```sql
CREATE TABLE IF NOT EXISTS refresh_tokens (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL,
  device_info TEXT,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  revoked BOOLEAN DEFAULT FALSE
);

CREATE INDEX IF NOT EXISTS idx_refresh_tokens_user ON refresh_tokens (user_id);
CREATE INDEX IF NOT EXISTS idx_refresh_tokens_expires ON refresh_tokens (expires_at);
CREATE INDEX IF NOT EXISTS idx_refresh_tokens_hash ON refresh_tokens (token_hash);
```

## Connection Pooling

### Supabase Configuration

- **Pooled URL** (port 6543): Use for application connections
- **Direct URL** (port 5432): Use for migrations only

```env
DATABASE_URL="postgresql://...@pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://...@pooler.supabase.com:5432/postgres"
```

### Prisma Settings

```prisma
datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}
```

## Maintenance

### VACUUM/ANALYZE

Supabase runs auto-vacuum, but for manual maintenance:

```sql
-- Analyze table statistics (safe to run anytime)
ANALYZE sensor_readings;
ANALYZE cache;
ANALYZE refresh_tokens;

-- Vacuum to reclaim space (run during low traffic)
VACUUM (VERBOSE) cache;
VACUUM (VERBOSE) refresh_tokens;
```

### Cache Cleanup

Expired cache entries are cleaned via scheduled task:

```bash
# Call cleanup endpoint
curl -X POST https://your-api/api/tasks/clean-cache \
  -H "Authorization: Bearer $CRON_SECRET"
```

### Token Cleanup

Expired/revoked refresh tokens are cleaned similarly:

```bash
curl -X POST https://your-api/api/tasks/clean-tokens \
  -H "Authorization: Bearer $CRON_SECRET"
```

## Slow Query Analysis

### Enable Query Logging (Development)

```typescript
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});
```

### Explain Queries

```sql
EXPLAIN ANALYZE SELECT * FROM sensor_readings 
WHERE sensor_id = 'xxx' 
ORDER BY timestamp DESC 
LIMIT 100;
```

## Backup & Recovery

Supabase provides automatic daily backups. For manual backup:

```bash
# Via Supabase CLI
supabase db dump -f backup.sql

# Restore
supabase db restore backup.sql
```

## Connection Limits

| Plan | Max Connections |
|------|-----------------|
| Free | 60 |
| Pro | 200 |
| Team | 500 |

Use connection pooling to stay within limits in serverless environments.
