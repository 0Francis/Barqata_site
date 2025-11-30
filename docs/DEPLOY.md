# BARQATA Deployment Guide

## Overview

This guide covers deploying BARQATA to various hosting platforms. The application consists of:
- **Frontend**: React SPA (static files)
- **Backend**: Node.js API server
- **Database**: PostgreSQL (Supabase)

## Prerequisites

- Node.js 18+ installed
- Git repository access
- Supabase account for database
- Hosting accounts (Vercel, Railway, etc.)

## Environment Setup

### 1. Production Environment Variables

Create production `.env` files:

**Backend (.env)**
```env
NODE_ENV=production
PORT=3001
JWT_SECRET=your-production-jwt-secret
DATABASE_URL=postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres
SUPABASE_URL=https://[project-ref].supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

### Install Vercel CLI
npm i -g vercel

# Deploy from frontend directory
cd frontend
vercel --prod

Vercel Configuration
Framework: Vite
Build Command: npm run build
Output Directory: dist
Environment Variables: Add all VITE_* variables

### Install Railway CLI
npm i -g @railway/cli

# Deploy from backend directory
cd backend
railway up

Railway Configuration
Build Command: npm run build
Start Command: npm start
Environment Variables: Add all backend env vars

3. Database - Supabase
Use existing Supabase project
Ensure production database URL is set
Configure row-level security as needed