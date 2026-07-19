# CortexAI – Smart Context-Aware AI Assistant

> A PromptWars submission. An intelligent AI assistant with a modular decision engine, intent classification, context memory, and a premium glassmorphism UI.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Tests-Vitest-6e9f18?logo=vitest)](https://vitest.dev/)

---

## 🧠 Overview

CortexAI goes beyond a simple chatbot. Instead of forwarding every message blindly to an LLM, it runs each request through an intelligent **Decision Engine** that:

1. **Validates & sanitizes** the input (Zod + custom rules)
2. **Detects intent** (Greeting, Coding, Summarization, etc.)
3. **Makes a routing decision** — answer directly, ask clarification, or call the AI
4. **Builds an optimized prompt** with persona, context, and conversation history
5. **Calls the LLM** only when necessary (cost & latency efficient)

---

## ✨ Features

| Feature | Details |
|---|---|
| 🎯 Intent Detection | Classifies 8 intents using heuristics |
| 🧩 Decision Engine | Routes to direct answer, clarification, or AI |
| 🧠 Context Memory | Maintains up to 20-message conversation history |
| 🔒 Input Validation | Zod schemas + SQL injection + HTML sanitization |
| 🎨 Glassmorphism UI | Premium frosted-glass design with animations |
| ✍️ Markdown Rendering | Full markdown + syntax-highlighted code blocks |
| 📋 Copy & Export | Copy responses, export full conversation |
| 🌐 Accessible | WCAG AA, keyboard navigation, ARIA labels |
| ✅ Unit Tested | 14 passing tests across all core modules |

---

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict)
- **Styling**: TailwindCSS v4 + custom CSS
- **Animations**: Framer Motion
- **AI**: Vercel AI SDK + Google Gemini
- **Validation**: Zod
- **Testing**: Vitest
- **Icons**: Lucide React
- **Markdown**: react-markdown + react-syntax-highlighter

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- A Google Gemini API key ([Get one here](https://aistudio.google.com/apikey))

### Installation

```bash
git clone <your-repo-url>
cd PromptWars
npm install
```

### Environment Setup

Create a `.env.local` file:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 🗂 Folder Structure

```
src/
  app/
    api/chat/route.ts   # Main API + Decision Engine orchestration
    page.tsx            # Chat interface
    layout.tsx          # Root layout
    globals.css         # Design system
  components/
    chat/
      MessageBubble.tsx # Markdown + code rendering
      InputArea.tsx     # Auto-resize input
      TypingIndicator.tsx
      EmptyState.tsx
    ui/
      Navbar.tsx        # Header with status & actions
      AnimatedBackground.tsx
  lib/
    ai/prompt.ts        # Prompt builder
    engine/
      intent.ts         # Intent detection
      decision.ts       # Decision engine
    memory/index.ts     # Conversation context store
    validation/index.ts # Zod schemas + sanitization
    types/index.ts      # Shared TypeScript types
  tests/
    unit/
      intent.test.ts
      validation.test.ts
      decision.test.ts
```

---

## 🧪 Testing

```bash
npm run test
```

**14 tests pass** across intent detection, validation, and decision engine.

---

## 🔒 Security

- All inputs validated with **Zod**
- HTML tag stripping to prevent XSS
- SQL injection pattern detection
- API key stored in **environment variable only**
- No secrets in codebase

---

## 📊 Architecture Flow

```
User Input
  ↓
Validation & Sanitization (Zod)
  ↓
Intent Detection
  ↓
Decision Engine
  ├─ ANSWER_DIRECTLY → Return cached/static response
  ├─ ASK_CLARIFICATION → Ask user for more info
  ├─ REJECT → Refuse malicious input
  └─ CALL_AI → Prompt Builder → LLM → Validate → Respond
```

---

## 📄 License

MIT
