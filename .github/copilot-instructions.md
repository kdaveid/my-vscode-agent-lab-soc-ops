# Copilot Workspace Instructions — Soc Ops

## Mandatory Development Checklist
- [ ] `npm install`
- [ ] `npm run lint` (ESLint passes)
- [ ] `npm run build` (TypeScript + Vite bundle)
- [ ] `npm test` (all 21+ tests green)
- [ ] `npm run dev` (Vite dev server, may use port 5174 if 5173 taken)

## Architecture
React SPA with unidirectional data flow through central `useBingoGame` hook. Pure game logic (`src/utils/bingoLogic.ts`) separated from React state.

- **State machine**: `start` → `playing` → `bingo`
- **Persistence**: localStorage with versioning + validation guards
- **Board**: 5×5 grid (25 squares), center index 12 is FREE SPACE (pre-marked)

## Critical Patterns

**Immutability** — Always spread, never mutate:
```typescript
return board.map(sq => sq.id === id ? {...sq, isMarked: !sq.isMarked} : sq)
```

**SSR Guards** — Wrap browser APIs:
```typescript
if (typeof window === 'undefined') return null;
```

**Async State** — Use `queueMicrotask` to avoid setState-during-render warnings when detecting bingo.

**Tailwind v4** — No config file. Use `@theme` directive in `src/index.css`. See `.github/instructions/tailwind-4.instructions.md`.

## Key Files
- `src/hooks/useBingoGame.ts` — Single source of truth: state + persistence + actions
- `src/utils/bingoLogic.ts` — Pure functions (generate/toggle/check), fully tested
- `src/data/questions.ts` — Icebreaker prompts (must have ≥24 items)
- `src/types/index.ts` — Domain types: `BingoSquareData`, `BingoLine`, `GameState`
- `.github/agents/` — Custom agents (quiz-master, TDD workflow, UI review)

## Common Tasks
- **Customize questions**: Edit `src/data/questions.ts` (≥24 items required)
- **Add logic**: Update `bingoLogic.ts` + write tests in `bingoLogic.test.ts`
- **New component**: Place in `src/components/`, import types from `../types`
- **Style changes**: Update `@theme` tokens in `src/index.css`, use utility classes

## Deployment
Auto-deploys to GitHub Pages on push to `main`. Vite detects base path from `VITE_REPO_NAME` env var.
