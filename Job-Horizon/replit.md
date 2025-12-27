# JobPortal

## Overview

A full-stack job portal application enabling candidates to browse and apply for jobs, while administrators can post and manage job listings. Built with React frontend and Express backend, using PostgreSQL for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, bundled via Vite
- **Routing**: Wouter for client-side navigation
- **State Management**: TanStack React Query for server state caching and synchronization
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Forms**: React Hook Form with Zod schema validation via @hookform/resolvers
- **Animations**: Framer Motion for page transitions

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for request/response validation
- **Authentication**: Passport.js with local strategy using session-based auth
- **Session Storage**: PostgreSQL-backed sessions via connect-pg-simple
- **Password Security**: Scrypt hashing with timing-safe comparison

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` using Drizzle's pgTable definitions
- **Migrations**: Drizzle Kit for schema migrations (`npm run db:push`)
- **Validation**: drizzle-zod generates Zod schemas from database tables

### Project Structure
```
client/           # React frontend
  src/
    components/   # UI components (Shadcn/ui)
    hooks/        # Custom React hooks (auth, jobs, applications)
    pages/        # Route components
    lib/          # Utilities and query client
server/           # Express backend
  auth.ts         # Passport authentication setup
  db.ts           # Database connection
  routes.ts       # API route handlers
  storage.ts      # Data access layer
shared/           # Shared between client/server
  schema.ts       # Drizzle database schema
  routes.ts       # API route definitions with Zod schemas
```

### Build System
- Development: Vite dev server with HMR, proxied through Express
- Production: Vite builds frontend to `dist/public`, esbuild bundles server to `dist/index.cjs`
- TypeScript paths configured for `@/` (client) and `@shared/` (shared) aliases

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **connect-pg-simple**: Session store using the same PostgreSQL database

### Authentication
- **express-session**: Session middleware
- **passport / passport-local**: Authentication framework with username/password strategy

### Key NPM Packages
- **drizzle-orm / drizzle-kit**: Database ORM and migration tooling
- **zod**: Runtime schema validation shared between frontend and backend
- **@tanstack/react-query**: Async state management for API calls
- **Radix UI**: Accessible primitive components (used by Shadcn/ui)