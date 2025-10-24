# DevIgnite AI - Full Stack Starter

## Overview

DevIgnite AI is an AI-powered web application builder that enables users to generate and edit React components in real-time. The application combines code generation capabilities powered by OpenRouter AI with live preview functionality through Sandpack, providing an interactive development environment directly in the browser. Users can generate code from natural language prompts, edit it in a Monaco-based code editor, and see results immediately in a preview pane.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Choice: Next.js 14 (Pages Router)**
- **Rationale**: Next.js provides server-side rendering capabilities, API routes for backend functionality, and excellent developer experience with minimal configuration
- **Pattern**: Traditional Pages Router architecture (not App Router) for simplicity and stability
- **Key Pages**:
  - `/` - Landing page with project introduction and navigation
  - `/builder` - Main application interface with code editor and preview

**UI Component Libraries**:
- **Tailwind CSS**: Utility-first styling framework for rapid UI development with custom neon-themed color palette (neonBlue, neonPurple, neonCyan, darkBg)
- **Framer Motion**: Animation library for smooth transitions and interactive elements
- **Monaco Editor**: VS Code's editor component for code editing with syntax highlighting
- **Sandpack**: CodeSandbox's component for live React preview in the browser

**State Management**:
- Uses React's built-in `useState` hooks for local component state
- No global state management library implemented (Redux, Zustand, etc.)
- **Rationale**: Simple application scope doesn't require complex state management

**Component Structure**:
- `CodeEditor.js`: Wraps Monaco Editor with custom configuration
- `PreviewPane.js`: Wraps Sandpack for live React component rendering
- Dynamic imports used for editor components to avoid SSR issues

### Backend Architecture

**API Layer: Next.js API Routes**

Two primary API endpoints handle core functionality:

1. **`/api/generate`** - AI Code Generation
   - **Purpose**: Accepts natural language prompts and returns generated React code
   - **External Dependency**: OpenRouter API (proxy for various LLM models)
   - **Model**: Currently configured for `openai/gpt-3.5-turbo`
   - **Processing**: Extracts code from AI response, cleaning markdown code blocks and formatting
   - **Error Handling**: Returns structured error messages for missing API keys or failed requests

2. **`/api/save`** - Project Persistence
   - **Purpose**: Saves generated code to database
   - **Storage**: Stores code as single text blob with project name and timestamp
   - **Error Handling**: Validates Supabase configuration and provides helpful error messages

**Architecture Decision**: Server-side API routes provide secure handling of API keys (not exposed to client) and act as a backend-for-frontend (BFF) pattern.

### Data Storage

**Database: Supabase (PostgreSQL)**

**Schema Design**:
- Single `projects` table with columns:
  - `id` (uuid, primary key) - Auto-generated using pgcrypto extension
  - `name` (text) - Project name
  - `owner_id` (uuid) - For future auth implementation
  - `code` (text) - Complete generated code stored as single blob
  - `created_at` (timestamptz) - Auto-generated timestamp

**Storage Strategy**:
- **Current**: Monolithic code storage (entire component as single text field)
- **Limitation**: Does not support multi-file projects or complex file structures
- **Future Consideration**: Parse and store individual files separately for production use

**Client Library**: `@supabase/supabase-js` v2.11.0 for database operations

### Authentication & Authorization

**Current State**: No authentication implemented
- `owner_id` field exists in schema but is not populated
- All operations are unauthenticated

**Design Consideration**: Architecture supports future Supabase Auth integration through existing `owner_id` field

### Configuration Management

**Environment Variables** (via `.env.local` or Replit Secrets):
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL (client-accessible)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key (client-accessible)
- `OPENROUTER_API_KEY` - OpenRouter API key (server-only, secure)
- `FLOWISE_URL` - Optional Flowise integration (placeholder, not implemented)

**Security Pattern**: Sensitive keys (OpenRouter) are server-side only; Supabase keys are public but scoped with Row Level Security policies

## External Dependencies

### Third-Party Services

1. **OpenRouter AI** (`https://openrouter.ai/api/v1/chat/completions`)
   - **Purpose**: LLM API aggregator providing access to various AI models
   - **Current Model**: GPT-3.5 Turbo
   - **Integration Point**: `/api/generate` endpoint
   - **Authentication**: Bearer token via `OPENROUTER_API_KEY`
   - **Request Headers**: Includes HTTP-Referer and X-Title for usage tracking

2. **Supabase** (PostgreSQL Database + Client SDK)
   - **Purpose**: Backend-as-a-Service for data persistence
   - **Integration Point**: `/api/save` endpoint
   - **Client SDK**: `@supabase/supabase-js` v2.11.0
   - **Database**: PostgreSQL with pgcrypto extension for UUID generation
   - **Authentication**: Anonymous key (RLS policies should be configured in production)

3. **Placeholder Services** (Not Implemented):
   - **Flowise**: AI workflow automation (environment variable present but no implementation)
   - **n8n**: Workflow automation (referenced in README but no integration code)

### NPM Packages

**Core Framework**:
- `next@14.0.0` - React framework with SSR and API routes
- `react@18.2.0` / `react-dom@18.2.0` - UI library

**Code Editing & Preview**:
- `@monaco-editor/react@^4.4.6` - VS Code editor component
- `@codesandbox/sandpack-react@^2.13.0` - Live code preview sandbox

**Styling & Animation**:
- `tailwindcss@^3.4.0` - Utility CSS framework
- `framer-motion@^7.6.0` - Animation library
- `postcss@^8.4.0` / `autoprefixer@^10.4.0` - CSS processing

**HTTP & Database**:
- `axios@^1.4.0` - HTTP client for API requests
- `@supabase/supabase-js@^2.11.0` - Supabase client library

### Development & Deployment Considerations

**Hosting Targets**:
- Primary: Replit (runs on port 5000)
- Alternative: StackBlitz, Vercel

**Build Configuration**:
- React Strict Mode enabled for development best practices
- No custom webpack or build optimizations
- Standard Next.js build process