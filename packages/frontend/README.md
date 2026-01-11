# Admin Explorer - Frontend

This is the frontend client for the Admin Explorer application, built with **Vue 3** and **Vite**.

## Tech Stack

- **Framework**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **Language**: TypeScript

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (or Node.js)

### Installation

1. Install dependencies:
   ```bash
   bun install
   ```

2. Environment Configuration:
   Create a `.env` file in this directory if it doesn't exist:
   ```env
   VITE_API_URL="http://localhost:3000"
   ```

### Running the App

- **Development Mode**:
  ```bash
  bun run dev
  ```
  The application will be available at `http://localhost:5173`.

- **Build for Production**:
  ```bash
  bun run build
  ```

## Features

- **Folder Tree View**: Recursive sidebar navigation.
- **Search**: Real-time folder and file search.
- **Split Pane Layout**: Classic explorer-like interface.
