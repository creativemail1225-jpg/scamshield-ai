import { useState } from 'react'
import type { Analysis, Kind } from '../lib/types'
import { clearHistory, loadHistory } from '../lib/storage'
import ResultCard from '../components/ResultCard'

const FILTERS: ('all' | Kind)[] = ['all', 'message', 'url', 'image']
const label = (f: string) => (f === 'all' ? 'All' : f === 'url' ? 'URL' : f[0].toUpperCase() + f.slice(1))

export default function History() {
  const [items, setItems] = useState<Analysis[]>(loadHistory)
  const [filter, setFilter] = useState<'all' | Kind>('all')
  const [open, setOpen] = useState('')
  const shown = items.filter(a => filter === 'all' || a.type === filter)

  const clear = () => { if (items.length && window.confirm('Delete all saved analyses from this device?')) { clearHistory(); setItems([]); setOpen('') } }

  return (
    <>
      <div className="row between"><h1>Analysis History</h1><button className="btn" onClick={clear}>Clear history</button></div>
      <p className="muted">🔒 Stored only in this browser’s Local Storage on your device. Screenshots are never saved.</p>
      <div className="row chips">{FILTERS.map(f => <button key={f} className={`chip ${filter === f ? 'on' : ''}`} onClick={() => setFilter(f)}>{label(f)}</button>)}</div>
      {shown.length === 0 && <div className="card"><p className="muted">No analyses here yet. Run a scan and it will appear in this list.</p></div>}
      {shown.map(a => (
        <div key={a.id}>
          <div className="card item">
            <div className="grow"><b className="trunc">{a.input}</b><span className="muted small">{a.type} · {new Date(a.date).toLocaleString()}</span></div>
            <b>{a.score}/100</b>
            <span className={`pill ${a.level.toLowerCase()}`}>{a.level.toUpperCase()}</span>
            <button className="btn" onClick={() => setOpen(open === a.id ? '' : a.id)}>{open === a.id ? 'Hide' : 'View'}</button>
          </div>
          {open === a.id && <><p className="detail-input">{a.input}</p><ResultCard r={a} /></>}
        </div>
      ))}
    </>
  )
}
