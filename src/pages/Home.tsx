import { Link } from 'react-router-dom'

const FEATURES = [
  ['💬', 'Message Detection', 'Spot urgency, OTP requests and fake prizes in SMS or WhatsApp texts.', '/message'],
  ['🔗', 'URL Detection', 'Check a link’s structure without ever opening it.', '/url'],
  ['🖼️', 'Image Detection', 'Read text from a screenshot, then analyze it.', '/image'],
  ['🕘', 'Analysis History', 'Review your past checks, saved only on this device.', '/history'],
  ['🛡️', 'Cyber Safety Center', 'UPI, OTP and phishing advice plus how to report fraud in India.', '/safety'],
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="kicker">Detect Before You Trust.</p>
          <h1 className="big">Your Digital Safety Starts Here.</h1>
          <p className="lead">Detect suspicious messages, dangerous links, and potential online scams before you trust them.</p>
          <div className="row">
            <Link to="/message" className="btn primary">Start Scanning</Link>
            <button className="btn" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>Explore Features</button>
          </div>
        </div>
        <div className="phone" aria-hidden="true">
          <div className="screen">
            <div className="bubble"><small>Unknown sender</small><span>You won ₹50,000! Click now</span></div>
            <div className="line" />
            <svg viewBox="0 0 120 130" width="160"><path d="M60 6 12 24v38c0 30 20 52 48 62 28-10 48-32 48-62V24L60 6Z" fill="#0d1529" stroke="#2f7bff" strokeWidth="5" /><path d="m38 66 17 17 30-34" fill="none" stroke="#2ecc71" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <b className="high-text">HIGH RISK · 65</b>
          </div>
        </div>
      </section>
      <section id="features">
        <h2>Features</h2>
        <div className="grid">{FEATURES.map(([i, t, d, to]) => (
          <Link key={to} to={to} className="card tile"><div className="icon">{i}</div><h3>{t}</h3><p className="muted">{d}</p></Link>
        ))}</div>
      </section>
    </>
  )
}
