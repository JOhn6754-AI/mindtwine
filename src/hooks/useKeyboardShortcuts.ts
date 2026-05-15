import { useEffect } from 'react'
import { useProjectStore } from '@/stores/useProjectStore'
import { useEditorStore } from '@/stores/useEditorStore'

function isTyping(): boolean {
  const el = document.activeElement
  if (!el) return false
  const tag = el.tagName.toLowerCase()
  return tag === 'input' || tag === 'textarea' || (el as HTMLElement).isContentEditable
}

export function useKeyboardShortcuts() {
  const deleteScene = useProjectStore((s) => s.deleteScene)
  const undo = useProjectStore((s) => s.undo)
  const selectedSceneId = useEditorStore((s) => s.selectedSceneId)
  const selectScene = useEditorStore((s) => s.selectScene)
  const activeTab = useEditorStore((s) => s.activeTab)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (activeTab !== 'editor') return

      const ctrl = e.ctrlKey || e.metaKey

      if (ctrl && e.key === 'z') {
        e.preventDefault()
        undo()
        return
      }

      if (ctrl && e.key === 's') {
        e.preventDefault()
        // Auto-save already handles persistence; just provide feedback if needed
        return
      }

      if (isTyping()) return

      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedSceneId) {
        e.preventDefault()
        deleteScene(selectedSceneId)
        selectScene(null)
        return
      }

      if (e.key === 'Escape') {
        selectScene(null)
      }
    }

    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [activeTab, selectedSceneId, deleteScene, undo, selectScene])
}
