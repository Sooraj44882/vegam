# Vegam

A todo and Pomodoro focus tracker where I can manage daily tasks, track completion progress and run custom focus timer sessions.

**Live Demo:** https://vegam-eight.vercel.app



![alt text](<img/1.png>)

## Features

- **Today's Tasks & Progress Bar (Full CRUD):** Create tasks with optional descriptions, read/load them from the database, update them as completed, delete them and see live daily completion percentage.
- **My Tasks Page:** Filter tasks by **All**, **Active** and **Completed**.
 ![alt text](<img/2.png>)
- **Focus Timer:** 25-minute Pomodoro timer on the dashboard plus a dedicated timer page with custom durations.
  ![alt text](<img/3.png>)
- **Settings:** Set your display name to personalize the dashboard greeting (planning to add themes and more preferences in the future).
- **Database:** Tasks are stored in PostgreSQL.

## API Endpoints

- `GET /api/tasks`  Fetch all task
- `POST /api/tasks` Create a new task
- `PATCH /api/tasks/:id` Mark a task as completed
- `DELETE /api/tasks/:id` Delete a task

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router, Lucide Icons
- **Backend (Initially):** Node.js, Express (`server.js`), and SQLite (`better-sqlite3`) built first to learn REST APIs and SQL CRUD (`GET`, `POST`, `PATCH`, `DELETE`)
- **Backend / API (Production):** Vercel Serverless Functions (`api/tasks.js`, `api/tasks/[id].js`)
- **Database (Production):** Neon (Serverless PostgreSQL) using `@neondatabase/serverless`

## How to Run Locally

1. **Clone the repository**
   ```sh
   git clone https://github.com/Sooraj44882/vegam.git
   cd vegam
   ```

2. **Install dependencies**
   ```sh
   npm install
   ```

3. **Set up the database**
   - Create a free PostgreSQL database on [Neon](https://neon.tech) and run this SQL in the SQL Editor:
     ```sql
     CREATE TABLE tasks (
       id SERIAL PRIMARY KEY,
       title TEXT NOT NULL,
       description TEXT DEFAULT '',
       completed BOOLEAN DEFAULT false
     );
     ```
   - Create a `.env` file in the project root with your connection string:
     ```env
     DATABASE_URL=postgresql://user:password@host/neondb?sslmode=require
     ```

4. **Start the development server**
   - Frontend only:
     ```sh
     npm run dev
     ```
   - Full stack (frontend + Vercel `/api` routes):
     ```sh
     npx vercel dev
     ```

5. **Build for production**
   ```sh
   npm run build
   ```
