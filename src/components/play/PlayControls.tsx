import { RotateCcw, Pencil } from 'lucide-react'
import { useEditorStore } from '@/stores/useEditorStore'
import { usePlaySession } from '@/hooks/usePlaySession'
import { useProjectStore } from '@/stores/useProjectStore'

export function PlayControls() {
  const setTab = useEditorStore((s) => s.setTab)
  const restart = usePlaySession((s) => s.restart)
  const project = useProjectStore((s) => s.project)

  return (
    <div className="fixed top-4 right-4 z-20 flex gap-2">
      <button
        onClick={() => {
          if (project?.startSceneId) restart(project.startSceneId)
        }}
        className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur border border-white/15 rounded-xl text-sm text-white/80 transition-all"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Restart
      </button>
      <button
        onClick={() => setTab('editor')}
        className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur border border-white/15 rounded-xl text-sm text-white/80 transition-all"
      >
        <Pencil className="w-3.5 h-3.5" />
        Editor
      </button>
    </div>
  )
}
