# 📸 Minimalist Instagram Clone with Gemini AI Engine

A fully responsive, production-ready, minimalist full-stack Instagram clone web application built using the latest **React**, **Vite**, **Express**, and **TypeScript**, powered by **Gemini 3.5 Flash** for organic content amplification (AI Caption Writer and Dynamic Direct Message Virtual Personas).

## ✨ Core Features

1. **🔒 Secure Authentication Simulation**
   - Immersive customized signup/login screen.
   - Customizable avatar options, bio, website link, and credential validation.

2. **📰 Beautiful News Feed**
   - Designed strictly around the *Clean Minimalism* layout guides.
   - Dual columns: beautiful 470px wide visual cards paired with a 320px desktop sidebar with system recommendations.
   - Infinite scroll simulation, interactive like counters, customized comments submission tray, and saving/bookmarking system.

3. **🎭 Active Virtual Stories**
   - Active story circles with beautiful customizable color linear-gradients.
   - Full-screen temporary stories progression slideshow.
   - Slide duration controller and direct story reply box.

4. **💬 Gemini AI Powered Direct Messages**
   - Multi-persona conversation system: chat with *Waffles the Cat*, *Chef Marco Bruno*, or *Alex Rivera*.
   - Live character text generation. Gemini dynamically mimics specific biographies and moods to reply instantly using custom instructions.

5. **✨ AI Post Caption Enhancer**
   - Custom post creation modal.
   - Select premium pre-loaded photo placeholders, or insert safe custom URLs.
   - Generates responsive, high-engagement headlines, proper emoji selections, and corresponding hashtags with a single click.

---

## 🛠️ Tech Stack & Directory Structure

- **Frontend:** React 19, TSX, Tailwind CSS, Lucide icons.
- **Backend:** Node.js, Express, tsx.
- **AI Engine:** `@google/genai` (utilizing Gemini 3.5 Flash).
- **Compilation:** `esbuild` for high-performance server packaging.

```bash
├── server.ts               # Core full-stack Express server and Gemini Proxy Routes
├── package.json            # Deployment scripts and workspace configurations
├── src/
│   ├── main.tsx            # React application entry node
│   ├── App.tsx             # Root template & state container
│   ├── types.ts            # Absolute Type definitions for Feed, Chats, & Profile
│   ├── data/
│   │   └── initialData.ts  # Seed database (Users, Posts, Stories, & Notifications)
│   └── components/
│       ├── Sidebar.tsx     # Desktop fixed navigation rail matching standard Instagram
│       ├── BottomNav.tsx   # Mobile-friendly low-vibration navigation sheet
│       ├── WelcomeScreen.tsx# Access-gate credentials authenticator mockup
│       ├── FeedView.tsx    # Scrollable posts, stories list, and right suggested tray
│       ├── StoryView.tsx   # Top story lines, progress bars, and reply box
│       ├── MessagesView.tsx# Direct messaging lists & chat reply engine
│       ├── ExploreView.tsx # Search, trending hashtags, suggested creators list
│       ├── ProfileView.tsx # Custom editable bio, photos, saved posts drawer
│       └── CreatePostModal.tsx# Media selector & Gemini AI caption writer
```

---

## 🚀 Environment Variables

Create a local `.env` matching `.env.example` to supply configuration settings:

```env
# Gemini API Key for proxy calls
GEMINI_API_KEY="your_actual_gemini_api_key"

# Deployed Service domain
APP_URL="your_rendered_service_url"
```

---

## 📦 Deployment Guides

### 1. Vercel (Frontend only or Serverless Functions)
- Import the repository on [Vercel](https://vercel.com).
- Add the `GEMINI_API_KEY` configuration inside Environment Variables.
- Vercel automatically honors `package.json` compilation scripts.

### 2. Render / Cloud Run (Full-Stack Container)
- Link the repository to [Render](https://render.com) or Cloud Run.
- Configure build command to: `npm run build`
- Configure start command to: `npm run start`

---

## ⚡ Mock Database Schema (Primary models)

These interfaces map to PostgreSQL/Prisma or Firebase objects:

```typescript
export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  website?: string;
  followersCount: number;
  followingCount: number;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  image: string;
  caption: string;
  likes: number;
}
```
