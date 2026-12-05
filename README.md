# Sohay

Community-driven platform to create, join and track social service events in your neighbourhood.

**Live site:** https://your-sohay-client.vercel.app

## Features

- Host events (title, type, location, photo, future date) and see them go live instantly
- Browse upcoming events with search and type filters; past events are hidden automatically
- Join or leave any event, with joined events listed by date
- Edit or delete only the events you created, protected by JWT on the API
- Email/password and GitHub sign-in, light and dark themes, loading skeletons and a profile page

## Setup

```bash
npm install better-auth mongodb next-themes react-hot-toast lucide-react clsx tailwind-merge
cp .env.example .env.local
npm run dev
```
