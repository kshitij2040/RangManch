# 🎬 2-Minute Demo Recording Script

## **Setup Before Recording (30 seconds prep)**
1. Open `http://localhost:3000` in browser
2. Have a video file ready for upload (any .mp4 file)
3. Clear browser cache/refresh to show clean state
4. Open terminal to show `npm run dev` running

## **Recording Script (2 minutes)**

### **Introduction (15 seconds)**
> "Hi! I've built VideoTok - a TikTok-like short-form video platform using the T3 stack. Let me demonstrate the key features and architecture."

### **Tech Stack Overview (20 seconds)**
> "This uses Next.js 15 with TypeScript, tRPC for type-safe APIs, Prisma ORM with SQLite database, and Tailwind CSS for responsive design. All running locally with full end-to-end functionality."

### **Live Demo (75 seconds)**

**Landing Page (10 seconds):**
> "Here's our landing page with VideoTok branding and navigation to key features."

**Feed Demonstration (25 seconds):**
> "The feed shows real videos from our database with like functionality, user profiles, and responsive TikTok-style layout. Notice the 'Live Feed' indicator - these are actual database records, not mock data."

**Upload Feature (25 seconds):**
> "Let me upload a new video..." [Upload a video file] 
> "The upload handles file storage, creates database records with metadata, and provides real-time progress feedback."

**End-to-End Flow (15 seconds):**
> "After upload completes, we're redirected to the feed where our new video appears immediately, demonstrating the complete CRUD flow with proper database relationships."

### **Architecture Highlight (10 seconds)**
> "The architecture follows T3 stack best practices: tRPC routers handle API logic, Prisma manages database with proper foreign keys, and React Query provides optimistic updates."

## **Key Points to Highlight During Demo:**
- ✅ **Full T3 Stack Implementation** - Next.js, tRPC, TypeScript, Tailwind, Prisma
- ✅ **Real Database Integration** - SQLite with proper relationships
- ✅ **Working File Upload** - Video files stored and served
- ✅ **Interactive Features** - Like buttons, responsive design
- ✅ **Type Safety** - End-to-end TypeScript
- ✅ **Modern Architecture** - App Router, React Query, tRPC

## **Recording Tips:**
- Keep browser window clean (close dev tools)
- Speak clearly and at moderate pace
- Show loading states and real-time updates
- Highlight the "Live Feed ✨" text to emphasize real data
- End with confidence about production readiness