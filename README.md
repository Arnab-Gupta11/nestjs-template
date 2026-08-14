# NestJS Enterprise Template

A production-ready, feature-rich NestJS template designed for scalability, maintainability, and clean architecture.

## 🚀 Features

- **Pnpm Workspace Ready:** Uses `pnpm` for fast, disk-efficient package management.
- **Strict Configuration:** Environment variables validated at startup using `zod`.
- **Database (Prisma v7):** Pre-configured PostgreSQL connection, graceful shutdown, and seed scripts.
- **Caching (Redis):** Integrated `ioredis` with health checks.
- **Logging (Pino):** High-performance JSON structured logging with request correlation IDs.
- **Security:** Helmet, CORS, Compression, Cookie Parser, Rate Limiting (`@nestjs/throttler`), and ValidationPipe.
- **Authentication:** JWT-based authentication (Access & Refresh tokens) and bcrypt password hashing.
- **Modular Storage:** S3 & Local storage abstractions using the Strategy Pattern.
- **Mailing:** Nodemailer module built-in.
- **Health Checks:** Native integration with `@nestjs/terminus`.
- **Docker Ready:** Multi-stage `Dockerfile` and `docker-compose.yml` for dev/prod.
- **CI/CD pipeline:** Pre-configured GitHub Actions workflow.

## 📦 Prerequisites

- Node.js >= 20
- pnpm >= 10
- Docker & Docker Compose (optional but recommended)

## 🛠️ Quick Start

### 1. Install dependencies
```bash
pnpm install
```

### 2. Environment Configuration
Copy the `.env.example` file to create your environment configs:
```bash
cp .env.example .env.development
cp .env.example .env.test
```
*Ensure you update the secrets and database credentials inside the `.env.development` file.*

### 3. Spin up Infrastructure (Database & Cache)
If you have Docker installed, you can easily spin up Postgres and Redis:
```bash
make db-up
```

### 4. Database Setup
```bash
pnpm db:generate
pnpm db:migrate
pnpm db:seed
```

### 5. Start the Application
```bash
# Development mode
pnpm start:dev

# Or use make shortcuts
make dev
```

Your app will be running at `http://localhost:3000`. 
Swagger Documentation is available at `http://localhost:3000/api/docs`.

## 🐳 Docker Deployment

To spin up the entire application along with PostgreSQL and Redis using Docker Compose:

```bash
# Development mode (uses docker-compose.dev.yml)
make dev-docker

# Production mode (uses multi-stage Dockerfile)
make prod
```

## 🧪 Testing

```bash
# Run unit tests
pnpm test

# Run e2e tests
pnpm test:e2e

# Run test coverage
pnpm test:cov
```

## 📂 Architecture Overview

- **`src/config/`**: Centralized configuration and validation logic.
- **`src/lib/`**: Core infrastructure modules (Prisma, Redis, Logger, Mailer, Storage).
- **`src/common/`**: Application-wide code (DTOs, Decorators, Guards, Interceptors, Filters).
- **`src/modules/main/`**: Feature-based Domain modules (Users, Auth, Health).

Enjoy building scalable backend applications! 🚀
