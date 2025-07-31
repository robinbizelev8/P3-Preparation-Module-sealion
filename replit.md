# Interview Preparation Platform (P³ Interview Academy)

## Overview

P³ Interview Academy is a full-stack interview preparation platform built with React, Express.js, and PostgreSQL. The application provides structured interview practice sessions with voice/text input capabilities, real-time feedback, and performance analytics across 5 specific interview stages: Phone/Initial Screening (HR), Functional/Team Interview, Hiring Manager Interview, Technical/Specialist Interview, and Executive/Final Round.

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
- Support for 5 distinct interview stages with stage-specific questions and difficulty levels

### Question System
- Pre-seeded question bank organized by 5 interview stages:
  - Stage 1: Phone/Initial Screening (HR) - Basic qualifications, culture fit, salary expectations
  - Stage 2: Functional/Team Interview - Team dynamics, collaboration, role-specific skills
  - Stage 3: Hiring Manager Interview - Leadership assessment, strategic thinking, team fit
  - Stage 4: Technical/Specialist Interview - Deep technical skills, problem solving, expertise
  - Stage 5: Executive/Final Round - Vision alignment, cultural impact, final decision
- STAR framework guidance for all question types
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

1. **Session Creation**: User selects interview stage, position, and company
2. **Question Retrieval**: System fetches stage-specific questions relevant to the selected interview stage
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

The application follows a modern full-stack architecture with strong typing, component reusability, and developer experience optimizations. The modular design allows for easy extension of interview stages, question categories, and evaluation criteria.

## Recent Changes (January 31, 2025)

- **Interview Stage Restructure**: Updated from 4 generic interview types to 5 specific interview stages
  - Replaced technical/behavioral/management/executive with the complete interview process stages
  - Each stage now has focused, relevant questions that match real interview progression
- **Enhanced Question Bank**: Added comprehensive question sets for each of the 5 interview stages
  - Stage 1: HR screening questions focusing on basic qualifications and culture fit
  - Stage 2: Team collaboration and functional role questions
  - Stage 3: Leadership and strategic thinking assessment
  - Stage 4: Deep technical expertise and problem-solving scenarios
  - Stage 5: Executive alignment and long-term vision questions
- **Schema Updates**: Modified database schema and TypeScript types to support new interview stage structure
- **Storage Layer Enhancement**: Fixed type safety issues and implemented proper handling of optional fields
- **Job Description Upload Feature**: Added comprehensive JD upload functionality
  - File upload with drag-and-drop interface supporting PDF, TXT, DOC, DOCX formats
  - PostgreSQL storage for job description metadata and text extraction
  - Integration with practice sessions for AI-tailored feedback
  - File management with view, download, and delete capabilities
  - Static file serving for uploaded documents
  - UI components for seamless user experience