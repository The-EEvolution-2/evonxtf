# Frontend Application (`evonxtf`)

Modern, high-performance web client for the EEvolution platform built with Next.js and React.

---

## 🛠 Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Language | **TypeScript** | End-to-end type safety & developer experience |
| Framework | **Next.js (App Router)** | SSR, RSC, Server Actions, file-based routing |
| Core Library | **React** | Component-driven UI architecture |
| Styling | **Tailwind CSS** | Utility-first, responsive design system |
| UI Components | **shadcn/ui** | Accessible, customizable component primitives |
| Client State | **Zustand** | Lightweight global client-side state |
| Server State & Caching | **TanStack Query** | Asynchronous data fetching, caching, synchronization |
| Animations & Transitions | **Motion** (Framer Motion) | Fluid, premium user interactions |
| Form Validation | **Zod + React Hook Form** | Type-safe form handling and schema validation |
| Authentication Client | **Better Auth / Auth.js** | Client session management & social auth integration |
| Analytics | **PostHog** | Product analytics, user behavior tracking, session replay |
| Deployment | **Vercel / Cloudflare** | Edge delivery, global CDN, automated deployments |

---

## 👥 Role-Based UI & Access Control

Frontend views, navigation bars, and action triggers are partitioned according to the user's role:

- `SUPER_ADMIN` – Full system management dashboards & audit logs
- `ADMIN` – Management consoles (Users, Settings, Reports)
- `MODERATOR` – Content moderation queues and safety tools
- `MENTOR` – Mentor schedules, booking management, student reviews
- `ALUMNI` – Alumni network, mentorship opportunities, community spaces
- `STUDENT` – Student dashboard, learning resources, event enrollment
- `EVENT_ORGANIZER` – Event creation tools, attendee rosters, check-in portals
- `CONTENT_EDITOR` – Rich text editor, article drafts, publishing workflows

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```
