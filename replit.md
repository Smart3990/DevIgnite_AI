# DevIgnite AI - Full Stack AI Builder

## Overview

DevIgnite AI is a **multi-AI powered full-stack application builder** that enables users to generate complete, production-ready projects using multiple AI models working together. The application combines:
- **Multi-AI Orchestration**: Multiple AI models (planning, generation, validation) work in sequence
- **LangChain Integration**: Advanced AI workflow orchestration for complex reasoning chains
- **Template System**: Pre-built agentic templates for full-stack apps, CV builders, landing pages
- **Real-time Preview**: Live code preview with Replit-style browser chrome
- **File Management**: Multi-file project support with file explorer
- **All FREE**: Uses only free AI models and services

## Recent Changes (October 2025)

### Latest Updates (October 2025)
1. **Actual Video Generation** ⭐ NEWEST - Real MP4 videos via Hugging Face + 12-frame animated sequences @ 10 FPS
2. **Advanced AI Workflow Display** - Transparent AI thinking with 4 sophisticated components (AIThinkingDisplay, LiveProgressIndicator, LoadingPreview, StatusDashboard)
3. **Real-time Progress Tracking** - Watch AI analyze, plan, generate, style, optimize, and finalize in real-time with animated progress indicators
4. **Immediate Visual Feedback** - Instant loading animations and status updates (no blank screens while waiting)
5. **Animated Color Waves Background** - Beautiful flowing gradients (cyan/purple/pink/blue) animating across interface
6. **Dark/Light Mode Toggle** - Smooth theme switching with persistent preferences
7. **Full AI Automation** - Complete workflow automation: AI analyzes prompts, breaks into steps, executes code + images + videos automatically
8. **6-Tab Interface** - Preview, Code, Images, Video, Automation, Files - complete IDE experience
9. **All Features 100% Functional** - Using only top free AI services (OpenRouter, Pollinations.ai, Hugging Face)

### Major Features Added
1. **Replit-Inspired Builder Interface** ⭐ NEW - Clean sidebar showing AI thinking process step-by-step
2. **Real-time AI Progress Display** - Watch the AI work: Understanding → Planning → Generating → Styling → Finalizing
3. **Stunning Neon/Cyberpunk Styling** - All generated apps feature glowing effects, dark gradients, vibrant colors
4. **Multi-AI Orchestrator** - Combines multiple AI models for planning → generation → validation → execution
5. **LangChain Integration** - Advanced chains for structured AI workflows
6. **Simple Chat Interface** - Clean AI chat with live preview (no code editor complexity)
7. **Navigation Flow** - Landing page → Builder page seamless experience
8. **Deep Search API** - Multi-source web search (DuckDuckGo, Wikipedia, GitHub)
9. **Production-Ready Output** - Complete, working applications generated from prompts

## User Preferences

- Preferred communication style: Simple, everyday language
- Focus: Combine multiple free AI tools for complete full-stack generation
- Goal: Match/surpass Replit AI capabilities with all-free stack

## System Architecture

### Frontend Architecture

**Framework: Next.js 14 (Pages Router)**
- Server-side rendering, API routes, optimal developer experience
- **Key Pages**:
  - `/` - Lovable-inspired landing page with hero section and large prompt input
  - `/builder` - Simple chat interface with AI messages and live preview

**UI Components**:
- **TailwindCSS** - Neon-themed styling (cyan, purple, blue gradients)
- **Framer Motion** - Smooth animations and transitions
- **Monaco Editor** - VS Code editor for code editing
- **Sandpack** - Live React preview in browser
- **React Icons** - Icon library (Fi icons)

**UI Components** (Replit-Inspired):
- **Landing Page**:
  - Navigation bar with logo, menu items, login/get started buttons
  - Hero section with animated badge and gradient heading
  - Large centered prompt input with Attach/Public/Mic/Send buttons
  - Quick example prompts
  - Features section with 3 cards
  - Footer
- **Builder Page** ⭐ ADVANCED WORKFLOW DISPLAY:
  - Top bar with back button and project name
  - **Left Sidebar (320px)**: AI Progress panel showing real-time steps
    - Step-by-step progress display
    - Active step highlighting with cyan glow
    - Completed steps with green checkmarks
    - Error states with red indicators
    - Example prompts at bottom
  - **Right Panel**: Live preview with Replit-style browser chrome
  - **Bottom Input Bar**: Full-width prompt input with gradient generate button
  - Dark theme matching Replit aesthetic
- **Advanced Workflow Components** ⭐ NEW:
  - `AIThinkingDisplay.js` - Shows 🤔 analysis phase with request breakdown, components list, file structure, complexity
  - `LiveProgressIndicator.js` - Animated progress with ✓/⟳/⏳ icons, percentages, step details
  - `LoadingPreview.js` - Instant animated preview with rotating code icon, progress bar, floating status icons
  - `StatusDashboard.js` - Live status panel showing current task, files modified, dependencies, optimizations, ETA
