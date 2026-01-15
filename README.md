# 🤖 Agent OS

<div align="center">

![Agent OS](https://img.shields.io/badge/Agent%20OS-Demo%20Platform-blueviolet?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss)

**An interactive macOS-style desktop simulation for demonstrating AI agent patterns and concepts.**

*Built for the **Building Better Agents** workshop*

[Live Demo](#deployment) · [Getting Started](#getting-started) · [Architecture](#architecture) · [Contributing](#contributing)

</div>

---

## 📖 Overview

Agent OS is an educational demo platform that simulates a macOS desktop environment to teach fundamental AI agent concepts. Each "app" in the OS demonstrates different agent patterns, from basic script execution to advanced autonomous decision-making with approval workflows.

### Who Is This For?

| Audience | Value |
|----------|-------|
| **Developers** | Learn agent architecture patterns through hands-on examples |
| **Project Managers** | Understand AI autonomy vs. trust tradeoffs for product decisions |
| **Designers** | Explore UX patterns for AI transparency and human-in-the-loop workflows |
| **Workshop Attendees** | Interactive playground for the Building Better Agents curriculum |

---

## ✨ Key Features

### 🖥️ macOS Desktop Experience
- **Window Management** — Drag, resize, minimize, maximize, and close windows
- **Dock** — App launcher with running indicators and magnification effects
- **Menu Bar** — System controls, time display, and app-specific menus
- **Spotlight Search** — Quick app launching with `⌘ + Space`
- **Launchpad** — Grid view of all available apps
- **Control Center** — System toggles and settings
- **Desktop Widgets** — Clock and calendar widgets
- **Animated Wallpapers** — Dynamic aurora background effects
- **Context Menus** — Right-click actions throughout the interface
- **Boot Screen** — Authentic startup animation

### 🤖 Agent Demonstrations

| App | Concept | What It Teaches |
|-----|---------|-----------------|
| **Terminal** | Script vs. Agent Mode | Compare deterministic scripts with AI interpretation |
| **Calendar** | Four Pillars | Intent, Memory, Tools & Feedback loops |
| **Docker** | Autonomy vs. Trust | Adjustable independence with approval workflows |
| **Notes** | Specialization | Why focused agents outperform generalists |

### 🔐 Agent Governance
- **Global Agent Toggle** — Enable/disable AI features system-wide
- **Per-App Settings** — Fine-grained control over each app's AI behavior
- **Approval Workflow** — Modal prompts for high-risk agent actions
- **Action History** — Audit trail of all agent decisions
- **Reasoning Display** — Transparent AI thinking process

---

## 🏗️ Architecture

```
agent-os/
├── app/                      # Next.js App Router
│   ├── api/agent/            # AI agent API routes
│   │   ├── route.ts          # Streaming agent responses
│   │   └── generate/route.ts # One-shot text generation
│   ├── globals.css           # Design system & tokens
│   ├── layout.tsx            # Root layout with fonts
│   └── page.tsx              # Main entry point
├── components/
│   ├── apps/                 # Individual app implementations
│   │   ├── terminal.tsx      # Script vs Agent demo
│   │   ├── calendar.tsx      # Four Pillars demo
│   │   ├── docker.tsx        # Autonomy slider demo
│   │   ├── notes.tsx         # AI categorization demo
│   │   ├── finder.tsx        # File browser
│   │   ├── safari.tsx        # Web browser
│   │   ├── messages.tsx      # Chat interface
│   │   ├── music.tsx         # Music player
│   │   ├── photos.tsx        # Photo gallery
│   │   ├── vscode.tsx        # Code editor
│   │   ├── git-bash.tsx      # Git terminal
│   │   └── settings.tsx      # System preferences
│   ├── ui/                   # Reusable UI primitives (Radix-based)
│   ├── widgets/              # Desktop widgets
│   ├── macos-desktop.tsx     # Main desktop orchestrator
│   ├── window.tsx            # Draggable window component
│   ├── dock.tsx              # App dock
│   ├── menu-bar.tsx          # Top menu bar
│   ├── spotlight.tsx         # Search overlay
│   ├── launchpad.tsx         # App grid
│   ├── approval-modal.tsx    # Agent action approval
│   └── tutorial-popup.tsx    # Guided tour
├── lib/
│   ├── agent-context.tsx     # Global agent state management
│   ├── db.ts                 # Neon Postgres connection
│   └── utils.ts              # Utility functions
├── scripts/
│   └── 001_create_agent_tables.sql  # Database schema
└── public/                   # Static assets & wallpapers
```

### State Management

The agent system uses React Context (`AgentProvider`) to manage:

```typescript
interface AgentState {
  globalEnabled: boolean           // Master toggle
  terminalMode: 'script' | 'agent' // Terminal behavior
  calendarAssistantEnabled: boolean
  dockerAutonomyLevel: number      // 0-100 slider
  notesAiEnabled: boolean
  pendingActions: AgentAction[]    // Awaiting approval
  actionHistory: AgentAction[]     // Audit trail
  currentThinking: string | null   // Live reasoning
  isProcessing: boolean
}
```

### API Routes

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/agent` | POST | Stream AI responses with tool calling |
| `/api/agent/generate` | POST | One-shot text generation |

Both routes use the Vercel AI SDK with Claude Sonnet as the underlying model.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.17+ or **Bun** 1.0+
- **Neon Database** account (optional, for persistence)
- **Anthropic API Key** (for AI features)

### Installation

```bash
# Clone the repository
git clone https://github.com/RitualChain/agent-os.git
cd agent-os

# Install dependencies
bun install
# or
npm install

# Set up environment variables
cp .env.example .env.local
```

### Environment Variables

```env
# Required for AI features
ANTHROPIC_API_KEY=your_anthropic_api_key

# Optional: Database persistence
DATABASE_URL=postgres://user:pass@host/database
```

### Development

```bash
# Start the development server
bun dev
# or
npm run dev

# Open http://localhost:3000
```

### Build & Production

```bash
# Create production build
bun run build

# Start production server
bun run start
```

---

## 🎨 Design System

Agent OS uses a custom design system inspired by macOS with full dark/light mode support.

### Glassmorphism Tokens

```css
--glass-bg: oklch(1 0 0 / 72%);
--glass-blur: 40px;
--glass-saturate: 180%;
--glass-border: oklch(1 0 0 / 60%);
```

### Semantic Colors

| Token | Purpose |
|-------|---------|
| `--agent-primary` | AI/Agent-related UI elements |
| `--success` | Positive actions, confirmations |
| `--warning` | Caution states, approval prompts |
| `--info` | Informational highlights |
| `--destructive` | Errors, dangerous actions |

### Terminal Theming

The terminal has dedicated tokens for syntax highlighting and agent reasoning display:

```css
--terminal-bg           /* Dark background */
--terminal-foreground   /* Green text */
--terminal-agent-thought /* Purple AI reasoning */
--terminal-agent-decision /* Blue AI decisions */
```

### Utility Classes

```css
.glass         /* Standard glassmorphism */
.glass-elevated /* Higher z-index glass */
.glass-subtle   /* Subtle transparency */
.glass-border   /* Frosted border effect */
```

---

## 📱 Responsive Design

Agent OS is fully responsive with mobile-first considerations:

| Breakpoint | Behavior |
|------------|----------|
| `< 768px` | Fullscreen windows, hidden widgets, compact dock |
| `≥ 768px` | Floating windows, visible widgets, full dock |

---

## 🧪 Demo Walkthrough

### Terminal: Determinism Demo

1. Open **Terminal** from the dock
2. Click **"Run Demo"** or type `demo`
3. Watch the comparison between:
   - **Script Mode**: Deterministic `5 + 3 = 8` (always)
   - **Agent Mode**: Interprets "help with 5 and 3" differently each run

### Calendar: Four Pillars

1. Open **Calendar** from the dock
2. Try natural language: "Meeting with Sarah tomorrow at 3pm"
3. Observe the four pillars in action:
   - **Intent**: Parses your request
   - **Memory**: Remembers patterns
   - **Tools**: Creates the event
   - **Feedback**: Confirms success

### Docker: Trust Levels

1. Open **Docker** from the dock
2. Adjust the **Autonomy Slider** (0-100%)
3. Try container actions at different levels:
   - **Low (0-30%)**: Every action requires approval
   - **Medium (30-70%)**: Routine actions auto-approve
   - **High (70-100%)**: Full autonomy, notification only

### Notes: Specialization

1. Open **Notes** from the dock
2. Create a new note with content
3. Enable **AI Categorization**
4. Watch the specialized agent suggest folders, tags, and summaries

---

## 📊 Database Schema

For persistent features, Agent OS uses Neon Postgres:

```sql
-- Agent memory for learned patterns
agent_memory (app_id, memory_type, key, value)

-- Audit trail of all decisions
agent_actions_log (app_id, action_type, autonomy_level, approved, reasoning)

-- Per-app user preferences
user_preferences (app_id, autonomy_level, settings)

-- Calendar events
calendar_events (title, start_time, end_time, created_by_agent)

-- Notes with AI metadata
notes (title, content, folder, tags, ai_summary, ai_category)
```

Run migrations:

```bash
# Using Neon CLI or your preferred Postgres client
psql $DATABASE_URL < scripts/001_create_agent_tables.sql
```

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 15.5 (App Router) |
| **Runtime** | React 19, TypeScript 5 |
| **Styling** | Tailwind CSS 4, CSS Variables |
| **Animation** | Framer Motion 12 |
| **UI Primitives** | Radix UI |
| **AI** | Vercel AI SDK, Claude Sonnet |
| **Database** | Neon Postgres |
| **Analytics** | Vercel Analytics |
| **Package Manager** | Bun (recommended) or npm |

---

## 🚢 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/RitualChain/agent-os)

1. Click the button above
2. Add environment variables
3. Deploy!

### Self-Hosted

```bash
# Build the application
bun run build

# Start with Node.js
bun run start

# Or use Docker
docker build -t agent-os .
docker run -p 3000:3000 agent-os
```

---

## 🤝 Contributing

We welcome contributions! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Commit** changes: `git commit -m 'Add amazing feature'`
4. **Push** to branch: `git push origin feature/amazing-feature`
5. **Open** a Pull Request

### Development Guidelines

- Follow the existing code style (Prettier + ESLint)
- Add TypeScript types for all new code
- Use semantic tokens from the design system
- Test on both light and dark modes
- Ensure mobile responsiveness

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Apple** — For the macOS design inspiration
- **Vercel** — For the AI SDK and hosting platform
- **Anthropic** — For Claude, powering the agent demos
- **Radix UI** — For accessible UI primitives
- **Building Better Agents Workshop** — The curriculum this demo supports

---

<div align="center">

**Made with ❤️ for the AI agent community**

[⬆ Back to Top](#-agent-os)

</div>
