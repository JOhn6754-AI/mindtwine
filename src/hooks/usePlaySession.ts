import { create } from 'zustand'

interface PlaySession {
  currentSceneId: string | null
  history: string[]
  start: (startSceneId: string) => void
  goToScene: (id: string) => void
  restart: (startSceneId: string) => void
}

export const usePlaySession = create<PlaySession>()((set, get) => ({
  currentSceneId: null,
  history: [],
  start: (startSceneId) => set({ currentSceneId: startSceneId, history: [] }),
  goToScene: (id) => {
    const { currentSceneId, history } = get()
    if (currentSceneId) {
      set({ currentSceneId: id, history: [...history, currentSceneId] })
    } else {
      set({ currentSceneId: id })
    }
  },
  restart: (startSceneId) => set({ currentSceneId: startSceneId, history: [] }),
}))
