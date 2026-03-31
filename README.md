# Frontend UI Admin Kit

**A robust frontend boilerplate for admin panel applications, built with React and Vite.**

## Overview

This repository is a starting point for **admin dashboards** and internal tools. It is meant to **speed up frontend delivery** and be reused as a base across **multiple products**, with routing, auth scaffolding, and a feature-oriented layout already in place.

## Purpose

- Provide a consistent **admin-panel** UX and code organization out of the box.
- Reduce setup time for new products by shipping common patterns (routing, guards, forms, state) early.
- Stay **framework-aligned**: React 18, Vite, and a clear folder structure you can extend per feature.

## Tech stack

| Area | Choice |
|------|--------|
| Runtime / UI | React 18, `.ts` / `.tsx` sources (Vite + `@vitejs/plugin-react`) |
| Build | Vite 6 |
| Styling | Tailwind CSS 4, Emotion, Material UI, Radix UI primitives, `tailwind-merge`, `class-variance-authority` |
| Routing | React Router 7 |
| Forms & validation | React Hook Form, Zod, `@hookform/resolvers` |
| State | Zustand; React Context where appropriate (e.g. auth) |
| Charts & misc | Recharts, Motion, Sonner (toasts), date-fns, and other UI helpers listed in `package.json` |

For the full dependency list, see [`package.json`](package.json).

## Project structure

Code is organized **by feature** under `src/features/<feature-name>/`. Each feature typically follows a **layered** layout:

- **`presentation/`** — Pages, components, stores, and form schemas tied to the UI.
- **`application/`** — Use cases (orchestration of domain + infrastructure).
- **`domain/`** — Entities and repository interfaces.
- **`infrastructure/`** — Implementations (e.g. mock repositories; swap for real APIs later).

Shared cross-cutting pieces live outside features:

- **`src/app/`** — App shell, routes, guards, and global config (e.g. [`src/app/config.ts`](src/app/config.ts)).
- **`src/shared/`** — Shared layout, components, and utilities used across features.

## Getting started

### Prerequisites

- **Node.js** 20 LTS or newer recommended
- **npm** (this repo uses npm scripts; see [`package.json`](package.json))

### Install and run

```bash
npm install
npm run dev
```

Development server is served by Vite (default URL is shown in the terminal, usually `http://localhost:5173`).

### Production build

```bash
npm run build
```

Output is written to `dist/` (Vite default).

### Optional branding (environment)

App name and related strings can be overridden via Vite env variables. Defaults are defined in [`src/app/config.ts`](src/app/config.ts).

Example `.env` (local only; do not commit secrets):

```bash
VITE_APP_NAME="My Admin"
VITE_APP_DESCRIPTION="Short description"
VITE_APP_VERSION="1.0.0"
```

## License

- This project is licensed  under the GNU AGPL v3.