- `PreviewPane.js` - Sandpack preview with Replit-style browser chrome

### Backend Architecture

**API Layer: Next.js API Routes**

**Core Endpoints**:

1. **`/api/generate`** - Simple Code Generation
   - Single-file React component generation
   - Uses OpenRouter/OpenAI
   - Quick generation mode

2. **`/api/generate-project`** - Template-Based Generation
   - Multi-file projects from templates
   - Uses LangChain orchestrator
   - Structured JSON templates

3. **`/api/generate-fullstack`** - Multi-AI Full-Stack Generation ⭐ NEW
   - **Planning AI**: Creates architecture and file plan
   - **Code Generation AI**: Generates each file
   - **Validation AI**: Reviews and fixes code
   - Returns complete project with dependencies

4. **`/api/templates`** - Template Management
   - Lists available templates
   - Retrieves template definitions
   - Supports categories (fullstack, template, marketing)

5. **`/api/save`** - Project Persistence
   - Saves projects to Supabase
   - Stores as JSON with metadata

6. **`/api/deep-search`** - Deep Web Search ⭐ NEW
   - Multi-source search (DuckDuckGo, Wikipedia, GitHub)
   - Aggregates and ranks results
   - Returns structured JSON with relevance scores

7. **`/api/n8n-workflow`** - n8n Automation Integration ⭐ NEW
   - Triggers n8n workflows via webhook
   - Supports local automation fallback
   - Returns workflow execution results

8. **`/api/generate-video`** - Actual Video Generation ⭐ NEWEST
   - **Method 1**: Hugging Face text-to-video (real MP4 files with HUGGINGFACE_API_KEY)
   - **Method 2**: 12-frame animated sequences @ 10 FPS (1.2s smooth loops)
   - Automatic fallback from HF to Pollinations
   - Returns video data as base64 or frame URLs
   - 100% free, graceful error handling

9. **`/api/automate-workflow`** - AI Workflow Automation ⭐ NEW
   - Uses DeepSeek AI to break down complex requests
   - Returns structured workflow (code/image/video/data steps)
   - Automatic execution of each step type
   - Real-time progress tracking

### AI Orchestration Layer

**Multi-AI Orchestrator** (`lib/multiAIOrchestrator.js`)

Uses **3 different FREE AI models** working in sequence:

1. **Planning AI: Google Gemini Flash 1.5** (Temperature: 0.3) - FREE
   - Creates project architecture plans
   - Designs file structure and dependencies
   - Plans implementation strategy

2. **Code Generation AI: Meta Llama 3.2 3B** (Temperature: 0.5) - FREE
   - Generates production-ready code
   - Creates individual files
   - Follows project context

3. **Validation AI: Google Gemini 8B** (Temperature: 0.3) - FREE
   - Reviews code for errors
   - Fixes issues automatically
   - Ensures integration across files

**Workflow**:
```
User Prompt
    ↓
Planning Phase (Reasoning AI)
    ↓
Generation Phase (Code AI) → For each file
    ↓
Validation Phase (Validation AI) → Fix issues
    ↓
Complete Project with Dependencies
```

**LangChain Integration**:
- Uses `LLMChain` for structured prompts
- `PromptTemplate` for consistent formatting
- Supports multiple AI providers (OpenRouter, OpenAI)

### Template System

**Template Manager** (`lib/templateManager.js`)

**Available Templates**:

1. **Full-Stack Application** (`templates/fullstack-app.json`)
   - Frontend: React with routing, state management
   - Backend: Express.js REST API
   - Files: App.js, components, server, routes, package.json

2. **CV/Resume Builder** (`templates/cv-template.json`)
   - Professional CV components
   - Sections: Header, Experience, Education, Skills
   - Print-friendly styling

3. **Landing Page** (`templates/landing-page.json`)
   - Hero section, features grid, pricing table
   - Contact form with validation
   - Responsive design

**Template Structure**:
```json
{
  "name": "Template Name",
  "description": "...",
  "category": "fullstack|template|marketing",
  "files": [
    {
      "path": "...",
      "type": "...",
      "prompt": "AI generation prompt" OR "content": {...}
    }
  ],
  "automationSteps": ["..."]
}
```

### Data Storage

**Database: Supabase (PostgreSQL)**

**Schema**:
- `projects` table:
  - `id` (uuid, primary key)
  - `name` (text) - Project name
  - `owner_id` (uuid) - For future auth
  - `code` (text) - JSON stringified files array
  - `created_at` (timestamptz)

**Storage Strategy**:
- Now supports multi-file projects (stored as JSON)
- Each project contains array of file objects with path, content, type
- Dependencies tracked per project

