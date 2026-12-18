import { useEffect, useState } from 'react'
import Landing from './views/Landing.jsx'
import Home from './views/Home.jsx'
import PiApp from './views/PiApp.jsx'

/**
 * App — minimal state-based router.
 *
 * `view` is one of 'landing' | 'home' | 'piapp'. We do a tiny amount of
 * URL-hash reading on mount so that a `pi://host/#home` handoff from
 * Safari lands directly on the Home view inside Pi Browser without
 * requiring a second tap on Launch. Beyond that we deliberately do NOT
 * mutate the URL on view changes — the whole point of the SPA is to
 * stay on one HTTP response and swap DOM, not navigate.
 */
function viewFromHash() {
  const h = (window.location.hash || '').replace(/^#/, '').toLowerCase()
  if (h === 'home') return 'home'
  if (h === 'piapp') return 'piapp'
  return 'landing'
}

export default function App() {
  const [view, setView] = useState(viewFromHash)

  // Scroll to top whenever the view changes — otherwise the second view
  // can appear scrolled when returning from a long first view.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view])

  // Back-button freeze — active only while the PiApp view is showing.
  // Matches the original piapp.html behaviour (user cannot pop out of
  // the wallet page via the back gesture).
  useEffect(() => {
    if (view !== 'piapp') return undefined

    const push = () => {
      try {
        window.history.pushState(null, '', window.location.href)
      } catch (e) {
        /* no-op */
      }
    }

    push()
    const onPopState = () => push()
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [view])

  /**
   * Launch button handler. Attempts the Pi Browser handoff via the
   * `pi://` custom scheme, then falls back to the local Home view.
   *
   * Platform behaviour:
   *   • Android with Pi Browser:  the pi:// intent is honoured and
   *     Pi Browser opens pointed at /#home.
   *   • iOS Safari + Pi Browser:  Safari may show a confirm sheet; if
   *     the user accepts, Pi Browser opens pointed at /#home.
   *   • iOS Safari without Pi Browser: pi:// errors silently or shows
   *     a brief "Cannot Open Page" alert; the 1500 ms fallback timer
   *     then advances to the Home view in Safari.
   *   • Already inside Pi Browser: no handoff needed, we swap views.
   */
  const handleLaunch = () => {
    const ua = navigator.userAgent || ''
    const isPiBrowser = /PiBrowser|PiNet/i.test(ua)
    const proto = window.location.protocol
    const host = window.location.host

    // Already inside Pi Browser, or opened from the filesystem — no
    // handoff to attempt, just swap to Home.
    if (isPiBrowser || !host || proto === 'file:') {
      setView('home')
      return
    }

    const deepLink = `pi://${host}/#home`

    // Schedule the local fallback FIRST so it still fires if the deep
    // link call stalls the main thread for a moment.
    const fallbackTimer = setTimeout(() => setView('home'), 1500)

    // If the OS hands off to Pi Browser, this tab becomes hidden —
    // cancel the fallback so returning doesn't bounce us forward.
    const onVisibility = () => {
      if (document.hidden) {
        clearTimeout(fallbackTimer)
        document.removeEventListener('visibilitychange', onVisibility)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    try {
      window.location.href = deepLink
    } catch (e) {
      /* fallback timer handles it */
    }
  }

  switch (view) {
    case 'home':
      return <Home onOpenPiApp={() => setView('piapp')} />
    case 'piapp':
      return <PiApp />
    case 'landing':
    default:
      return <Landing onLaunch={handleLaunch} />
  }
}
