# Interview Preparation Platform (P³ Interview Academy)

## Overview

P³ Interview Academy is a full-stack interview preparation platform built with React, Express.js, and PostgreSQL. The application provides structured interview practice sessions with voice/text input capabilities, real-time feedback, and performance analytics across different interview types (technical, behavioral, management, executive).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens for branding
- **State Management**: React Context for session state, TanStack Query for server state
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful APIs with structured error handling
- **Middleware**: Custom logging, JSON parsing, static file serving
- **Development**: Vite integration for SSR and HMR in development

### Database Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL (configured for Neon serverless)
- **Migrations**: Drizzle Kit for schema management
- **Schema**: Strongly typed with Zod integration for validation

## Key Components

### Session Management
- Multi-stage interview sessions (setup → practice → review → complete)
- Progress tracking with visual indicators
- Session persistence with auto-save functionality
- Support for different interview types and difficulty levels

### Question System
- Pre-seeded question bank organized by interview type
- STAR framework guidance for behavioral questions
- Tagging system for skill categorization
- Difficulty levels (easy, medium, hard)

### Response Handling
- Dual input modes: text and voice recording
- Auto-save functionality with 2-second debounce
- Performance metrics tracking (time spent, completion rate)
- AI-generated feedback and evaluation scores

### Audio Recording
- Web Audio API integration for voice responses
- Audio compression and storage
- Browser compatibility checks
- Real-time recording status indicators

## Data Flow

1. **Session Creation**: User selects interview type, position, and company
2. **Question Retrieval**: System fetches questions based on interview type
3. **Practice Loop**: User navigates through questions, provides responses
4. **Auto-save**: Responses automatically saved during input
5. **Evaluation**: AI feedback generated for completed responses
6. **Review**: Performance analytics and WGLL content unlocked
7. **Completion**: Final scores and improvement recommendations

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL connection for serverless environments
- **drizzle-orm**: Type-safe database ORM
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight React router
- **class-variance-authority**: Component variant management

### UI Dependencies
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library with consistent design
- **embla-carousel-react**: Touch-friendly carousel component

### Development Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking
- **@replit/vite-plugin-***: Replit-specific development enhancements

## Deployment Strategy

### Build Process
- **Frontend**: Vite builds React app to `dist/public`
- **Backend**: esbuild bundles server code to `dist/index.js`
- **Assets**: Static files served from build output

### Environment Configuration
- **Development**: tsx for TypeScript execution, Vite dev server
- **Production**: Node.js serves bundled application
- **Database**: Environment variable for DATABASE_URL connection

### Scalability Considerations
- Serverless-ready database connection pooling
- Static asset optimization and caching
- Component-based architecture for maintainability
- Type safety throughout the stack for reliability

The application follows a modern full-stack architecture with strong typing, component reusability, and developer experience optimizations. The modular design allows for easy extension of interview types, question categories, and evaluation criteria.