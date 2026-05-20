# React Scalable Folder Structure

A modern scalable React + TypeScript starter template using feature-based architecture and clean project organization.

A modern scalable React + TypeScript starter template using feature-based architecture and clean project organization.

Suggested topics: `react`, `typescript`, `vite`, `react-architecture`, `folder-structure`, `frontend`, `scalable-architecture`, `feature-based-architecture`, `react-template`, `starter-template`, `clean-architecture`, `frontend-architecture`

## Project Overview

This repository is a production-ready starter for professional React applications. It uses React 19, TypeScript 6, Vite 8, strict compiler settings, ESLint, Prettier, and a folder structure designed to scale from small products to larger feature teams.

The template favors simple defaults, clear ownership boundaries, and minimal dependencies so teams can extend it without having to undo framework-specific assumptions.

## Folder Structure

```txt
src/
  app/          Global app wiring: providers, routes, layouts, global styles
  features/     Isolated product features such as auth, billing, dashboard
  entities/     Domain models, business types, schemas, and permissions
  shared/       Reusable UI, hooks, utilities, and cross-feature types
  lib/          Low-level infrastructure utilities such as HTTP and storage
  config/       Runtime configuration and app-level constants
```

### Layer Responsibilities

- `app` contains composition only: providers, route registration, layouts, and global CSS.
- `features` contains business capabilities. Features should not depend on each other directly.
- `entities` contains domain and business models that can be reused by features.
- `shared` contains generic reusable code with no product-specific business logic.
- `lib` contains low-level implementation details such as HTTP clients, storage, logging, and adapters.
- `config` contains app configuration and typed constants.

## Architecture Philosophy

This template is feature-first and dependency-conscious. Code is grouped by business capability instead of by technical type at the application level. Each feature owns its API calls, components, hooks, types, utilities, tests, and public `index.ts`.

The intended dependency direction is:

```txt
app -> features -> entities -> shared
app -> shared
features -> shared
features -> lib
```

Keep feature internals private by default. Export only the small public surface a feature wants the rest of the application to consume.

## Getting Started

Requirements:

- Node.js `20.19.0` or newer
- npm `10` or newer recommended

## Installation Steps

```bash
git clone https://github.com/your-org/react-scalable-folder-structure.git
cd react-scalable-folder-structure
npm install
npm run dev
```

Copy the example environment file when you need local environment values:

```bash
cp .env.example .env
```

## Development Commands

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run typecheck
npm run format
npm run format:check
```

## Best Practices

- Use functional React components only.
- Keep feature code isolated inside its feature folder.
- Export feature APIs through `features/<name>/index.ts`.
- Put reusable, business-agnostic code in `shared`.
- Put domain concepts in `entities`.
- Put infrastructure concerns in `lib`.
- Prefer strict TypeScript types over broad `any` or implicit contracts.
- Keep barrels focused. Export public APIs, not every internal file.
- Add tests beside the feature they protect.
- Avoid adding dependencies until the project has a real need for them.

## Scaling Guidelines

- Add a new folder under `features` for each product capability.
- Promote repeated domain models into `entities` only when multiple features use them.
- Promote repeated UI, hooks, or utilities into `shared` only when they are truly reusable.
- Keep API clients inside features unless they become infrastructure-level concerns.
- Add app-level providers in `src/app/providers`.
- Add route entries in `src/app/router`.
- Keep layouts in `src/app/layouts` and avoid feature-specific logic there.
- Introduce state management only when React state and server data patterns are no longer enough.

## Contribution Guide

1. Fork the repository.
2. Create a focused branch.
3. Keep changes small and documented.
4. Run `npm run lint`, `npm run typecheck`, and `npm run build`.
5. Open a pull request with a clear summary and testing notes.

## Recommended Usage Patterns

Create a feature when the code represents a user-facing capability:

```txt
features/reports/
  api/
  components/
  hooks/
  types/
  utils/
  tests/
  index.ts
```

Use `entities` for stable business concepts:

```ts
import type { User } from '@/entities/user';
```

Use `shared` for reusable primitives:

```ts
import { Button } from '@/shared/ui/Button';
import { formatDate } from '@/shared/utils/formatDate';
```

Use `lib` for low-level adapters:

```ts
import { httpClient } from '@/lib/http';
```

## License

MIT
