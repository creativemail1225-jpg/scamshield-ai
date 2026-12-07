import type { Analysis, Draft, Kind } from './types'

const KEY = 'scamshield.history.v1'

export function loadHistory(): Analysis[] {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(data) ? data : []
  } catch { return [] }
}

function write(list: Analysis[]) {
  try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, 200))) } catch { /* storage full or blocked */ }
}

export function saveAnalysis(type: Kind, input: string, d: Draft): Analysis {
  const a: Analysis = { ...d, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, type, input, date: new Date().toISOString() }
  write([a, ...loadHistory()])
  return a
}

export const clearHistory = () => { try { localStorage.removeItem(KEY) } catch { /* ignore */ } }
