# Development
npm run dev              # Start both frontend and backend
npm run dev:frontend     # Start frontend only
npm run dev:backend      # Start backend only

# Database
npm run db:generate      # Generate Prisma client
npm run db:migrate       # Run database migrations
npm run db:seed          # Seed database with sample data
npm run db:reset         # Reset database (warning: destructive)
npm run db:studio        # Open Prisma Studio

# Building
npm run build            # Build both frontend and backend
npm run build:frontend   # Build frontend only
npm run build:backend    # Build backend only

# Testing
npm test                 # Run all tests

# Run tests
npm test

# Run tests in watch mode
npm run test:watch


# 🔧 Troubleshooting
# Common Issues
-Database connection errors

Verify Supabase credentials in .env

Check if DATABASE_URL is correctly formatted

-- Prisma client generation fails

Run npx prisma generate manually in backend directory

Check if Prisma schema is valid

- Frontend build errors

Clear node_modules and reinstall: rm -rf node_modules && npm install

Check TypeScript errors with npx tsc --noEmit

- Authentication issues

Verify JWT_SECRET is set in backend .env

Check token expiration and localStorage