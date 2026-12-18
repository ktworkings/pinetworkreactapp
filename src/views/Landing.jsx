import './Landing.css'

/**
 * First screen — dark purple gradient with the "⚡ Pi Wallet" card.
 * Tapping the button hands control back to <App> which swaps to <Home>.
 */
export default function Landing({ onLaunch }) {
  return (
    <main className="landing-stage">
      <img
        className="landing-bg-logo"
        src="/images/head_logo.png"
        alt=""
        aria-hidden="true"
      />
      <div className="landing-glow" aria-hidden="true" />

      <div className="landing-card">
        <h2 className="landing-card-title">⚡ Pi Wallet</h2>
        <p className="landing-card-copy">
          Pi Network powered decentralized application built for Pi Browser
        </p>
        <button
          type="button"
          className="landing-launch-btn"
          onClick={onLaunch}
        >
          Launch Pi App
        </button>
      </div>
    </main>
  )
}
