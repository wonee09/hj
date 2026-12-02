import { create } from 'zustand'
import type { FocusId } from './data/zones'

export type CamMode = 'iso' | 'tpv'

type State = {
  mode: CamMode
  focus: FocusId
  selected: string | null
  near: string | null
  revealed: Record<string, boolean>
  setMode: (m: CamMode) => void
  setFocus: (f: FocusId) => void
  select: (id: string | null) => void
  setNear: (id: string | null) => void
  toggleReveal: (id: string) => void
}

export const useStore = create<State>((set) => ({
  mode: 'iso',
  focus: 'all',
  selected: null,
  near: null,
  revealed: {},
  setMode: (mode) => set({ mode }),
  setFocus: (focus) => set({ focus }),
  select: (selected) => set({ selected }),
  setNear: (near) => set({ near }),
  toggleReveal: (id) => set((s) => ({ revealed: { ...s.revealed, [id]: !s.revealed[id] } })),
}))
