import { useEffect, useRef, useState } from 'react'
import type { Analysis } from '../lib/types'
import { analyzeMessage } from '../lib/detect'
import { saveAnalysis } from '../lib/storage'
import ResultCard from '../components/ResultCard'

const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX = 10 * 1024 * 1024

export default function ImagePage() {
  const [preview, setPreview] = useState('')
  const [text, setText] = useState('')
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<Analysis | null>(null)
  const [drag, setDrag] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview) }, [preview])

  const handle = async (file?: File) => {
    if (!file) return
    setResult(null); setError('')
    if (!OK_TYPES.includes(file.type)) { setError('Unsupported file. Use JPG, JPEG, PNG or WEBP.'); return }
    if (file.size > MAX) { setError('File is larger than 10 MB.'); return }
    setPreview(URL.createObjectURL(file)); setText(''); setBusy(true); setStatus('Reading text from the image…')
    try {
      const { recognize } = await import('tesseract.js') // loaded only when needed
      const { data } = await recognize(file, 'eng', { logger: m => { if (m.status === 'recognizing text') setStatus(`Reading text… ${Math.round(m.progress * 100)}%`) } })
      const t = data.text.trim()
      setText(t)
      setStatus(t ? 'Text extracted. Check it and fix any mistakes before analyzing.' : 'No text found. Type or paste it below.')
    } catch {
      setStatus('')
      setError('Automatic text reading failed (it needs an internet connection the first time). Type or paste the text instead.')
    } finally { setBusy(false) }
  }

  const analyze = () => {
    if (text.trim().length < 5) { setError('Add the screenshot text (at least 5 characters) to analyze.'); return }
    setError(''); setResult(saveAnalysis('image', text.trim(), analyzeMessage(text)))
  }
  const clear = () => { setPreview(''); setText(''); setStatus(''); setError(''); setResult(null); if (input.current) input.current.value = '' }

  return (
    <>
      <div className="icon">🖼️</div>
      <h1>Image Scam Detection</h1>
      <p className="muted">Upload a screenshot, then review the text it shows and analyze it.</p>
      <div className="card">
        <div className={`drop ${drag ? 'over' : ''}`} onDragOver={e => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)}
          onDrop={e => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files[0]) }}>
          {preview ? <img src={preview} alt="Uploaded screenshot preview" /> : <div className="icon">⬆️</div>}
          <p>Drag and drop a screenshot here</p>
          <p className="muted">JPG, JPEG, PNG or WEBP · up to 10 MB</p>
          <input ref={input} type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" hidden onChange={e => handle(e.target.files?.[0])} />
          <button className="btn primary" onClick={() => input.current?.click()} disabled={busy}>Upload Image</button>
        </div>
        <label className="label" htmlFor="ocr">Text shown in the screenshot: type or paste it, and edit freely</label>
        <textarea id="ocr" value={text} onChange={e => setText(e.target.value)} placeholder="Type or paste the text from your screenshot here..." rows={7} />
        {status && <p className="muted" aria-live="polite">{status}</p>}
        {error && <p className="error" role="alert">{error}</p>}
        <div className="row">
          <button className="btn primary" onClick={analyze} disabled={busy}>Analyze Image</button>
          <button className="btn" onClick={clear}>Clear</button>
        </div>
        <p className="muted small">The image stays in your browser. Only the text you analyze is saved to history.</p>
      </div>
      {result && <ResultCard r={result} />}
    </>
  )
}
