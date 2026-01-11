# Admin Explorer - Backend

This is the backend service for the Admin Explorer application, built with **Bun**, **ElysiaJS**, and **Prisma ORM**.

## Tech Stack

- **Runtime**: Bun
- **Framework**: ElysiaJS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Architecture**: Clean Architecture (Domain, Application, Infrastructure layers)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (v1.0+)
- PostgreSQL Database

### Installation

1. Install dependencies:
   ```bash
   bun install
   ```

2. Configure environment variables:
   Copy `.env` (or create one) and set your `DATABASE_URL`.

   ```bash
   DATABASE_URL="postgresql://user:password@localhost:5433/explorer_db?schema=public"
   ```

3. Database Migration & Seeding:
   ```bash
   # Push schema to database
   bun x prisma db push

   # Seed initial data
   bun x prisma db seed
   ```

### Running the App

- **Development Mode**:
  ```bash
  bun run dev
  ```
  Server will start at `http://localhost:3000`.

- **Production Mode**:
  ```bash
  bun run src/index.ts
  ```

### Testing

Run unit tests:
```bash
bun test
```