### Authentication & Authorization

**Current State**: No authentication
- Ready for Supabase Auth integration
- `owner_id` field prepared for future use

### Configuration Management

**Environment Variables**:
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anon key
- `OPENROUTER_API_KEY` - FREE OpenRouter API key (sign up at openrouter.ai)
- `HUGGINGFACE_API_KEY` - FREE Hugging Face token for real video generation (optional)

**FREE AI Models Used** (Updated October 2025):
- **Planning**: `deepseek/deepseek-chat-v3-0324:free` on OpenRouter (100% FREE)
- **Code Generation**: `deepseek/deepseek-chat-v3-0324:free` on OpenRouter (100% FREE)
- **Validation**: `deepseek/deepseek-r1-distill-llama-70b:free` on OpenRouter (100% FREE)
- **Video Generation**: `ali-vilab/text-to-video-ms-1.7b` on Hugging Face (100% FREE with token)

**Note**: All services are FREE to create accounts - no payment ever required! Get free tokens at openrouter.ai and huggingface.co/settings/tokens

## External Dependencies

### Third-Party Services (All FREE)

1. **OpenRouter** (`https://openrouter.ai/api/v1/chat/completions`)
   - AI model aggregator with 100% FREE models
   - FREE account signup (no credit card)
   - Currently using: `google/gemini-flash-1.5`, `meta-llama/llama-3.2-3b-instruct:free`, `google/gemini-flash-1.5-8b`
   - All models completely FREE

2. **Supabase**
   - PostgreSQL database
   - Real-time capabilities
   - Authentication ready
   - Free tier: 500MB database, 50K monthly active users

3. **Replit** (Hosting)
   - Cloud IDE and hosting
   - Auto-deployment
   - Free tier available

### NPM Packages

**Core Framework**:
- `next@14.0.0` - React framework
- `react@18.2.0` / `react-dom@18.2.0`

**AI & Orchestration** ⭐ NEW:
- `langchain@^0.3.0` - AI workflow orchestration
- `@langchain/openai@^0.3.0` - OpenAI integration
- `@langchain/core@^0.3.0` - Core LangChain utilities
- `openai@^4.0.0` - OpenAI SDK
- `zod@^3.0.0` - Schema validation

**Code Editing & Preview**:
- `@monaco-editor/react@^4.4.6` - VS Code editor
- `@codesandbox/sandpack-react@^2.13.0` - Live preview

**Styling & Animation**:
- `tailwindcss@^3.4.0` - Utility CSS
- `framer-motion@^7.6.0` - Animations
- `react-icons@^5.5.0` - Icon library

**HTTP & Database**:
- `axios@^1.4.0` - HTTP client
- `@supabase/supabase-js@^2.11.0` - Supabase client

## Free Tools Stack

**Complete Free Stack for Full-Stack Development**:

| Tool/Resource | Purpose | Cost |
|---------------|---------|------|
| **Replit** | Cloud IDE, hosting | Free tier |
| **Supabase** | Database, Auth, Storage | Free tier (500MB) |
| **OpenRouter** | AI Models (Gemini Flash, Llama 3.2, etc.) | Free tier (100% FREE models) |
| **LangChain** | AI Orchestration | Free (open source) |
| **Next.js** | Framework | Free |
| **TailwindCSS** | Styling | Free |
| **Sandpack** | Live Preview | Free |
| **Monaco Editor** | Code Editor | Free |

## Key Features

✅ **Multi-AI Reasoning Chain**
- Planning → Generation → Validation → Execution
- 3 specialized AI models working together
- Automatic error detection and fixing

✅ **Template-Based Generation**
- Pre-built agentic templates
- Full-stack apps, CV builders, landing pages
- Customizable automation workflows

✅ **Replit-Style IDE**
- File explorer with tree view
- Code editor (Monaco)
- Live preview with browser chrome
- Console panel for logs

✅ **Export & Save**
- Download projects as JSON
- Save to Supabase database
- Project history and versioning

✅ **100% Free Stack**
- All services have free tiers
- No hidden costs
- Production-ready output

## Development & Deployment

**Hosting**: Replit (port 5000)
**Build**: `npm run build`
**Dev**: `npm run dev -p 5000`
**Deploy**: Automatic on Replit

## Future Enhancements

- [ ] Real-time collaboration
- [ ] GitHub integration for direct repo creation
- [ ] More templates (SaaS, E-commerce, Blog)
- [ ] Claude/Gemini/Llama model support
- [ ] n8n/Make.com webhook automation
- [ ] Email/Slack notifications on completion
- [ ] User authentication with Supabase Auth
- [ ] Project forking and sharing

## Notes

- All AI orchestration happens server-side for security
- API keys never exposed to client
- Generated code is production-ready
- Multi-file projects fully supported
- Templates are JSON-based and easily extensible
