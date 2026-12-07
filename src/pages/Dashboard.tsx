import { Link } from 'react-router-dom'
import { loadHistory } from '../lib/storage'

export default function Dashboard() {
  const h = loadHistory()
  const n = (l: string) => h.filter(a => a.level === l).length
  const stats: [number, string, string][] = [[h.length, 'Total analyses', ''], [n('High'), 'High-risk detections', 'high'], [n('Medium'), 'Medium-risk detections', 'medium'], [n('Low'), 'Low-risk detections', 'low']]
  const tools = [
    ['💬', 'Message Detection', 'Analyze suspicious SMS and WhatsApp messages.', '/message', 'Scan a message'],
    ['🔗', 'URL Detection', 'Check a link’s structure without opening it.', '/url', 'Check a URL'],
    ['🖼️', 'Image Detection', 'Upload a screenshot and analyze its text.', '/image', 'Scan an image'],
    ['🕘', 'Analysis History', 'Review your previous results.', '/history', 'View history'],
    ['🛡️', 'Cyber Safety Center', 'Practical advice and FAQs.', '/safety', 'Open center'],
  ]
  return (
    <>
      <h1>Welcome to ScamShield AI</h1>
      <p className="muted">Choose what you want to check.</p>
      <div className="grid two">{stats.map(([v, l, c]) => <div key={l} className="card stat"><div className={`num ${c}`}>{v}</div><span className="muted">{l}</span></div>)}</div>
      <div className="grid two">{tools.map(([i, t, d, to, b]) => (
        <div key={to} className="card tool"><div className="icon">{i}</div><h3>{t}</h3><p className="muted">{d}</p><Link to={to} className="btn primary">{b}</Link></div>
      ))}</div>
    </>
  )
}
