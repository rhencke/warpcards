# CLAUDE.md — Warpcards

Guidance for future Claude Code sessions in this repo.

## What this is

**Warpcards** is a homage to **HyperCard**, built as an **offline-only, installable PWA**
in **Elm**. Like the original, it deliberately **blends painting and programming**.

## North star (the long game — not built yet)

- **Cards** keep HyperCard's aspect ratio but can be oriented **landscape or portrait**;
  **high-DPI, full color**.
- **Paint tools**, HyperCard-style, on a per-card / per-background paint layer.
- **Object model**: Stack → Background → Card → Buttons / Fields.
- **The scripting language is JavaScript.** Eventually Warpcards (an Elm app) must
  **host and run user-authored JS** — sandboxed, via ports.
- **Local-first persistence** (IndexedDB). No server. Stacks import/export.

## Architecture principle: effects via ports

Elm is pure; HyperCard is imperative and effectful. Keep the model pure — a script does
**not** mutate state directly; it is **interpreted/dispatched into commands** that
`update` applies. Everything impure (canvas/paint, IndexedDB, the service worker, and
running user JS) lives **behind Elm ports**.

## Current status: ground floor

A blank, installable, offline PWA on GitHub Pages. No cards / objects / scripting yet —
just the foundation. `src/Main.elm` is an empty `Browser.document` rendering a
classic-Mac gray viewport.

## Roadmap (next steps, roughly in order)

1. Render the fixed-aspect **card frame**; pick portrait/landscape from the viewport.
2. **Object model** + a minimal card you can navigate.
3. **Paint layer** (HTML canvas via ports).
4. **JS scripting host** (sandboxed, via ports).
5. **Persistence** (IndexedDB) + stack import/export.

## Dev

- `npm run dev` — dev server at `/warpcards/`.
- `npm run build` / `npm run preview`.
- `npm run format` — elm-format; run before committing Elm.
- `npm run icons` — regenerate placeholder PWA icons.
- Push to `main` → GitHub Actions deploys to Pages.

## Conventions

- **Single developer (Claude), local dev only.** Keep tooling minimal — only what's
  needed to develop locally and deploy. No team/CI-quality-gate machinery.
- Vite `base` is `/warpcards/` (GitHub project page). Changing host = flip `BASE` in
  `vite.config.js` (and `scope`/`start_url` follow it) + add a CNAME.
- Keep `Main.elm` elm-format clean (4-space indent).
