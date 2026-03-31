# AGENTS.md

Guidelines for AI agents working on this project.

---

## Behavior rules

- **Always ask every question needed to complete the task before starting.**
- Do not proceed until all doubts are resolved.

---

## Project overview

Frontend boilerplate for admin panel applications built with React 18 and Vite.
See [README.md](README.md) for full description, tech stack, and getting started instructions.

---

## Project structure

```
src/
  app/           # Router, guards, AuthContext, global config
  features/      # One folder per domain feature
  shared/        # Shared layout, cross-feature components, UI primitives
```

Each feature follows Clean Architecture layers:
`domain` → `infrastructure` → `application` → `presentation`

---

## Rules in force

Detailed conventions are defined in `.cursor/rules/`. Read the relevant rule before working on each area:

| Rule file | Applies to |
|-----------|------------|
| `feature-architecture.mdc` | Creating or modifying a feature |
| `forms.mdc` | Any form using React Hook Form + Zod |
| `routing.mdc` | Adding routes or guards |
| `naming-conventions.mdc` | All files and symbols (always active) |
| `components-ui.mdc` | Placing or creating UI components |
| `state-management.mdc` | Choosing between Context and Zustand |
| `git-commits.mdc` | Writing commit messages (always active) |

---

## Key patterns at a glance

- **State**: Zustand stores per feature; React Context only for app-wide concerns (auth, theme).
- **Forms**: React Hook Form + Zod schema + `zodResolver`. Schema lives in `presentation/schemas/`.
- **Routing**: React Router loader-based guards. Protected routes nest under `/` with `requireAuth`.
- **Repositories**: Interface in `domain/repositories/`, mock implementation in `infrastructure/repositories/`.
- **Commands**: `npm run dev` (development), `npm run build` (production build).
