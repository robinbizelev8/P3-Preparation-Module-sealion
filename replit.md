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
- **Enhanced Question Bank**: Significantly expanded question sets for comprehensive preparation training
  - Stage 1 (Phone/Initial Screening): 15 questions focusing on basic qualifications and culture fit
  - Stage 2 (Functional/Team Interview): 15 questions covering team collaboration and functional skills
  - Stage 3 (Hiring Manager Interview): 15 questions for leadership assessment and strategic thinking
  - Stage 4 (Technical/Specialist Interview): 15 questions for deep technical expertise and problem-solving
  - Stage 5 (Executive/Final Round): 15 questions for executive alignment and long-term vision
  - Total: 75 high-quality questions providing robust 20-40 minute practice sessions per stage
- **Database Seeding Fix**: Resolved issue where expanded questions weren't loading properly
  - Fixed seeding logic that was only checking for ANY questions instead of the full expanded set
  - Cleared old 4-question database and reseeded with complete 15-question sets per stage
  - Database now properly loads all 75 questions for comprehensive interview preparation
- **Industry-Appropriate Question Generation**: Fixed AI personalization to generate truly relevant questions
  - System now detects technical vs non-technical roles from job descriptions
  - For non-technical roles (like pharmaceutical BD), generates completely new industry-specific questions
  - Eliminates inappropriate coding/software questions for business, pharma, finance, etc. roles
  - Questions now focus on actual industry skills: regulatory compliance, market analysis, business development, etc.
- **AI-Powered Question Personalization**: Enhanced question generation using Sea Lion API
  - Questions now dynamically incorporate job description context and requirements
  - AI analyzes uploaded JD content to customize questions with role-specific skills and technologies
  - Maintains original question structure while adding personalized context
  - Fallback to base questions if enhancement fails for reliability
- **STAR Framework Removal**: Streamlined user interface based on user feedback
  - Removed STAR framework guidance components that didn't add value to practice sessions
  - Simplified practice interface for better user focus on responses and AI feedback
  - Updated home page to highlight AI Feedback capabilities instead
- **WGLL Access Fix**: Resolved issue where "Access WGLL Content" button was non-functional
  - Added proper navigation handler to route users to dedicated WGLL page
  - Created comprehensive What Good Looks Like page with expert model answers for all 15 questions
  - Implemented stage-specific expert content (different answers for Hiring Manager vs Technical Specialist stages)
  - Added communication excellence tips and industry performance benchmarks
  - Fixed TypeScript errors preventing proper data loading and display
  - Fixed "Start New Session" button navigation by replacing setLocation with Link component
  - Implemented unique expert model answers for all 15 Stage 2 (Functional/Team Interview) questions
  - Each question now has contextually appropriate answers focusing on team collaboration, stakeholder management, conflict resolution, mentoring, and cross-functional communication skills
  - Updated success factors to be unique and aligned with each specific model answer
  - Success factors now provide targeted guidance for cross-functional collaboration, team conflict resolution, mentoring approaches, stakeholder management, and diverse working styles
- **Stage 3 (Hiring Manager Interview) Complete Implementation**: Created comprehensive expert content for all 15 leadership-focused questions
  - Implemented unique expert model answers covering strategic awareness, prioritization, team performance management, talent development, goal setting, influence without authority, process improvement, organizational navigation, difficult decisions, performance management, decision-making under uncertainty, adaptive leadership, turnaround management, business case development, and resource management
  - Added targeted success factors for each question focusing on leadership competencies: stakeholder management, strategic thinking, team development, organizational influence, and business impact measurement
  - Each question now provides both comprehensive situational examples and specific guidance for leadership excellence in hiring manager contexts
- **Stage 5 (Executive/Final Round) Complete Implementation**: Created comprehensive executive-level content for all 15 strategic leadership questions
  - Implemented unique expert model answers covering high-performing team building, organizational change management, short-term/long-term balance, cultural alignment assessment, budget management, success metrics, stakeholder relationship management, strategic inquiry, risk-taking philosophy, career vision, business decision influence, significant impact decisions, strategic goal contribution, values/ethics alignment, and crisis management
  - Added executive-focused success factors emphasizing strategic thinking, organizational capability building, stakeholder management, financial discipline, innovation balance, and leadership presence
  - Each question now provides both strategic situational examples and targeted guidance for executive-level interview excellence
- **Stage 4 (Technical/Specialist Interview) Complete Implementation**: Created comprehensive technical expert content for all 15 deep technical questions
  - Implemented unique expert model answers covering technology evaluation, system failure debugging, complex problem solving, cloud/DevOps practices, technical/business balance, documentation/knowledge sharing, security implementation, rapid technology learning, system integration, code quality assurance, unique problem solving, legacy refactoring, database optimization, performance/scalability optimization, and testing strategies
  - Added technical-focused success factors emphasizing systematic analysis, comprehensive implementation practices, stakeholder communication, and measurable business impact
  - Each question now provides both detailed technical examples and specific guidance for demonstrating deep technical expertise and problem-solving capabilities
- **Complete 5-Stage WGLL Implementation**: Successfully implemented comprehensive expert model answers and unique success factors for all 75 questions across all 5 interview stages
  - Stage 1 (Phone/Initial Screening): 15 questions with HR and culture fit focus
  - Stage 2 (Functional/Team Interview): 15 questions with team collaboration and cross-functional skills focus  
  - Stage 3 (Hiring Manager Interview): 15 questions with leadership and strategic thinking focus
  - Stage 4 (Technical/Specialist Interview): 15 questions with deep technical expertise and problem-solving focus
  - Stage 5 (Executive/Final Round): 15 questions with executive presence and strategic vision focus
  - Each stage provides contextually appropriate expert answers with aligned success factors for comprehensive interview preparation
- **AI Feedback System Enhancement**: Improved evaluation scoring with Sea Lion API integration
  - Fixed JSON parsing issues for AI responses wrapped in markdown code blocks
  - Enhanced evaluation criteria with 1-5 star ratings across key competencies
  - Comprehensive feedback including overall assessment, specific improvement points, and actionable suggestions
- **Job Description Upload Feature**: Added comprehensive JD upload functionality
  - File upload with drag-and-drop interface supporting PDF, TXT, DOC, DOCX formats
  - PostgreSQL storage for job description metadata and text extraction
  - Integration with practice sessions for AI-tailored feedback and question customization
  - File management with view, download, and delete capabilities
  - Static file serving for uploaded documents