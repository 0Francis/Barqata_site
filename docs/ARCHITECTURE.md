
**/docs/ARCHITECTURE.md**
```markdown
# BARQATA Architecture Documentation

## System Overview

BARQATA is a full-stack web application for smart farming, built with modern web technologies and following clean architecture principles.

## Technology Stack

### Frontend
- **React 18** - UI library with hooks
- **TypeScript** - Type safety and developer experience
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Recharts** - Data visualization library
- **PWA** - Progressive Web App capabilities

### Backend
- **Fastify** - High-performance web framework
- **TypeScript** - Type safety
- **Prisma** - Modern ORM for PostgreSQL
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Zod** - Schema validation

### Database
- **PostgreSQL** - Primary database (via Supabase)
- **Prisma Migrate** - Database migrations
- **Supabase** - Backend-as-a-Service with PostgreSQL

### Infrastructure
- **Supabase Auth** - Authentication service
- **JWT** - Stateless session management
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers

## Architecture Patterns

### Clean Architecture
The backend follows a clean architecture pattern with clear separation of concerns:

# Request → Routes → Controllers → Services → Repositories → Database


### Frontend Architecture
- **Component-Based** - Reusable UI components
- **Hook-Based State** - Custom hooks for business logic
- **Service Layer** - API communication abstraction
- **Context API** - Global state management (auth)

## Database Design

### Core Entities

#### Users & Authentication
```sql
users (id, email, password, role, created_at, updated_at)
profiles (user_id, name, phone, farm_name, farm_size, location)

### IoT & Sensor Data
sensors (id, name, type, status, location, farmer_id, hub_id)
sensor_readings (id, sensor_id, temperature, humidity, soil_moisture, pH, battery_level, timestamp)
hubs (id, name, location, status, farmer_id)

### Business Logic
payments (id, profile_id, amount, status, description, due_date, paid_at)
audit_logs (id, user_id, action, resource, details, ip_address, user_agent)

Key Relationships
One-to-One: User ↔ Profile
One-to-Many: User → Sensors, User → Audit Logs
One-to-Many: Sensor → Sensor Readings
One-to-Many: Hub → Sensors

API Design
RESTful Principles
Resource-based URLs
HTTP methods for CRUD operations
Consistent error handling
JSON responses with standardized format


Response Format:
{
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

Authentication Flow
User submits credentials to /auth/login

Server validates and returns JWT token

Client stores token and includes in subsequent requests

Protected routes verify token validity

Security Considerations
Authentication & Authorization
JWT tokens with 7-day expiration

Role-based access control (Admin vs Farmer)

Password hashing with bcrypt

Protected API endpoints

Data Protection
Input validation with Zod schemas

SQL injection prevention via Prisma

XSS protection via React's built-in escaping

CORS configuration for frontend domains

Security Headers
Helmet.js for security headers

Content Security Policy (CSP)

HTTPS enforcement in production

Performance Optimizations
Backend
Fastify's high-performance routing

Database indexing on frequently queried fields

Efficient query patterns with Prisma

Response compression

Frontend
Code splitting with React.lazy()

Image optimization

Efficient re-rendering with React.memo()

Debounced search and filtering

Database
Appropriate indexes on foreign keys and timestamps

Query optimization with Prisma's relation loading

Connection pooling via Supabase

Scalability Considerations
Horizontal Scaling
Stateless authentication with JWT

Database connection pooling

CDN for static assets

Microservices-ready architecture

Data Management
Time-series data optimization for sensor readings

Pagination for large datasets

Efficient caching strategies

Database read replicas for analytics

Monitoring & Logging
Backend Logging
Structured logging with timestamps

Error tracking and reporting

Audit trails for sensitive operations

Performance metrics

Frontend Monitoring
Error boundary implementation

User interaction tracking

Performance metrics with Web Vitals

PWA offline capabilities

Deployment Architecture
Development
Local development servers

Hot reload for frontend and backend

Database via Supabase cloud

Production
Frontend: Vercel/Netlify (static hosting)

Backend: Railway/Render (Node.js hosting)

Database: Supabase (managed PostgreSQL)

CDN: For static assets and caching

Future Enhancements
Technical Debt
Implement comprehensive testing suite

Add API rate limiting

Implement real-time updates with WebSockets

Add comprehensive error monitoring

Features
Mobile app with React Native

Advanced analytics with machine learning

IoT device management platform

Multi-tenant architecture for resellers

