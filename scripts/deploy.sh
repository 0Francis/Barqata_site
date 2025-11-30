
**/scripts/deploy.sh**
```bash
#!/bin/bash

# BARQATA Deployment Script
# Usage: ./scripts/deploy.sh [environment]

set -e

ENVIRONMENT=${1:-staging}
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
DEPLOY_LOG="deploy_${ENVIRONMENT}_${TIMESTAMP}.log"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

log() {
    echo -e "${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1" | tee -a "$DEPLOY_LOG"
}

warn() {
    echo -e "${YELLOW}[$(date +'%Y-%m-%d %H:%M:%S')] WARNING:${NC} $1" | tee -a "$DEPLOY_LOG"
}

error() {
    echo -e "${RED}[$(date +'%Y-%m-%d %H:%M:%S')] ERROR:${NC} $1" | tee -a "$DEPLOY_LOG"
    exit 1
}

check_dependencies() {
    log "Checking dependencies..."
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        error "Node.js is not installed"
    fi
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        error "npm is not installed"
    fi
    
    # Check if in correct directory
    if [ ! -f "package.json" ]; then
        error "Please run from project root directory"
    fi
    
    log "✓ All dependencies satisfied"
}

setup_environment() {
    log "Setting up $ENVIRONMENT environment..."
    
    case $ENVIRONMENT in
        production)
            export NODE_ENV=production
            BACKEND_URL="https://api.barqata.com"
            FRONTEND_URL="https://app.barqata.com"
            ;;
        staging)
            export NODE_ENV=staging
            BACKEND_URL="https://staging-api.barqata.com"
            FRONTEND_URL="https://staging-app.barqata.com"
            ;;
        development)
            export NODE_ENV=development
            BACKEND_URL="http://localhost:3001"
            FRONTEND_URL="http://localhost:3000"
            ;;
        *)
            error "Unknown environment: $ENVIRONMENT. Use: production, staging, or development"
            ;;
    esac
    
    log "✓ Environment set to $ENVIRONMENT"
}

install_dependencies() {
    log "Installing dependencies..."
    
    # Root dependencies
    npm install
    
    # Frontend dependencies
    cd frontend
    npm install
    cd ..
    
    # Backend dependencies
    cd backend
    npm install
    cd ..
    
    log "✓ Dependencies installed"
}

run_tests() {
    if [ "$ENVIRONMENT" != "production" ]; then
        log "Skipping tests for $ENVIRONMENT environment"
        return 0
    fi
    
    log "Running tests..."
    
    # Backend tests
    cd backend
    if npm test; then
        log "✓ Backend tests passed"
    else
        error "Backend tests failed"
    fi
    cd ..
    
    # Frontend tests
    cd frontend
    if npm test; then
        log "✓ Frontend tests passed"
    else
        error "Frontend tests failed"
    fi
    cd ..
}

build_applications() {
    log "Building applications..."
    
    # Build backend
    cd backend
    log "Building backend..."
    if npm run build; then
        log "✓ Backend built successfully"
    else
        error "Backend build failed"
    fi
    cd ..
    
    # Build frontend
    cd frontend
    log "Building frontend..."
    
    # Set environment-specific API URL
    export VITE_API_URL="$BACKEND_URL/api"
    
    if npm run build; then
        log "✓ Frontend built successfully"
    else
        error "Frontend build failed"
    fi
    cd ..
}

run_migrations() {
    if [ "$ENVIRONMENT" = "development" ]; then
        log "Skipping migrations for development"
        return 0
    fi
    
    log "Running database migrations..."
    
    cd backend
    
    # Generate Prisma client
    if npx prisma generate; then
        log "✓ Prisma client generated"
    else
        error "Prisma client generation failed"
    fi
    
    # Run migrations
    if npx prisma migrate deploy; then
        log "✓ Database migrations applied"
    else
        error "Database migration failed"
    fi
    
    cd ..
}

deploy_applications() {
    log "Deploying applications..."
    
    case $ENVIRONMENT in
        production|staging)
            deploy_to_cloud
            ;;
        development)
            deploy_development
            ;;
    esac
}

deploy_to_cloud() {
    log "Deploying to cloud environment: $ENVIRONMENT"
    
    # Backend deployment (Railway)
    if command -v railway &> /dev/null; then
        log "Deploying backend to Railway..."
        cd backend
        if railway up; then
            log "✓ Backend deployed to Railway"
        else
            error "Backend deployment failed"
        fi
        cd ..
    else
        warn "Railway CLI not found, skipping backend deployment"
    fi
    
    # Frontend deployment (Vercel)
    if command -v vercel &> /dev/null; then
        log "Deploying frontend to Vercel..."
        cd frontend
        
        if [ "$ENVIRONMENT" = "production" ]; then
            DEPLOY_FLAG="--prod"
        else
            DEPLOY_FLAG=""
        fi
        
        if vercel deploy $DEPLOY_FLAG; then
            log "✓ Frontend deployed to Vercel"
        else
            error "Frontend deployment failed"
        fi
        cd ..
    else
        warn "Vercel CLI not found, skipping frontend deployment"
    fi
}

deploy_development() {
    log "Starting development servers..."
    
    # Start backend in background
    cd backend
    log "Starting backend server..."
    npm run dev &
    BACKEND_PID=$!
    cd ..
    
    # Start frontend
    cd frontend
    log "Starting frontend server..."
    npm run dev
    # Note: This will block until the dev server stops
    cd ..
    
    # Cleanup background process on script exit
    trap "kill $BACKEND_PID 2>/dev/null" EXIT
}

health_check() {
    if [ "$ENVIRONMENT" = "development" ]; then
        log "Skipping health check for development"
        return 0
    fi
    
    log "Performing health check..."
    
    # Wait a bit for deployment to stabilize
    sleep 30
    
    # Check backend health
    if curl -f -s "$BACKEND_URL/health" > /dev/null; then
        log "✓ Backend health check passed"
    else
        error "Backend health check failed"
    fi
    
    # Check frontend availability
    if curl -f -s "$FRONTEND_URL" > /dev/null; then
        log "✓ Frontend health check passed"
    else
        error "Frontend health check failed"
    fi
}

cleanup() {
    log "Cleaning up..."
    # Add any cleanup tasks here
    log "✓ Cleanup completed"
}

main() {
    log "Starting BARQATA deployment to $ENVIRONMENT environment"
    
    check_dependencies
    setup_environment
    install_dependencies
    run_tests
    build_applications
    run_migrations
    deploy_applications
    health_check
    cleanup
    
    log "🎉 Deployment completed successfully!"
    log "Frontend: $FRONTEND_URL"
    log "Backend API: $BACKEND_URL/api"
    log "Deployment log: $DEPLOY_LOG"
}

# Run main function with all output going to log file
main "$@" 2>&1 | tee -a "$DEPLOY_LOG"