export type Level = 'Low' | 'Medium' | 'High'
export type Kind = 'message' | 'url' | 'image'

/** What a detector returns. */
export interface Draft {
  score: number
  level: Level
  indicators: string[]
  tips: string[]
}

/** A saved analysis (screenshots themselves are never stored). */
export interface Analysis extends Draft {
  id: string
  type: Kind
  input: string
  date: string
}
