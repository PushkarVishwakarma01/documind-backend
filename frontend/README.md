# DocuMind — Frontend

A ChatGPT/Claude/Notion-AI-style chat interface for talking to your career documents (resumes, job descriptions, notes), built with React, Tailwind CSS v4, and Framer Motion.

## Stack

- React 19 + Vite
- Tailwind CSS v4 (`@theme` tokens, see `src/index.css`)
- Framer Motion (drawer + micro-interactions)
- lucide-react (icons)
- react-markdown + remark-gfm (formatted AI responses)

## Getting started

```bash
npm install
npm run dev
```

## Project structure

```
src/
  components/
    TopNav.jsx           top bar: logo, search, notifications, theme, avatar
    Sidebar.jsx           chat history, collections, storage, footer links
    ChatArea.jsx           empty state + scrolling message list
    MessageBubble.jsx       user/assistant message rendering + typing indicator
    MarkdownMessage.jsx      markdown -> styled HTML (headings, lists, tables, code)
    ChatInput.jsx          bottom input bar (auto-growing textarea, send)
    PromptChips.jsx         suggested prompt chips on empty state
    DocumentButton.jsx       floating pill button, expands on hover
    DocumentDrawer.jsx       slide-in document/collection picker
  data/
    mockData.js            placeholder chats, documents, collections
  services/
    api.js                  talks to your Spring Boot backend
```

## Connecting the Spring Boot backend

Everything the UI needs from the backend goes through `src/services/api.js`.
Right now every function there resolves mock data after a short delay so the
app is fully usable while the backend is being built.

1. Copy `.env.example` to `.env` and point it at your backend:

   ```
   VITE_API_BASE_URL=http://localhost:8080/api
   ```

2. In `src/services/api.js`, each function has the real `fetch`/`request` call
   already written out in a comment directly above its mock implementation —
   uncomment it and delete the mock line underneath.

3. Suggested REST contract (adjust to taste):

   | Method | Endpoint                        | Purpose                    |
   |--------|----------------------------------|-----------------------------|
   | GET    | /api/chats                      | grouped chat history        |
   | POST   | /api/chats                      | create a new chat           |
   | GET    | /api/chats/{chatId}/messages     | messages for a chat         |
   | POST   | /api/chats/{chatId}/messages     | send message, get AI reply  |
   | GET    | /api/documents                  | list documents              |
   | GET    | /api/collections                | list collections            |
   | POST   | /api/documents/upload            | multipart file upload       |

4. Enable CORS on the Spring Boot side for your dev origin (http://localhost:5173
   by default with Vite) via @CrossOrigin or a global WebMvcConfigurer.

## Notes on the design

- Palette is a warm parchment/moss theme (see the @theme block in
  src/index.css) — intentionally not the default dark+violet AI look or the
  cream+terracotta AI look, to keep DocuMind visually distinct.
- Typography: Fraunces (display/headings) + Inter (body) + JetBrains Mono (code).
- The floating "Documents" button and its slide-out drawer are the signature
  interaction — it expands on hover, shows a live selection count, and the
  drawer slides in with a spring animation via Framer Motion.
- Reduced motion is respected globally (prefers-reduced-motion).
