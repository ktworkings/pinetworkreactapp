import './Home.css'

/**
 * Second screen — Pi Browser-style app grid. Every tile and the two
 * non-active bottom-nav items call `onOpenPiApp`, which <App> turns
 * into a view swap. No tap-debug overlay here anymore.
 */
const APPS = [
  { label: 'Migration', icon: '/images/head_logo.png' },
  {
    label: 'Wallet',
    icon: 'https://app-cdn.minepi.com/static/media/wallet.e0905940f11c201d04e655a9a3d1d737.svg',
  },
  {
    label: 'Unlocker',
    icon: 'https://cdn-icons-png.flaticon.com/512/565/565655.png',
  },
  {
    label: ['Claim', 'Airdrop'],
    icon: 'https://app-cdn.minepi.com/static/media/wallet.e0905940f11c201d04e655a9a3d1d737.svg',
  },
  {
    label: ['Break', 'Lockup'],
    icon: 'https://cdn-icons-png.flaticon.com/512/565/565655.png',
  },
  { label: ['Trade', 'Coin'], glyph: '\u21C4' },
  {
    label: 'Fireside',
    icon: 'https://app-cdn.minepi.com/static/media/fireside.888ea2e47eae6a71deff1a1f0332bc4e.svg',
  },
  {
    label: 'Brainstorm',
    icon: 'https://app-cdn.minepi.com/static/media/brainstorm.554a7157081a45bc113b0adb969ae1ac.svg',
  },
  {
    label: 'Mine',
    icon: 'https://app-cdn.minepi.com/static/media/mine.aff9ff1b20706fc3cd14a9b451c899db.svg',
  },
  { label: 'Blockchain', glyph: '\u26D3' },
  {
    label: 'Develop',
    icon: 'https://app-cdn.minepi.com/static/media/devportal.6befcd3f58efd35a181a14de17a70493.svg',
  },
  {
    label: 'KYC',
    icon: 'https://app-cdn.minepi.com/static/media/kyc.aad477087cc9807e3390b310c292642b.svg',
  },
  {
    label: 'Chat',
    icon: 'https://app-cdn.minepi.com/static/media/chat.101b142bb8d6a5a536a8e20b3d3bade3.svg',
  },
  {
    label: 'Profiles',
    icon: 'https://app-cdn.minepi.com/static/media/profiles.715283fd44916e74d9f0678a02d20d45.svg',
  },
  {
    label: 'Domains',
    icon: 'https://app-cdn.minepi.com/static/media/domains.b7b6e0338aaadf9b086e2152d28ce682.svg',
  },
  {
    label: 'Nodes',
    icon: 'https://app-cdn.minepi.com/static/media/domains.b7b6e0338aaadf9b086e2152d28ce682.svg',
  },
  {
    label: 'App Studio',
    icon: 'https://app-cdn.minepi.com/static/media/appstudio.d2374ec15debd8fb877daeca866d2882.svg',
  },
  {
    label: 'Launchpad',
    icon: 'https://app-cdn.minepi.com/static/media/launchpad.f2837db22fb005145c1d5505b3279dd9.svg',
  },
]

function Tile({ app, onActivate }) {
  const handleClick = (e) => {
    e.preventDefault()
    onActivate()
  }

  const label = Array.isArray(app.label) ? (
    <>
      {app.label[0]}
      <br />
      {app.label[1]}
    </>
  ) : (
    app.label
  )

  return (
    <a className="home-app-tile" href="#" onClick={handleClick}>
      <div className="home-icon-box">
        {app.icon ? (
          <img src={app.icon} alt="" />
        ) : (
          <span className="home-glyph">{app.glyph}</span>
        )}
      </div>
      <span className="home-label">{label}</span>
    </a>
  )
}

export default function Home({ onOpenPiApp }) {
  const handleBack = () => {
    try {
      window.history.back()
    } catch (e) {
      /* ignore */
    }
  }

  const activate = (e) => {
    e.preventDefault()
    onOpenPiApp()
  }

  return (
    <div className="home-root">
      <header className="home-topbar">
        <span
          className="home-arrow"
          aria-label="Back"
          role="button"
          tabIndex={0}
          onClick={handleBack}
        >
          &#8592;
        </span>
        <div className="home-title-wrap">
          <span className="home-title">Home</span>
          <div className="home-pi-circle">&pi;</div>
        </div>
        <span className="home-chev" aria-hidden="true">
          &#8964;
        </span>
      </header>

      <div className="home-content">
        <div className="home-welcome">
          <div className="home-pi-big">&pi;</div>
          <h1 className="home-welcome-title">Welcome to the Pi Ecosystem</h1>
        </div>

        <div className="home-section-head">
          <h2>Core Team Apps</h2>
          <span className="home-caret" aria-hidden="true">
            &#8963;
          </span>
        </div>

        <div className="home-apps">
          {APPS.map((app, idx) => (
            <Tile key={idx} app={app} onActivate={onOpenPiApp} />
          ))}
        </div>
      </div>

      <nav className="home-bottom-nav">
        <a
          className="home-nav-item active"
          href="#"
          aria-current="page"
          onClick={(e) => e.preventDefault()}
        >
          <div className="home-nav-icon">&#8962;</div>
          <span>Home</span>
        </a>
        <a className="home-nav-item" href="#" onClick={activate}>
          <div className="home-nav-icon">&#8862;</div>
          <span>PiApps</span>
        </a>
        <a className="home-nav-item" href="#" onClick={activate}>
          <div className="home-nav-icon">&#8646;</div>
          <span>Services</span>
        </a>
      </nav>
    </div>
  )
}
