# PlaySync – Turf Booking & Player Matchmaking Platform

## Tech Stack
- **Frontend:** React 18, React Router v6, Axios
- **Backend:** Spring Boot 3.2, Spring Security, JWT
- **Database:** MySQL 8

## Quick Start

### 1. Database Setup
```sql
CREATE DATABASE playsync_db;
```
Run `database/schema.sql` to create tables and seed Coimbatore turf data.

### 2. Backend
```bash
cd backend
# Edit src/main/resources/application.properties — set your MySQL password
mvn spring-boot:run
# Runs on http://localhost:8080
```

### 3. Frontend
```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

## Demo Credentials (after seeding)
| Role   | Email               | Password |
|--------|---------------------|----------|
| Player | player@demo.com     | 123456   |
| Admin  | admin@demo.com      | 123456   |

## API Endpoints
| Method | URL                          | Role   | Description              |
|--------|------------------------------|--------|--------------------------|
| POST   | /api/auth/register           | Public | Register new user        |
| POST   | /api/auth/login              | Public | Login and get JWT        |
| GET    | /api/turfs/all               | Public | List all turfs           |
| GET    | /api/turfs/{id}              | Public | Get turf details         |
| POST   | /api/turfs                   | Admin  | Add new turf             |
| PUT    | /api/turfs/{id}              | Admin  | Update turf              |
| DELETE | /api/turfs/{id}              | Admin  | Soft-delete turf         |
| POST   | /api/bookings                | Player | Book a slot              |
| GET    | /api/bookings/my             | Player | Get my bookings          |
| GET    | /api/bookings/all            | Admin  | Get all bookings         |
| PUT    | /api/bookings/{id}/cancel    | Player | Cancel a booking         |
| PUT    | /api/bookings/{id}/status    | Admin  | Approve/reject booking   |
| GET    | /api/otp/all                 | Public | List OTP events          |
| POST   | /api/otp                     | Admin  | Create OTP event         |
| POST   | /api/otp/{id}/join           | Player | Join OTP session         |
| POST   | /api/otp/{id}/leave          | Player | Leave OTP session        |
| PUT    | /api/otp/{id}/close          | Admin  | Close OTP event          |
| GET    | /api/otp/{id}/participants   | Public | View participants        |

## Project Structure
```
playsync/
├── backend/                     # Spring Boot
│   └── src/main/java/com/playsync/
│       ├── model/               # JPA Entities
│       ├── repository/          # Spring Data JPA
│       ├── service/             # Business Logic
│       ├── controller/          # REST Controllers
│       ├── dto/                 # Data Transfer Objects
│       ├── security/            # JWT Filter & Util
│       └── config/              # Security Config
├── frontend/                    # React App
│   └── src/
│       ├── context/             # AuthContext (global state)
│       ├── services/            # Axios API calls
│       ├── components/          # Navbar
│       └── pages/               # All page components
└── database/
    └── schema.sql               # MySQL schema + seed data
```
