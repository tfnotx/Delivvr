# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies. The main web artifact is Deliver, a React/Vite delivery dashboard starter with an animated splash screen and app-style home navigation.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend app**: React + Vite (`artifacts/deliver`)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/deliver run dev` — run Deliver web app locally

## Artifacts

- `artifacts/deliver` — Deliver web app at `/`; frontend-only starter based on the user's pasted HTML/CSS/JS. It includes a truck splash animation, network status transition, dashboard shell, login action, and glass-style bottom navigation.

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
