import { Component, StrictMode } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

class Boundary extends Component<{ children: ReactNode }, { err: string }> {
  state = { err: '' }
  static getDerivedStateFromError(e: Error) { return { err: String(e) } }
  render() {
    if (!this.state.err) return this.props.children
    return (
      <div style={{ padding: '1rem', color: '#fff' }}>
        <h2>Something went wrong</h2>
        <p style={{ color: '#ff4d6a' }}>{this.state.err}</p>
        <button onClick={() => { location.hash = '#/'; location.reload() }}>Reload</button>
      </div>
    )
  }
}

createRoot(document.getElementById('root')!).render(<StrictMode><Boundary><App /></Boundary></StrictMode>)
