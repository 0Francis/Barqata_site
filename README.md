<div align="center">

# 🌱 BARQATA

### Solar-Powered Smart Farming Platform for Kenya

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Fastify](https://img.shields.io/badge/Fastify-4.0-000000?logo=fastify&logoColor=white)](https://www.fastify.io/)
[![Prisma](https://img.shields.io/badge/Prisma-5.0-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)

<p align="center">
  <strong>Empowering smallholder farmers in arid and semi-arid regions with real-time IoT sensor monitoring, smart alerts, and cold storage solutions.</strong>
</p>

[Demo](#demo) • [Features](#-features) • [Tech Stack](#-tech-stack) • [Quick Start](#-quick-start) • [API](#-api-endpoints) • [Team](#-team)

---

</div>

## 🎯 About

**BARQATA** is a full-stack smart farming platform designed for smallholder farmers in Kenya's arid and semi-arid lands (ASALs). Our solar-powered IoT sensors monitor critical environmental conditions, helping farmers make data-driven decisions to improve crop yields and reduce post-harvest losses.

<div align="center">

| 🌡️ Temperature | 💧 Soil Moisture | 💨 Humidity | 🔋 Battery |
|:---:|:---:|:---:|:---:|
| Real-time monitoring | Irrigation alerts | Climate tracking | Solar-powered |

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 📊 Live Sensor Dashboard
- Real-time data visualization
- Live updating charts (5-second intervals)
- Multi-parameter sensor support
- Battery level monitoring

</td>
<td width="50%">

### 🚨 Smart Alert System
- Threshold-based notifications
- Auto-clearing when normalized
- Critical/warning levels
- Offline detection

</td>
</tr>
<tr>
<td width="50%">

### ❄️ Cold Storage Service
- Tier-based pricing (Pilot, Growth, Anchor)
- Product type support
- Booking management
- Cost calculator

</td>
<td width="50%">

### 📈 Analytics & Reports
- 30-day sensor summaries
- Daily averages
- CSV export
- User profile reports

</td>
</tr>
</table>

---

## 🛠️ Tech Stack

<div align="center">

### Frontend
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

### Backend
![Fastify](https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

### Infrastructure
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white)

</div>

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- PostgreSQL (via Supabase)

### Installation

```bash
# Clone the repository
git clone https://github.com/0Francis/Barqata_Mvp.git
cd Barqata_Mvp

# Install dependencies
npm install
cd frontend && npm install
cd ../backend && npm install

# Configure environment
cp .env.example .env
# Edit .env with your credentials

# Generate Prisma client
cd backend && npx prisma generate

# Run database migrations
npx prisma migrate dev

# Start development servers
cd .. && npm run dev
```

### Development URLs

| Service | URL |
|---------|-----|
| 🌐 Frontend | http://localhost:3000 |
| 🔧 Backend API | http://localhost:3001 |
| ❤️ Health Check | http://localhost:3001/health |

---

## 📁 Project Structure

```
Barqata_Mvp/
├── 📂 frontend/                 # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/          # UI components
│   │   │   ├── charts/          # LiveSensorChart, SensorChart
│   │   │   ├── modals/          # AddSensor, Reports, ColdStorage
│   │   │   └── ui/              # Button, Card, Modal, AlertBanner
│   │   ├── hooks/               # useSensors, useSensorSimulation
│   │   ├── pages/               # Dashboard, Sensors, Contact
│   │   └── services/            # API service layer
│   └── vite.config.ts
│
├── 📂 backend/                  # Fastify + Prisma
│   ├── src/
│   │   ├── controllers/         # Request handlers
│   │   ├── services/            # Business logic
│   │   ├── routes/              # API routes
│   │   └── middleware/          # Auth, rate limiting
│   └── prisma/
│       └── schema.prisma        # Database schema
│
├── 📂 docs/                     # Documentation
└── 📄 vercel.json               # Deployment config
```

---

## 🔌 API Endpoints

<details>
<summary><strong>Authentication</strong></summary>

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/refresh` | Refresh tokens |
| POST | `/api/auth/logout` | User logout |
| GET | `/api/auth/profile` | Get user profile |

</details>

<details>
<summary><strong>Sensors</strong></summary>

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/sensors` | List all sensors |
| POST | `/api/sensors` | Create sensor |
| GET | `/api/sensors/:id` | Get sensor details |
| POST | `/api/sensors/:id/readings` | Add reading |

</details>

<details>
<summary><strong>Cold Storage</strong></summary>

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cold-storage/pricing` | Get tier pricing |
| GET | `/api/cold-storage/products` | Get product types |
| POST | `/api/cold-storage/calculate` | Calculate cost |
| GET/POST | `/api/cold-storage/bookings` | Manage bookings |

</details>

<details>
<summary><strong>Reports</strong></summary>

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reports/sensors` | Sensor report |
| GET | `/api/reports/sensors/export` | Export CSV |
| GET | `/api/reports/sample-user` | Sample user profile |

</details>

---

## 🎮 Demo Mode

This MVP includes a demo mode for investor presentations:

| Feature | Demo Behavior |
|---------|---------------|
| 🔐 Authentication | Bypassed for easy access |
| 📊 Sensor Data | Simulated readings every 5s |
| 👤 User Profile | Sample farmer from database |
| 🚨 Alerts | Auto-generated and auto-cleared |

### To Restore Production Mode

1. Set `DEMO_MODE = false` in `ProtectedRoute.tsx`
2. Uncomment auth checks in `Home.tsx`, `Navbar.tsx`
3. Remove mock user fallbacks from dashboards

---

## 🌍 Production Vision

In a live deployment with physical sensors:

| Feature | Production Implementation |
|---------|---------------------------|
| 📡 Sensors | LoRaWAN/cellular IoT devices |
| 🤖 Analytics | ML-powered predictions |
| 📱 Alerts | SMS + Push notifications |
| 💳 Payments | M-Pesa integration |
| 📶 Offline | PWA with sync |

---

## 👥 Team

<div align="center">

| <img src="https://github.com/0Francis.png" width="80" style="border-radius:50%"> | <img src="https://ui-avatars.com/api/?name=Isack+Fardosa&background=22c55e&color=fff" width="80" style="border-radius:50%"> | <img src="https://ui-avatars.com/api/?name=Angela+Thuo&background=22c55e&color=fff" width="80" style="border-radius:50%"> | <img src="https://ui-avatars.com/api/?name=Angela+Mburu&background=22c55e&color=fff" width="80" style="border-radius:50%"> |
|:---:|:---:|:---:|:---:|
| **Francis Wainaina** | **Isack Fardosa** | **Angela Thuo** | **Angela Mburu** |
| Lead Developer | Project Lead | Developer | Developer |

</div>

---

## 📞 Contact

<div align="center">

📧 **Email:** isackfardosa4@gmail.com

📱 **Phone:** +254 746 253743

</div>

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Made with 💚 for Kenyan Farmers**

<sub>© 2025 BARQATA - Solar-Powered Smart Agriculture</sub>

</div>
