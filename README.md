# BARQATA - Smart Farming Platform 🌱

BARQATA is a full-stack smart farming platform built with React, TypeScript, Fastify, and Prisma. It features:
- Real-time sensor monitoring
- Data analytics and visualization
- Farm management tools
- Solar-powered micro enterprise hub

## Project Structure

```
Barqata_Mvp/
├── frontend/                 # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Route components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── services/        # API services
│   │   └── types/           # TypeScript definitions
│   └── public/              # Static assets (logo, images)
├── backend/                  # Fastify + TypeScript + Prisma
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   ├── services/        # Business logic
│   │   ├── repositories/    # Data access layer
│   │   ├── models/          # Domain models
│   │   └── routes/          # API routes
│   └── prisma/              # Database schema and migrations
├── docs/                    # Documentation
└── scripts/                 # Deployment scripts
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- PostgreSQL database (via Supabase or local)

### Setup Instructions

1. **Clone and install dependencies**
   ```bash
   git clone <repository-url>
   cd Barqata_Mvp
   npm install
   cd frontend && npm install
   cd ../backend && npm install
   ```

2. **Configure environment variables**
   - Create `.env` files in both `frontend` and `backend` as needed.
   - Set up your database connection string in `backend/.env`.

3. **Run the development servers**
   - **Frontend:**
     ```bash
     cd frontend
     npm run dev
     ```
     Visit [http://localhost:5173](http://localhost:5173) to view the app.
   - **Backend:**
     ```bash
     cd backend
     npm run dev
     ```

4. **Database setup**
   - Run migrations:
     ```bash
     cd backend
     npx prisma migrate dev
     ```
   - Seed data (optional):
     ```bash
     npx ts-node prisma/seed.ts
     ```

## 🖥️ Frontend Home Page

The Home page features a modern, solar-powered agriculture theme with:
- Animated hero section
- Stats and features grid
- Farmer testimonials
- CTA and footer

All UI is built with React and Tailwind CSS for a beautiful, responsive experience.

## 🛠️ Backend Features

- Fastify server with modular routes
- Prisma ORM for database access
- Contact form submissions saved to DB
- Admin-only endpoints for viewing submissions
- Authentication middleware

## 📄 Documentation

See the `docs/` folder for architecture, deployment, and UX guides.

## 📝 Scripts

Deployment and dev scripts are in the `scripts/` folder.

---

For questions or contributions, open an issue or pull request!
   cd ../backend && npm install

# Copy environment template
cp .env.example .env

# Generate Prisma client
npm run db:generate

# Run migrations
npm run db:migrate

# Seed database with sample data
npm run db:seed

# Start both frontend and backend
npm run dev

# Or start separately
npm run dev:backend  # Backend on http://localhost:3001
npm run dev:frontend # Frontend on http://localhost:3000


# Database Schema
The application uses PostgreSQL with the following main tables:
users - Authentication and roles
profiles - Farmer and admin profile information
sensors - IoT sensor devices
sensor_readings - Time-series sensor data
hubs - Sensor gateway devices
payments - Subscription and payment records
audit_logs - System activity tracking

# 🔐 Authentication & Authorization
JWT-based authentication with 7-day token expiry
Role-based access control (Admin vs Farmer)
Protected routes with automatic redirects
Password hashing using bcrypt

# Default Admin Accounts
Seeded admin accounts (check .env for password):
francis.wainaina@strathmore.edu
isackfardosa4@gmail.com
angela.thuo@strathmore.edu
angelamburu11@gmail.com

# Sample Farmer Accounts
john.mwangi@example.com (password: farmer123)
7 other sample farmers

# 📊 API Endpoints
# Authentication
POST /api/auth/login - User login
POST /api/auth/register - User registration
GET /api/auth/profile - Get current user profile

# Farmers (Admin only)
GET /api/farmers - List all farmers
GET /api/farmers/:id - Get farmer details

# Sensors
GET /api/sensors - List sensors (farmers see only their own)
GET /api/sensors/:id - Get sensor details with readings
POST /api/sensors - Create new sensor (farmers only)
PUT /api/sensors/:id - Update sensor (farmers only)
POST /api/sensors/:id/readings - Add sensor reading

# Admin
GET /api/admin/analytics - System analytics
GET /api/admin/stats - Detailed system statistics

# 🎨 UI/UX Features
Responsive Design - Mobile-first approach
BARQATA Branding - Green color scheme (#2E7D32)
Real-time Charts - Using Recharts library
Smooth Animations - CSS transitions and keyframes
PWA Ready - Progressive Web App capabilities

# 📱 Mobile Support
The frontend is PWA-ready with:
Service worker for offline functionality
Mobile-responsive design
Touch-friendly interfaces
App-like experience on mobile devices

🚀 Deployment
See DEPLOY.md for detailed deployment instructions to various platforms.

# 🤝 Contributing
Fork the repository
Create a feature branch: git checkout -b feature/amazing-feature
Commit changes: git commit -m 'Add amazing feature'
Push to branch: git push origin feature/amazing-feature
Open a Pull Request

# 📄 License
This project is licensed under the MIT License - see LICENSE file for details.

# 👥 Team
Francis Wainaina
Isack Fardosa
Angela Thuo
Angela Mburu