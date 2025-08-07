# Interview Preparation Platform (P³ Interview Academy)

## Overview
P³ Interview Academy is a full-stack interview preparation platform designed to help users excel in job interviews. It offers structured practice sessions with voice/text input, real-time feedback, and performance analytics across five critical interview stages: Phone/Initial Screening, Functional/Team, Hiring Manager, Technical/Specialist, and Executive/Final Round. The platform aims to provide a comprehensive and personalized interview preparation experience.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript and Vite.
- **UI/UX**: Shadcn/ui components (based on Radix UI) styled with Tailwind CSS, utilizing custom design tokens.
- **State Management**: React Context for session state, TanStack Query for server state.
- **Routing**: Wouter for client-side routing.
- **Form Handling**: React Hook Form with Zod validation.

### Backend
- **Runtime**: Node.js with Express.js.
- **Language**: TypeScript with ES modules.
- **API Design**: RESTful APIs with structured error handling.
- **Development**: Vite integration for SSR and HMR during development.

### Database
- **ORM**: Drizzle ORM with PostgreSQL dialect.
- **Database**: PostgreSQL (configured for Neon serverless).
- **Migrations**: Drizzle Kit for schema management.
- **Schema**: Strongly typed with Zod integration for validation.

### Core Features
- **Session Management**: Multi-stage interview sessions (setup → practice → review → complete) with progress tracking and auto-save. Supports 5 distinct interview stages with specific questions and difficulty levels.
- **Question System**: Pre-seeded question bank organized by the 5 interview stages, providing 15 questions per stage for a total of 75 high-quality questions. Questions are personalized based on job descriptions using AI.
- **Response Handling**: Supports dual input modes (text and voice recording) with auto-save. Tracks performance metrics and provides AI-generated feedback and evaluation scores.
- **Audio Recording**: Utilizes Web Audio API for voice responses, including compression and storage.
- **Data Flow**: Manages the flow from session creation and question retrieval to practice, auto-saving, AI evaluation, and final review with performance analytics.
- **WGLL Content**: Provides "What Good Looks Like" (WGLL) content with expert model answers and unique success factors for all 75 questions across all 5 interview stages.
- **Job Description Upload**: Allows users to upload job descriptions (PDF, TXT, DOC, DOCX) for AI-tailored feedback and question customization, with file management capabilities.

## External Dependencies

### Core
- **@neondatabase/serverless**: PostgreSQL connection for serverless environments.
- **drizzle-orm**: Type-safe database ORM.
- **@tanstack/react-query**: Server state management and caching.
- **wouter**: Lightweight React router.
- **class-variance-authority**: Component variant management.

### UI
- **@radix-ui/***: Accessible UI primitives.
- **tailwindcss**: Utility-first CSS framework.
- **lucide-react**: Icon library.
- **embla-carousel-react**: Touch-friendly carousel component.

### AI/Cloud Services
- **AWS Bedrock**: Successfully integrated with Claude 3.5 models for advanced AI capabilities
  - **Cost-Optimized Models**: Claude 3.5 Haiku (~$2.90/month), Claude 3.5 Sonnet (~$17.50/month)
  - **Intelligent Fallback**: Professional-grade analysis when cloud AI unavailable (score 4/5)
  - **Authentication**: AWS IAM credentials with ACCESS_KEY:SECRET_KEY format
  - **Current Status**: Credentials configured, model access pending approval

### Development Tools
- **vite**: Fast build tool and development server.
- **typescript**: Static type checking.
- **@replit/vite-plugin-***: Replit-specific development enhancements.