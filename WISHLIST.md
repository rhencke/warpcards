# Warpcards Wishlist

A running backlog of things Robert wants. He rattles them off; Claude files them here.
This is a **capture surface — not a spec, not a commitment.** Items graduate to
[CLAUDE.md](./CLAUDE.md) (decided design) or an implementation plan once they're nailed down.

**How it works**
- Raw, unsorted wants land in **Inbox** — just dump; Claude sorts them into the sections below later.
- Tags: `(decided)` settled · `(MVP)` part of the current tiny milestone · `(later)` future, no promise.

---

## Inbox (unsorted — newest first)

_Empty — everything below has been filed._

---

## Platform & MVP
- Offline-only, installable **PWA**; phone + desktop. **Primary target: Samsung Galaxy S25 — design phone-first.** (decided)
- Lives at **rhencke.github.io/warpcards**. (decided)
- **MVP = a grey blank screen, installable offline.** ✅ live now. (MVP)
- **Silent hot-swap updates when online** — no prompts/toasts; the app auto-updates to the latest deploy in the background (service-worker `autoUpdate`). Today: swaps on the next online open. Want: also poll while the app is *open* so it swaps without reopening. (decided)
- Local-first persistence (IndexedDB); stacks import/export. (later)

## The big idea
- A homage to **HyperCard** that **blends painting and programming**. (decided)
- **The card is the primary content; the interface only supports it** — and gets out of the way. (decided)
- **Easy, painless experimentation — never lose work.** (decided)

## Cards & objects
- Keep HyperCard's **aspect ratio**; **hi-DPI, full color**. (decided)
- **Stack orientation (horizontal or vertical) is fixed at creation** — like a YouTube video, you don't toggle it later; every card in the stack shares it. (decided)
  - **Default follows the creating device:** a simple `w < h` check (→ vertical, else horizontal), so a new stack on a phone is vertical. **No explicit orientation prompt** — the goal is a natural default, never forcing a choice on app open. (decided)
  - **Open / revisit:** desktop is fuzzy — resizable windows can flip `w < h`, and the *creating* device may not be the *consuming* device (a desktop author making phone stacks). Candidate refinements when we revisit: a **pre-filled, one-tap-overridable** orientation at creation (a default, not a prompt), or **remember-last-used**. (open)
- Object model: **stack → background → card → buttons / fields.** (later)
- **Paint tools**, HyperCard-style; painting and programming blend. (decided; build later)

## Canvas — zoom, pan, gestures
- **Pinch-to-zoom + pan** on the card canvas — enables detailed drawing and precise placement. (decided)
- **Model it on mobile photo apps** (Apple/Google Photos): pinch in for detail, pan while zoomed, elastic rubber-band at the edges. (decided)
- **Zoom-out floors at the default fit view** — pinching all the way out **restores the default view**; it does **not** zoom out infinitely or smaller than fit. (decided)
- **Zoom/pan (and any rotate) are *view* transforms only** — ephemeral, never mutate the stack or its fixed orientation. (decided)
- **Rotate = maybe**, "for artists' sake." Held back because rotating the *view* could be confused with changing the *stack's orientation*; the view-transform rule above is the mitigation, but deferred for now. (maybe / later)

## Modes — edit vs. use
- **One modal "Edit" toggle** switches between **using** (browse/run: interact with cards, run scripts) and **editing** (authoring) — HyperCard's browse-vs-author split, as a single switch. (decided)
- **Edit-on cue:** the grey **desktop surround** (not the card) **smoothly transitions** to a diagonal **"construction stripes"** motif (à la classic Mac / HyperCard) to unmistakably signal authoring vs. using. Animated via the M3 Expressive motion system; stays monochrome/graphite; never overlays card content. (decided)
- **Reconciles the earlier bottom mode-bar:** likely **Edit is the master switch** and the authoring sub-tools (layout / paint / blocks) live *inside* edit mode. (open — Claude's read; confirm)

## Scripting = blocks (not JavaScript)
- **Block-based, touch-first** authoring — typing code on a phone is the pain to avoid. (decided)
- Blocks are **data → interpreted in pure Elm**; no JS engine to host. (decided)
- Phone-first editor: **tap-to-insert**, single **vertical column**, big targets, bottom palette, native value pickers, type-aware slots. (decided)

## Time-travel & history
- **Infinite undo/redo.** (decided)
- **YouTube-style scrubber**: draggable playhead, scrub-preview thumbnails, **checkpoints as chapter markers**. (decided)
- **User-named checkpoints.** (decided)
- **Forking timelines** (a tree): rewind + edit spawns a branch; old timelines preserved; switch freely. (decided)
- **Merge = non-goal.** (decided)

## Design language — "graphite Material"
- **Material 3 Expressive**, hand-built as CSS tokens + small touch-first Elm components. (decided)
- **Graphite** color: M3 monochrome/neutral, ~0 chroma. **Light + dark, follow system, dark-first.** (decided)
- **One restrained accent** for signal (selection / focus / record); **red reserved for destructive only.** (decided)
- Material everywhere as **one quiet component grammar**; emphasis via **shape / elevation / motion / type**, not color. (decided)
- **Adaptive chrome**: edge-to-edge card in Browse/Run; controls summoned on demand. (decided)
- Accent hue: **muted blue** — tentative default, swappable. (decided, final hue pending)
