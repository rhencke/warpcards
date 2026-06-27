# Warpcards

A homage to **HyperCard** — paint and program on cards — built as an **offline-first,
installable PWA** in **Elm**.

> **Status: ground floor.** Right now this is just a blank, installable, offline page
> (a classic-Mac gray viewport). The card model, paint layer, and JavaScript scripting
> come next. See [CLAUDE.md](./CLAUDE.md) for the full vision and roadmap.

## Develop

```sh
npm install
npm run dev        # → http://localhost:5173/warpcards/
```

## Build & preview

```sh
npm run build      # → dist/
npm run preview    # serve the production build locally (test install + offline here)
```

## Other scripts

```sh
npm run format     # elm-format
npm run icons      # regenerate placeholder PWA icons
```

## Deploy

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which builds and publishes to GitHub Pages:

<https://rhencke.github.io/warpcards/>

One-time setup: repo **Settings → Pages → Source → GitHub Actions**.

## Stack

- **Elm 0.19.1** (`Browser.document`)
- **Vite** + `vite-plugin-elm` + `vite-plugin-pwa` (Workbox)
- **GitHub Actions → GitHub Pages**

The shipped app is just static files + Elm-compiled JS — the npm toolchain is build-time
only. No server, no runtime Node.

## License

[MIT](./LICENSE)
