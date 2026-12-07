import { useState } from 'react'
import type { Analysis, Draft, Kind, Level } from '../lib/types'
import { saveAnalysis } from '../lib/storage'
import ResultCard from './ResultCard'

interface Props {
  type: Kind
  icon: string
  title: string
  sub: string
  placeholder: string
  multiline?: boolean
  samples: Record<Level, string>
  run: (value: string) => Draft | { error: string }
  note?: string
}

export default function ScanForm({ type, icon, title, sub, placeholder, multiline, samples, run, note }: Props) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Analysis | null>(null)

  const analyze = () => {
    const v = value.trim()
    if (v.length < (multiline ? 5 : 3)) { setError(multiline ? 'Paste a message of at least 5 characters.' : 'Paste a URL first.'); setResult(null); return }
    const out = run(v)
    if ('error' in out) { setError(out.error); setResult(null); return }
    setError(''); setResult(saveAnalysis(type, v, out))
  }
  const clear = () => { setValue(''); setError(''); setResult(null) }
  const sample = (l: Level) => { setValue(samples[l]); setError(''); setResult(null) }

  return (
    <>
      <div className="icon">{icon}</div>
      <h1>{title}</h1>
      <p className="muted">{sub}</p>
      <div className="card">
        {multiline
          ? <textarea value={value} onChange={e => setValue(e.target.value)} placeholder={placeholder} rows={7} aria-label={title} />
          : <input value={value} onChange={e => setValue(e.target.value)} placeholder={placeholder} aria-label={title} inputMode="url" autoCapitalize="off" spellCheck={false} />}
        {error && <p className="error" role="alert">{error}</p>}
        <div className="row">
          <button className="btn primary" onClick={analyze}>{type === 'url' ? 'Analyze URL' : 'Analyze Message'}</button>
          <button className="btn" onClick={clear}>Clear</button>
        </div>
        <div className="row chips">
          <span className="muted">Try a sample:</span>
          {(['High', 'Medium', 'Low'] as Level[]).map(l => <button key={l} className="chip" onClick={() => sample(l)}>{l} risk</button>)}
        </div>
        {note && <p className="muted">{note}</p>}
      </div>
      {result && <ResultCard r={result} />}
    </>
  )
}
