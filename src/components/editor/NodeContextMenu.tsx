import { useEffect, useRef } from 'react'
import { Star, Trash2, X } from 'lucide-react'
import { useProjectStore } from '@/stores/useProjectStore'
import { useEditorStore } from '@/stores/useEditorStore'

export function NodeContextMenu() {
  const contextMenu = useEditorStore((s) => s.contextMenu)
  const closeContextMenu = useEditorStore((s) => s.closeContextMenu)
  const selectScene = useEditorStore((s) => s.selectScene)
  const setStartScene = useProjectStore((s) => s.setStartScene)
  const deleteScene = useProjectStore((s) => s.deleteScene)
  const project = useProjectStore((s) => s.project)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        closeContextMenu()
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [closeContextMenu])

  if (!contextMenu) return null

  const isStart = project?.startSceneId === contextMenu.sceneId

  return (
    <div
      ref={ref}
      className="fixed z-50 bg-card border border-border rounded-xl shadow-2xl py-1 min-w-[160px] animate-scale-in"
      style={{ left: contextMenu.x, top: contextMenu.y }}
    >
      {!isStart && (
        <button
          className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent text-foreground transition-colors"
          onClick={() => {
            setStartScene(contextMenu.sceneId)
            closeContextMenu()
          }}
        >
          <Star className="w-3.5 h-3.5" />
          Set as Start
        </button>
      )}
      <button
        className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-destructive/20 text-destructive transition-colors"
        onClick={() => {
          deleteScene(contextMenu.sceneId)
          selectScene(null)
          closeContextMenu()
        }}
      >
        <Trash2 className="w-3.5 h-3.5" />
        Delete Scene
      </button>
      <div className="border-t border-border mt-1 pt-1">
        <button
          className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent text-muted-foreground transition-colors"
          onClick={closeContextMenu}
        >
          <X className="w-3.5 h-3.5" />
          Cancel
        </button>
      </div>
    </div>
  )
}
