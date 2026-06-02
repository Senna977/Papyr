# Papyr

Papyr turns bureaucratic documents into plain language, fills missing forms, tracks deadlines, and generates checklists.

## Architecture

This is a lightweight scaffold for the Papyr application.

- **Frontend**: Vite + React + Tailwind CSS
  - Fast dev experience with Vite.
  - Styling with Tailwind CSS for rapid UI development.
  - Basic document upload placeholder implemented in `App.tsx`.
- **Backend**: Express.js + TypeScript
  - Simple API with groundwork for AI integration.
  - `POST /api/process` endpoint ready for LLM wiring.
- **Database**: Shared team database (Turso) + local SQLite support.

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

1. Navigate to the project root: `/home/team/shared/papyr-app/`
2. Install client dependencies:
   ```bash
   cd client
   npm install
   ```
3. Install server dependencies:
   ```bash
   cd server
   npm install
   ```

### Running the App

1. Start the server (from `server/` directory):
   ```bash
   npm run dev
   ```
   The server listens on port 3001.

2. Start the client (from `client/` directory):
   ```bash
   npm run dev -- --host
   ```
   The client will be available on the port provided by Vite (usually 5173).

## Groundwork for AI Integration

The server has a placeholder endpoint `POST /api/process`. Once an OpenAI/Gemini API key is provided, it can be added to a `.env` file in the `server/` directory and integrated into `server/src/index.ts`.
