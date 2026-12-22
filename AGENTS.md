# Repository Guidelines

## Stack

- React 19, Vite, and TypeScript.
- Use functional components and explicit prop types.
- Avoid `any` and unnecessary effects.
- Do not introduce another framework or bundler.

## Project conventions

- Components belong in `src/components/`.
- Editable website content belongs in `src/content/`.
- Shared non-component logic belongs in `src/utils/`.
- Keep components small; avoid speculative abstractions and dependencies.
- Preserve the prerendering flow through `src/entry-server.tsx` and `scripts/prerender.mjs`.

## Verification

After code changes, run:

```bash
npm run lint
npm run build
```
