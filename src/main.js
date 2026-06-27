import { Elm } from './Main.elm'
import { registerSW } from 'virtual:pwa-register'

// Keep the offline cache fresh and silently hot-swap to new deploys when online.
// autoUpdate already activates the new service worker and reloads on the next load;
// we additionally re-check whenever the app regains focus, plus hourly, so a new
// build slides in without a manual reopen — no prompts.
registerSW({
  immediate: true,
  onRegisteredSW(_swUrl, registration) {
    if (!registration) return
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') registration.update()
    })
    setInterval(() => registration.update(), 60 * 60 * 1000)
  },
})

// Browser.document takes over <body> — no mount node needed.
Elm.Main.init()
