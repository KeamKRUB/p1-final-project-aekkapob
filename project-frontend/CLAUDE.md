# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the frontend component of a full-stack real estate property management platform, built with modern web technologies and a sophisticated component architecture designed for dynamic, backend-driven UI rendering.

## Technology Stack

- **Framework**: Next.js 15.5.3 with App Router and Turbopack
- **Frontend**: React 19.1.0 + TypeScript
- **Styling**: Hybrid approach with TailwindCSS v4 + Material-UI v7.3.4 + Emotion
- **State Management**: Zustand v5.0.8 for global state, React Context for auth
- **Authentication**: JWT-based with jwt-decode
- **Animations**: Framer Motion v12.23.24
- **Forms**: react-hook-form v7.63.0 with zod validation
- **Backend API**: Spring Boot backend on port 8888

## Development Commands

```bash
npm run dev          # Development server with Turbopack (port 3000)
npm run build        # Production build with Turbopack
npm start           # Production server
```

## Architecture Overview

### Core Architectural Patterns

**Backend-Driven UI Rendering**: The frontend implements a sophisticated system where the backend provides JSON specifications that dynamically control frontend layouts. This uses composite design patterns and factory patterns for maximum flexibility.

**Factory Pattern Implementation**: Components are created through factories (Filter Factory, House Detail Factory) that can generate different component types based on backend specifications, enabling dynamic UI without frontend redeployment.

**Role-Based Access Control**: Multi-role user system with different interfaces and permissions:
- **Admin**: Full system management and analytics
- **Investor**: Project management and investment tracking
- **Customer**: Property browsing and house viewing

### Key Directory Structure

```
src/
├── app/                    # Next.js App Router pages
├── components/
│   ├── auth/              # Authentication components
│   ├── banner/            # Banner system (fullscreen, popup, slide)
│   ├── filters/           # Dynamic filter system with Factory pattern
│   ├── house-detail/      # Dynamic house detail rendering system
│   ├── landing/           # Landing page sections
│   └── ui/                # Common UI components
├── context/               # React contexts (AuthContext)
├── models/dto/            # TypeScript DTOs for API communication
├── services/api/          # Centralized API service layer
├── theme/                 # Material-UI theme configuration
└── utils/                 # Utility functions (JWT, animations)
```

### API Integration Architecture

**Centralized API Handler**: All API communication goes through a centralized `ApiController` class that provides:
- Automatic JWT token attachment from localStorage
- CSRF token management for security
- Type-safe requests with TypeScript interfaces
- Centralized error handling and response formatting

**Base Configuration**:
- Backend URL: `NEXT_PUBLIC_API_URL` (defaults to http://localhost:8888)
- All state-changing requests include CSRF protection
- JWT tokens automatically decoded and validated

### Component Architecture

**Dynamic Rendering System**: The frontend can render components based on backend JSON specifications using:
- Factory patterns for component creation
- Composite patterns for nested structures
- Type-safe component registration and rendering

**Filter System**: Sophisticated filter components that can be dynamically configured through backend specifications, supporting different filter types and behaviors.

**Banner Management**: Multiple banner types (fullscreen, popup, slide) with configurable timing and display logic.

### Authentication & State Management

**JWT Authentication Flow**:
- Tokens stored in localStorage with automatic expiration handling
- Role-based permissions enforced at component level
- Context-based auth state management with React Context
- Automatic logout on token expiration

**State Management Patterns**:
- Zustand for lightweight global state management
- React Context for authentication state
- Local component state with React hooks
- Optimistic updates for better UX

### Styling System

**Multi-Styling Approach**:
- **TailwindCSS v4**: Utility-first styling for rapid development
- **Material-UI v7**: Component library with consistent design system
- **Emotion**: CSS-in-JS for custom styling needs
- **Custom Theme**: Luxury real estate color scheme (maroon/gold)

**Theme Configuration**:
- Primary: Deep maroon (#8c0016)
- Secondary: Luxury gold (#d4ad37)
- Typography: Roboto font family
- Mobile-first responsive design

## Development Patterns

### Code Organization
- Type-first development with strict TypeScript
- Component-based architecture with clear separation of concerns
- Factory patterns for extensible component systems
- Backend-driven UI for dynamic content rendering

### Security Features
- JWT authentication with role-based access control
- CSRF protection for all state-changing requests
- Token expiration handling with automatic logout
- Environment variables for sensitive configuration

### Performance Optimizations
- Turbopack for fast development builds
- Image optimization with Next.js built-in support
- Lazy loading for components and images
- Efficient re-renders with React optimization patterns

## Integration with Backend

This frontend is designed to work with a Spring Boot backend that provides:
- RESTful APIs with comprehensive CRUD operations
- Backend-driven UI specifications for dynamic rendering
- JWT-based authentication with role-based permissions
- File management through AWS S3 integration

The backend can control frontend layouts through JSON-based render specifications, allowing content changes without frontend redeployment.