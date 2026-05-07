# Prism — Liquid Glass Blog Editor (PRD)

## Original Problem Statement
Use react, redux, shadcn, typescript to generate a static website where I can write blog posts. There should be convenience to make text/font/design/color changes for each line/word, arrangement to enter code snippets etc. — like a full-fledged content writing tool. Same for writing the title. Arrangements to insert links, including links with different design styles. After writing, the post will be published on the same site. Options to edit and delete each post. Static for now (no auth, no persistence). Add later: production-ready features. Good UI with nice animations, dark/light theme changer, hover effects.

## User Choices
- Rich text editor: Tiptap
- Theme: Glassmorphism with subtle animations
- Code support: Syntax highlighting + language picker + copy button
- Blog features: Cover image, tags, reading time, edit/delete (all)
- Persistence: Redux only (lost on refresh) — by design

## Architecture
- React 19 + CRA (craco) — TypeScript not used; project template is JSX-based with shadcn .jsx components. (Move to TS in a future phase.)
- Redux Toolkit for state (`blogSlice`, `themeSlice`)
- Tiptap editor with extensions: StarterKit, TextStyle, Color, FontFamily, Underline, Highlight (multicolor), TextAlign, Link, Image, Placeholder, Typography, CodeBlockLowlight (with lowlight + custom NodeView for language picker + copy)
- Framer Motion for page transitions and card hover lift
- Tailwind + shadcn UI (Button, Input, Popover, Select, Badge, AlertDialog, Separator, Sonner)
- Lucide icons
- Routes: `/` (feed), `/editor` (new), `/editor/:id` (edit), `/post/:id` (read)

## What's been implemented (2026-02)
- Glassmorphic floating navbar with brand, theme toggle (Sun/Moon), and Write CTA
- Animated mesh background swap on dark/light theme change
- Home: hero, search input, tag filter pills, responsive grid of blog cards (3 seed posts)
- BlogCard: cover, tags, date, reading time, title (HTML rendered), excerpt, edit/delete (AlertDialog confirmation)
- Editor: cover image upload (FileReader -> data URL), compact title editor with formatting, tag input with chips, full-featured body editor toolbar (font, size headings, B/I/U/S, color, highlight, alignment, lists, blockquote, code block, inline code, HR, image, link with 4 style presets, clear formatting, undo/redo)
- Code blocks: language dropdown + Copy button (top-right) with syntax highlighting via lowlight (atom-one-dark theme)
- Link popover with multi-style options (Default / Bold / Italic underline / Pill)
- PostView: cover, formatted title (HTML), date + reading time, tags, content with read-prose styles, edit/delete actions, "Write your own" CTA
- Sonner toasts for publish / update / delete
- Page transition + card hover lift animations

## Tested (iteration 1) — 92% frontend success
Fixes applied after testing:
- Removed duplicate Tiptap extensions (Link, Underline) by configuring StarterKit with `link: false, underline: false`.
- Title editor now starts empty and uses the Placeholder extension instead of pre-filled content.

## Backlog (P0/P1/P2)

### P0 — Production hardening
- Backend persistence: FastAPI + MongoDB models for posts (title HTML, content HTML, cover URL, tags, readingTime, createdAt, slug)
- Image hosting via object storage (replace base64 with uploaded URLs)
- Authentication (Emergent Google Auth or JWT) with author roles
- Slugs / SEO-friendly URLs and metadata

### P1 — Editor power-ups
- Slash command menu (Notion-style /)
- Markdown shortcuts and import/export
- Embeds (YouTube, Tweet, CodePen)
- Auto-save drafts (per-author)
- Cover image position/crop and unsplash search
- Comments (after auth)

### P2 — Discovery & polish
- Author profiles & bios
- Likes / saves / share
- Newsletter / RSS
- Reading list / bookmarks
- Analytics for authors (views, read time)

## Next Tasks (after MVP review)
1. Wire FastAPI + MongoDB CRUD endpoints
2. Migrate Redux slice to RTK Query / fetch on mount
3. Add object storage uploads for images
4. Add auth + per-user post ownership
