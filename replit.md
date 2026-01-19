# Moonkk Community Hub

## Overview

A gaming community hub built with React and Express that provides scripts, free Steam games listings, community showcase content, update changelogs, and social links. The application features a modern dark gaming aesthetic with neon purple/blue accents and serves as a central platform for the Moonkk gaming community.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: shadcn/ui component library (New York style)
- **Animations**: Framer Motion for page transitions and hover effects
- **Icons**: Lucide React for UI icons, react-icons for brand icons (Discord, Steam, etc.)

The frontend uses a component-based architecture with:
- Pages in `client/src/pages/` for each route (Home, Scripts, Games, Showcase, Updates, Socials)
- Shared components in `client/src/components/` (Navigation, Footer, PageHeader)
- Custom hooks in `client/src/hooks/` for data fetching (use-data.ts) and utilities
- UI primitives in `client/src/components/ui/` from shadcn/ui

### Backend Architecture
- **Framework**: Express 5 with TypeScript
- **Build Tool**: esbuild for server bundling, Vite for client
- **API Pattern**: RESTful endpoints defined in `shared/routes.ts`
- **Storage Layer**: Abstract storage interface in `server/storage.ts` with database implementation

The server follows a clean separation:
- `server/routes.ts`: API endpoint handlers
- `server/storage.ts`: Data access layer with IStorage interface
- `server/db.ts`: Database connection setup
- `shared/routes.ts`: API contract definitions with Zod schemas

### Data Management & Portability

To ensure your community content (scripts, games, showcase, socials) is preserved when exporting or moving the project, all data is managed via the **Seeding Logic** in `server/routes.ts`.

### How it works:
- **Code-First Data**: All scripts, video links, and social links are hardcoded into the `seedDatabase` function.
- **Auto-Sync**: When the application starts on a new Replit account or a fresh database, it automatically detects if tables are empty and populates them with your content.
- **Portability**: Because the data is stored in the code itself, downloading the project folder and uploading it elsewhere will bring all your content with it.

### To Update Content:
1. Open `server/routes.ts`.
2. Locate the `seedDatabase` function.
3. Update the `scriptData`, `showcaseData`, or social objects.
4. The changes will be applied to the database on the next server restart.

### Shared Code Pattern
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts`: Database table definitions and Zod insert schemas
- `routes.ts`: API contract with path definitions and response schemas

## External Dependencies

### Database
- **PostgreSQL**: Primary database (connection via DATABASE_URL environment variable)
- **Drizzle ORM**: Type-safe database queries and schema management
- **connect-pg-simple**: Session storage for PostgreSQL (available but not currently used)

### Third-Party Services
- **Google Fonts**: Custom fonts (Outfit, Orbitron, JetBrains Mono) loaded via CDN
- **Discord**: Community link (https://discord.gg/sVbVSRPx2S)

### Key npm Packages
- **@tanstack/react-query**: Server state management
- **framer-motion**: Animation library
- **zod**: Runtime type validation
- **drizzle-zod**: Zod schema generation from Drizzle tables
- **date-fns**: Date formatting utilities
- **wouter**: Client-side routing
- **react-icons**: Brand icon set (Discord, GitHub, Twitter, etc.)

### Build & Development
- **Vite**: Frontend dev server and build tool
- **esbuild**: Server bundling for production
- **tsx**: TypeScript execution for development
- **@replit/vite-plugin-***: Replit-specific development plugins