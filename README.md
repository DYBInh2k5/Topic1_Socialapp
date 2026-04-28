# Vibe — Social Media App

A simple social media app built with React, TypeScript, and Tailwind CSS. Designed in Pencil (Kiro) and implemented as a mobile-first web app.

## Features

- 📰 **Feed** — scrollable list of posts with avatar, username, caption, image placeholder
- ❤️ **Like** — toggle like with live count update
- 💬 **Comment** — comment count display
- 🔗 **Share** — share action with toast notification
- 👤 **Profile** — click any avatar or username to view user profile
- 📊 **Stats** — posts, followers, following counts
- 🗂️ **Tabs** — Bài đăng / Đã lưu / Được gắn thẻ
- 🖼️ **Photo Grid** — 3×2 grid of user posts
- 📖 **Stories Row** — horizontal stories with ring indicator
- 🧭 **Bottom Nav** — pill-style tab bar (Home / Explore / Post / Profile)

## Tech Stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) — build tool
- [Tailwind CSS v3](https://tailwindcss.com/) — styling
- [Lucide React](https://lucide.dev/) — icons
- Font: [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts

## Design

Designed using **Pencil** (Kiro's built-in design tool) with the **Soft Bento / Lavender Mist** style.

Screens:
- Feed Screen
- Profile Screen

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── components/
│   ├── Avatar.tsx        # Reusable avatar with ring support
│   ├── BottomNav.tsx     # Pill-style bottom navigation
│   ├── PostCard.tsx      # Post card with like/comment/share
│   ├── StatusBar.tsx     # Mobile status bar
│   └── StoriesRow.tsx    # Horizontal stories row
├── screens/
│   ├── FeedScreen.tsx    # Main feed
│   └── ProfileScreen.tsx # User profile
├── App.tsx               # Root with navigation state
├── data.ts               # Mock users & posts
├── types.ts              # TypeScript interfaces
└── index.css             # Tailwind + global styles
```

## Screenshots

| Feed | Profile |
|------|---------|
| Stories, posts, actions | Cover, avatar, stats, grid |
