# Assessment Task Management

A full-stack task management application built with Next.js, Prisma, PostgreSQL, NextAuth, and TailwindCSS. Users can register, log in, and manage their personal tasks in a clean dashboard.

## Features

- User authentication (register/login) with secure password hashing
- Task CRUD: create, view, update, and delete tasks
- Filter tasks by status (all, pending, completed)
- Responsive, modern UI using TailwindCSS and Radix UI components

## Project Structure

- `app/` – Next.js app directory (routing, pages, API routes)
- `components/` – Reusable UI and feature components
- `lib/` – Auth, Prisma client, utilities, validation
- `prisma/` – Prisma schema for User and Task models

## Setup Instructions

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd assesment-task-management
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   - Create a `.env` file in the root directory.
   - Add your PostgreSQL connection string:
     ```
     DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE
     ```

4. **Set up the database**

   ```bash
   npx prisma migrate dev --name init
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Approach

- **Authentication:** Used NextAuth with Prisma adapter for secure, session-based authentication. Passwords are hashed using bcrypt.
- **Data Modeling:** Designed simple User and Task models in Prisma. Each user can have multiple tasks.
- **API Routes:** Implemented RESTful API endpoints for task management, protected by authentication.
- **Frontend:** Built a dashboard with React functional components, using hooks for state and effects. TaskBoard handles all task interactions and filtering.
- **UI/UX:** Leveraged TailwindCSS and Radix UI for a clean, accessible, and responsive interface.
