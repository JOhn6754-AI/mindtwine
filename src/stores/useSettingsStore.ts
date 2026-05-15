import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SettingsStore {
  hasVisited: boolean
  autoSaveEnabled: boolean
  markVisited: () => void
  setAutoSave: (enabled: boolean) => void
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      hasVisited: false,
      autoSaveEnabled: true,
      markVisited: () => set({ hasVisited: true }),
      setAutoSave: (enabled) => set({ autoSaveEnabled: enabled }),
    }),
    { name: 'mindtwine-settings' },
  ),
)
