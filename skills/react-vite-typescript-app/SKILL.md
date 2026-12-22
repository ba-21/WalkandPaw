---
name: react-vite-typescript-app
description: Create or scaffold new frontend applications with React, Vite, TypeScript, pnpm, and ESLint. Use when starting a React frontend or replacing a requested generic frontend scaffold; do not use for adding features to an already-established non-Vite stack unless the user requests migration.
---

# React Vite TypeScript App

Create the smallest working React + Vite + TypeScript application that satisfies the request.

## Scaffold

1. Determine the project name and destination from the request and current workspace. Do not overwrite a non-empty destination.
2. Run:

   ```bash
   pnpm create vite@latest <name> -- --template react-ts
   ```

3. Install dependencies with `pnpm install` from the generated project directory.
4. Preserve the generated TypeScript, Vite, and ESLint setup. Confirm the project contains `tsconfig.json`, `vite.config.ts`, and an ESLint configuration.
5. Replace demo content only as needed to match the requested app. Do not add libraries, frameworks, architecture layers, or speculative features without a concrete requirement.
6. Run the scaffold's lint and production build commands. Fix failures before handing off.

If package creation or installation needs network access or elevated permission, request authorization at the point it is required.

## Frontend Rules

- Use React, Vite, and TypeScript. Do not substitute Next.js, Create React App, Webpack, or another frontend stack unless the user explicitly overrides the stack.
- Write components as `.tsx` functional components.
- Put non-component logic and utilities in `.ts` files. Do not add `.js` or `.jsx` application source files.
- Define explicit types for component props. Avoid `any`; prefer inference where the type remains clear and safe.
- Use hooks for state and lifecycle behavior, and avoid effects when rendering, event handling, or derived values solve the problem directly.
- Keep components small and composable, but do not create abstractions that have only speculative value.
- Keep Vite configuration in `vite.config.ts`.
- Preserve accessibility basics and required validation or error handling.

## Conflicts

Treat these as defaults derived from the requested project standard. If the user explicitly asks for a conflicting choice, follow their override. If the conflict is ambiguous and materially changes the scaffold, ask for clarification before creating files.
