import { Elm } from './Main.elm'
import { registerSW } from 'virtual:pwa-register'

// Keep the offline cache fresh: a new deploy swaps in the new app shell.
registerSW({ immediate: true })

// Browser.document takes over <body> — no mount node needed.
Elm.Main.init()
