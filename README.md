# Apex Tasks

A modern, full-stack project and task management application built with Next.js 14, TypeScript, Prisma, and Tailwind CSS.

## Stack

| Layer       | Technology              |
|-------------|-------------------------|
| Framework   | Next.js 14 (App Router) |
| Language    | TypeScript              |
| Database    | SQLite (via Prisma ORM) |
| Auth        | NextAuth.js             |
| UI          | Tailwind CSS            |
| Icons       | Lucide React            |

## Features

- **Dashboard** — Stats overview, recent tasks, project progress
- **Projects** — Create and manage projects with color coding
- **Tasks** — Full task list with filtering by status and priority
- **Kanban** — Visual board per project (coming soon)
- **Subtasks** — Break down tasks into smaller steps
- **Labels** — Tag tasks for easy filtering

## Getting Started

```bash
# Install dependencies
npm install

# Set up the database
npm run db:push

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Database Management

```bash
npm run db:push      # Push schema changes to DB
npm run db:generate  # Regenerate Prisma client
npm run db:studio    # Open Prisma Studio GUI
```

## Project Structure

```
apex-tasks/
├── app/
│   ├── dashboard/       # Main dashboard page
│   ├── projects/        # Projects list + detail
│   ├── tasks/           # All tasks view
│   └── layout.tsx       # Root layout
├── components/
│   ├── layout/          # Sidebar, Header
│   ├── tasks/           # Task cards, modals
│   └── projects/        # Project cards
├── lib/
│   ├── prisma.ts        # Prisma client singleton
│   └── utils.ts         # Utilities and constants
├── prisma/
│   └── schema.prisma    # Database schema
└── .env                 # Environment variables
```

## Environment Variables

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"
```

## Deployment

This project is Vercel-ready. Run `next build` and deploy to any hosting provider that supports Node.js.
