# Rwanda Real Estate Marketplace

A production-ready, mobile-first real estate marketplace for Rwanda. Built with Rust (Actix Web) and Next.js.

## Tech Stack

- **Backend:** Rust, Actix Web, SQLx (PostgreSQL), JWT, Argon2
- **Frontend:** Next.js (App Router), TailwindCSS, Axios, React Hook Form
- **Database:** PostgreSQL
- **Maps:** OpenStreetMap
- **Containerization:** Docker, Docker Compose

## Features

- **User Roles:** Buyer, Agent, Admin
- **Role-Based Access Control (RBAC)**
- **Property Listings:** House, Land, Apartment, Commercial
- **Advanced Filtering:** By price, district, property type, rent/sale
- **In-app Chat & Social Integration:** WhatsApp, Instagram, Call
- **Featured & Urgent Listings**
- **Mobile-First Responsive Design**

## Getting Started

### Prerequisites

- [Rust](https://www.rust-lang.org/tools/install)
- [Node.js](https://nodejs.org/en/download/) (v18+)
- [Docker](https://www.docker.com/products/docker-desktop/) (for containerized setup)
- [PostgreSQL](https://www.postgresql.org/download/) (if running locally)

### Running with Docker (Recommended)

1. Clone the repository.
2. Create a `.env` file from `.env.example`.
3. Start the stack:
   ```bash
   docker-compose up -d --build
   ```
4. The application will be available at:
   - Frontend: `http://localhost:3000`
   - Backend: `http://localhost:8080`
   - Database: `localhost:5432`

### Manual Setup (Local Development)

#### Backend

1. Navigate to `/server`:
   ```bash
   cd server
   ```
2. Copy `.env.example` to `.env` and configure `DATABASE_URL`.
3. Run migrations with SQLx CLI:
   ```bash
   sqlx db create
   sqlx migrate run
   ```
4. Start the server:
   ```bash
   cargo run
   ```

#### Frontend

1. Navigate to `/client`:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## API Testing

- **Health Check:**
  ```bash
  curl http://localhost:8080/api/health
  ```
- **Registration:**
  ```bash
  curl -X POST http://localhost:8080/api/auth/register \
       -H "Content-Type: application/json" \
       -d '{"name": "Trick", "phone": "0780000000", "password": "securepassword", "role": "agent"}'
  ```
- **Login:**
  ```bash
  curl -X POST http://localhost:8080/api/auth/login \
       -H "Content-Type: application/json" \
       -d '{"phone": "0780000000", "password": "securepassword"}'
  ```

## Project Structure

```
/server        # Rust Backend (Actix Web)
/client        # Next.js Frontend
/docker        # Dockerfiles
/migrations    # SQL Migration files
```
# Moldern
# Moldern
# Moldern
# Moldern
