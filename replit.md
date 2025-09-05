# Overview

This is a modern portfolio website built with a full-stack architecture featuring React frontend and Express backend. The application showcases a professional portfolio for Nauman Zubair, a Senior Product & Engineering Leader with 13+ years of experience in AI-powered products, cybersecurity, and mobile development. The site includes sections for personal information, skills, professional experience, projects, and a contact form with resume download functionality.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Modern React application using functional components and hooks
- **Vite**: Fast build tool and development server with hot module replacement
- **SPA Architecture**: Single-page application using Wouter for client-side routing
- **Component Structure**: Modular component design with separate sections (Hero, About, Skills, Experience, Projects, Contact)
- **UI Framework**: Shadcn/ui components built on Radix UI primitives for accessibility and consistency
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design

## Backend Architecture
- **Express.js**: Node.js web framework handling API routes and static file serving
- **RESTful API**: Simple API endpoints for contact form submission and resume downloads
- **Development/Production Split**: Vite integration for development with static file serving for production
- **Request Logging**: Custom middleware for API request logging and monitoring

## Data Storage Solutions
- **Database Setup**: Drizzle ORM configured with PostgreSQL support using Neon Database
- **Schema Definition**: User table with basic authentication fields (currently unused in portfolio)
- **In-Memory Storage**: Temporary storage implementation using MemStorage class for development
- **Session Management**: PostgreSQL session store configuration for future authentication needs

## Authentication and Authorization
- **Prepared Infrastructure**: User schema and storage interfaces ready for future authentication features
- **Session Configuration**: Express session setup with PostgreSQL store using connect-pg-simple
- **Currently Unused**: Authentication system is prepared but not implemented in the portfolio application

## External Dependencies
- **Database**: Neon Database (PostgreSQL) for production data storage
- **Fonts**: Google Fonts integration (Inter, Font Awesome icons)
- **Email Service**: Contact form endpoint prepared for email integration (currently logs to console)
- **File Storage**: Local file system for resume PDF storage and serving
- **Development Tools**: Replit integration with custom Vite plugins for development environment
- **UI Components**: Extensive Radix UI component library for accessible interface elements
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **State Management**: TanStack React Query for server state management and caching