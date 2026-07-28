# Dhanush NC — Retro Portfolio

A Windows 95/98 desktop simulation portfolio for a Data Analyst job seeker. Built with React, Vite, and [react95](https://react95.io).

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build & Deploy

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder to Vercel, Netlify, or any static host.

## Editing Content (No Code Changes Needed)

All portfolio content lives in JSON files under `src/data/`:

| File | What to edit |
|------|-------------|
| `profile.json` | Name, bio, location, email, LinkedIn, GitHub, education, certifications |
| `projects.json` | Project cards (title, description, tech tags, links) |
| `skills.json` | Skills categories and education |
| `faq.json` | Chatbot Q&A pairs, greeting, suggestions |
| `recycleBin.json` | Easter egg "deleted" projects |

## Project Structure

```
src/
├── apps/           # Window content (About, Resume, Projects, etc.)
├── components/     # Desktop, Taskbar, Window manager, Boot screen
├── config/         # Desktop icon definitions
├── data/           # Editable JSON content
├── hooks/          # Window manager, mobile detection, sound toggle
├── services/       # Chat FAQ engine (swap for LLM later)
└── types/          # TypeScript interfaces
```

## Features

- **Desktop simulation** — draggable/resizable windows, taskbar, Start menu, live clock
- **Boot screen** — brief retro Windows 95 startup animation
- **7 desktop apps** — About Me, Resume, Projects, Skills, Chat, Contact, Recycle Bin
- **FAQ chatbot** — rule-based Q&A (structured for easy LLM swap later)
- **Mobile fallback** — full-screen card layout on screens < 768px
- **Sound toggle** — off by default (🔇 in taskbar)

## Upgrading the Chatbot to an LLM

Replace `getBotResponse()` in `src/services/chatService.ts` with an async API call. The `ChatApp` component only calls that function — no other changes needed.

## Tech Stack

- React 19 + TypeScript
- Vite 6
- react95 + styled-components
- Static deploy (Vercel/Netlify ready)
