import { create } from 'zustand'
import type { AppTab, ContextMenuState } from '@/types'

interface EditorStore {
  activeTab: AppTab
  selectedSceneId: string | null
  sidebarOpen: boolean
  contextMenu: ContextMenuState | null
  setTab: (tab: AppTab) => void
  selectScene: (id: string | null) => void
  setSidebarOpen: (open: boolean) => void
  openContextMenu: (state: ContextMenuState) => void
  closeContextMenu: () => void
}

export const useEditorStore = create<EditorStore>()((set) => ({
  activeTab: 'editor',
  selectedSceneId: null,
  sidebarOpen: false,
  contextMenu: null,
  setTab: (tab) => set({ activeTab: tab }),
  selectScene: (id) => set({ selectedSceneId: id, sidebarOpen: id !== null }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  openContextMenu: (state) => set({ contextMenu: state }),
  closeContextMenu: () => set({ contextMenu: null }),
}))
