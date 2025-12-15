# Endless Racer Game

## Overview

This is a 3D endless racing game built with React and Three.js. Players control a car that must dodge obstacles on an infinite highway. The game features a start screen, real-time scoring based on survival time, increasing difficulty through speed ramping, and a game over screen with restart functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

The application is a React-based single-page application using a component-driven architecture:

- **React + TypeScript**: Core frontend framework with type safety
- **React Three Fiber**: React renderer for Three.js, enabling declarative 3D scene composition
- **@react-three/drei**: Helper components for common 3D patterns (keyboard controls, etc.)
- **Zustand**: Lightweight state management for game state (`useRacing`), audio (`useAudio`), and general game phases (`useGame`)
- **TailwindCSS + shadcn/ui**: Styling system with pre-built accessible UI components (buttons, cards, dialogs)
- **Vite**: Build tool and development server with hot module replacement

### Game Components Structure

The game logic is organized into distinct layers:

1. **Game Components** (`client/src/components/game/`): 3D scene elements
   - `PlayerCar.tsx`: Player-controlled vehicle with keyboard input
   - `ObstacleCars.tsx`: Spawning, movement, and collision detection for obstacles
   - `Road.tsx`: Infinite scrolling road with lane markers
   - `GameCamera.tsx`: Camera that follows player movement
   - `Lighting.tsx` / `Sky.tsx`: Scene atmosphere
   - `GameLoop.tsx`: Frame-by-frame game logic updates
   - `SoundManager.tsx`: Audio initialization and playback control

2. **UI Components** (`client/src/components/ui/`): 2D overlay interfaces
   - `StartScreen.tsx` / `GameOverScreen.tsx` / `GameUI.tsx`: Game state screens
   - shadcn/ui component library for consistent styling

3. **State Management** (`client/src/lib/stores/`):
   - `useRacing.tsx`: Core game state (phase, score, speed, obstacles, player position)
   - `useAudio.tsx`: Sound effects and background music control
   - `useGame.tsx`: Generic game phase management

### Backend Architecture

The backend uses Express.js with a minimal REST API structure:

- **Express Server** (`server/index.ts`): HTTP server with JSON/URL-encoded body parsing and request logging
- **Routes** (`server/routes.ts`): Placeholder for API endpoints (currently minimal - game is client-side focused)
- **Storage Interface** (`server/storage.ts`): Abstract storage layer with in-memory implementation for users
- **Static Serving** (`server/static.ts`): Serves built frontend assets in production
- **Vite Integration** (`server/vite.ts`): Development mode HMR setup

### Data Storage

- **PostgreSQL + Drizzle ORM**: Database schema defined in `shared/schema.ts` with user table (id, username, password)
- **Current Implementation**: In-memory storage (`MemStorage` class) - database integration prepared but not fully connected
- **Schema Validation**: Uses `drizzle-zod` for type-safe insert schemas

### Build System

- **Development**: `tsx` runs TypeScript directly with Vite middleware for HMR
- **Production Build**: Custom build script using esbuild (server) + Vite (client), bundling selected dependencies for faster cold starts

## External Dependencies

### 3D Graphics

- `three`: Core 3D library
- `@react-three/fiber`: React reconciler for Three.js
- `@react-three/drei`: Helper components and hooks
- `@react-three/postprocessing`: Visual effects (available but not heavily used)
- `vite-plugin-glsl`: GLSL shader support

### Database

- `pg`: PostgreSQL client
- `drizzle-orm`: Type-safe ORM
- `drizzle-kit`: Database migrations and schema push
- `connect-pg-simple`: PostgreSQL session store (available for auth)

### UI Framework

- `@radix-ui/*`: Accessible primitive components
- `tailwindcss`: Utility-first CSS
- `class-variance-authority`: Component variant management
- `lucide-react`: Icon library

### State & Data Fetching

- `zustand`: Client-side state management
- `@tanstack/react-query`: Server state management (available for API calls)
- `zod`: Runtime schema validation