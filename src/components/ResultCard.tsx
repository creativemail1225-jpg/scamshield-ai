import type { Draft } from '../lib/types'

export default function ResultCard({ r }: { r: Draft }) {
  const cls = r.level.toLowerCase()
  return (
    <section className="card result" aria-live="polite">
      <div className="result-head">
        <div className={`score ${cls}`}>{r.score}<small>/100</small></div>
        <span className={`pill ${cls}`}>{r.level} Risk</span>
      </div>
      <div className={`bar ${cls}`}><div className="fill" style={{ width: `${r.score}%` }} /></div>
      <h3>Suspicious indicators</h3>
      <ul>{r.indicators.map(i => <li key={i}>{i}</li>)}</ul>
      <h3>Safety recommendations</h3>
      <ul>{r.tips.map(i => <li key={i}>{i}</li>)}</ul>
      <p className="muted small">This score comes from transparent keyword and pattern rules. It is an indicator, not a guaranteed verdict.</p>
    </section>
  )
}
