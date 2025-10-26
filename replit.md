# Portfolio Website - Software Engineer

## Overview

This is a modern, animated portfolio website for a Full Stack Developer (Jayaraman) built with React, TypeScript, and Express. The application features a single-page design with smooth animations, particle backgrounds, and a contact form system. The frontend showcases professional experience, skills, education, and certifications through interactive components with scroll-based animations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server
- **Wouter** for lightweight client-side routing (single-page application)
- **Framer Motion** for animation library powering scroll-based reveals, transitions, and interactive elements

**UI Component System**
- **shadcn/ui** component library (Radix UI primitives) configured with "new-york" style
- **Tailwind CSS** for utility-first styling with custom design tokens
- CSS variables for theming (light/dark mode support via HSL color system)
- Custom spacing, typography, and animation utilities defined in design guidelines

**State Management & Data Fetching**
- **TanStack Query (React Query)** for server state management
- Custom `apiRequest` wrapper for HTTP calls with credential handling
- Form state managed via **React Hook Form** with **Zod** schema validation

**Key Design Patterns**
- Component-based architecture with reusable UI primitives
- Custom hooks for mobile detection (`use-mobile`), toast notifications (`use-toast`)
- Intersection Observer pattern for scroll-triggered animations (SkillCard, ExperienceTimeline)
- Progressive disclosure through scroll-based content reveals

### Backend Architecture

**Server Framework**
- **Express.js** server with TypeScript
- Custom Vite middleware integration for development mode
- Static file serving in production mode
- Request/response logging middleware with JSON capture

**API Structure**
- RESTful endpoint: `POST /api/contact` for contact form submissions
- Schema validation using Zod (shared between frontend and backend)
- Email notification stub (simulated, ready for production email service integration)

**Data Storage**
- **In-memory storage** (`MemStorage` class) for contact form submissions
- Schema defined for future database integration (Drizzle ORM configured for PostgreSQL)
- UUID-based ID generation for contact records
- Timestamp tracking for created records

**Rationale**: In-memory storage allows rapid development and testing. The architecture is designed for easy migration to PostgreSQL by swapping the storage implementation while maintaining the same interface pattern.

### Database Schema (Configured but Not Active)

**Drizzle ORM Configuration**
- PostgreSQL dialect configured via `drizzle.config.ts`
- Schema location: `shared/schema.ts`
- Migration output directory: `./migrations`

**Contacts Table Structure**
- `id`: UUID primary key (auto-generated)
- `name`: Text field (required)
- `email`: Text field (required, validated)
- `mobile`: Text field (required, validated)
- `subject`: Text field (required)
- `message`: Text field (required)
- `createdAt`: Timestamp (auto-set)

**Validation Rules**
- Email must be valid format
- Mobile minimum 10 characters
- Name minimum 2 characters
- Subject minimum 3 characters
- Message minimum 10 characters

**Migration Strategy**: Database connection via `DATABASE_URL` environment variable. Schema changes managed through Drizzle Kit's push command (`npm run db:push`).

## External Dependencies

### Third-Party UI Libraries
- **Radix UI** - Headless component primitives (accordion, dialog, dropdown, select, etc.)
- **shadcn/ui** - Pre-styled component system built on Radix
- **Lucide React** - Icon library for consistent iconography
- **Framer Motion** - Animation and gesture library
- **Embla Carousel** - Carousel/slider functionality

### Database & ORM
- **Drizzle ORM** - Type-safe database toolkit for PostgreSQL
- **@neondatabase/serverless** - Neon serverless PostgreSQL driver
- **drizzle-zod** - Zod schema generation from Drizzle schemas

### Form Handling & Validation
- **React Hook Form** - Form state management
- **Zod** - Schema validation library
- **@hookform/resolvers** - Zod integration for React Hook Form

### Development Tools
- **Replit-specific plugins** (@replit/vite-plugin-runtime-error-modal, @replit/vite-plugin-cartographer, @replit/vite-plugin-dev-banner) for enhanced development experience on Replit platform
- **PostCSS** with Autoprefixer for CSS processing
- **esbuild** for production server bundling

### Fonts (External CDN)
- Google Fonts: Architects Daughter, DM Sans, Fira Code, Geist Mono
- Loaded via HTML link tags for typography system

### Email Service (Not Yet Configured)
- Current implementation uses console logging simulation
- Placeholder for production email service (SendGrid, Nodemailer, AWS SES, etc.)
- Ready for integration at `server/routes.ts` `sendEmailNotification` function