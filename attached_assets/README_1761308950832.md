# DevIgnite AI - Full Stack Starter (Full-Stack Mode)

This archive contains a ready-to-upload starter for **DevIgnite AI (powered by KiyuHub)**.
It's designed to run on Replit, StackBlitz, or be deployed to Vercel after you add environment variables.

## What is included
- Next.js minimal app (pages router)
- Tailwind CSS + Framer Motion
- Monaco Editor component
- Sandpack preview integration
- Supabase client and API endpoints (save/generate)
- Flowise placeholder file
- n8n workflow template (placeholder)
- `.env.local.example` showing required keys

## Quick start (Replit)
1. Upload this folder to Replit (Import ZIP) or create a new Repl and copy files.
2. In Replit > Secrets, add:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - OPENROUTER_API_KEY
   - FLOWISE_URL (optional)
3. Run: `npm install`
4. Run: `npm run dev`
5. Open the preview and visit `/` and `/builder`

## Notes
- This starter stores generated code as a single text blob in Supabase `projects` table.
- For production, follow the guide to parse outputs into multiple files, enable Auth, and deploy to Vercel.
