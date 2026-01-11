# Windows Explorer-like Project

A web application that mimics the Windows Explorer interface, built with modern technologies.

## 🛠 Tech Stack

- **Runtime**: [Bun](https://bun.sh/)
- **Backend**: [ElysiaJS](https://elysiajs.com/)
- **Frontend**: [Vue 3](https://vuejs.org/) + Vite
- **Database**: PostgreSQL
- **ORM**: [Prisma](https://www.prisma.io/)

## 📋 Prerequisites

- [Bun](https://bun.sh/) (latest version)
- PostgreSQL Database

## 🚀 Installation & How to Run

### 1. Setup Backend

Navigate to the backend directory:

```bash
cd packages/backend
```

Install dependencies:

```bash
bun install
```

Environment Configuration:
Create a `.env` file inside `packages/backend` and add your database URL:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/explorer_db?schema=public"
```

Setup Database:

```bash
# Push schema to database
bun x prisma db push

# Seed initial data (Root folder and subfolders)
bun x prisma db seed
```

Run Backend:

```bash
bun run dev
```

The server will run at `http://localhost:3000`.

### 2. Setup Frontend

Open a new terminal and navigate to the frontend directory:

```bash
cd packages/frontend
```

Install dependencies:

```bash
bun install
```

Run Frontend:

```bash
bun run dev
```

The application will run (usually at `http://localhost:5173`).

### 3. Running with Docker 🐳

If you prefer using Docker, you don't need to install Bun or PostgreSQL manually.

Ensure Docker and Docker Compose are installed.

1.  Create a `.env` file in the project root directory (next to `docker-compose.yml`). You can copy this basic configuration:

    ```env
    POSTGRES_USER=user
    POSTGRES_PASSWORD=password
    POSTGRES_DB=explorer_db
    DATABASE_URL="postgresql://user:password@postgres:5432/explorer_db?schema=public"
    VITE_API_URL="http://localhost:3000"
    ```

2.  Run the following command in the project root directory:

    ```bash
    docker-compose up --build
    ```

3.  Docker will:

    - Create a PostgreSQL database container.
    - Build and run the Backend (including automatic schema push and data seeding).
    - Build and run the Frontend.

4.  Access the application at:
    - Frontend: `http://localhost:5173`
    - Backend API: `http://localhost:3000`

## ✨ Features

- **Folder Tree**: Navigate between folders using a hierarchical tree view.
- **Search**: Search for folders by name using the search bar.
- **Dark Mode**: A modern, eye-friendly dark theme interface.
- **Split Pane**: Responsive layout with Sidebar and Main Content area.
