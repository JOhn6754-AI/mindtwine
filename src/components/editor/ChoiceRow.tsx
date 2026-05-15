import { Trash2, ArrowRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import type { Choice, Scene } from '@/types'

interface Props {
  choice: Choice
  scenes: Scene[]
  currentSceneId: string
  onChange: (patch: Partial<Omit<Choice, 'id'>>) => void
  onDelete: () => void
}

export function ChoiceRow({ choice, scenes, currentSceneId, onChange, onDelete }: Props) {
  const otherScenes = scenes.filter((s) => s.id !== currentSceneId)

  return (
    <div className="flex items-center gap-1.5 group">
      <div className="flex-1 min-w-0 space-y-1">
        <Input
          value={choice.text}
          onChange={(e) => onChange({ text: e.target.value })}
          placeholder="Choice text..."
          className="h-8 text-xs bg-muted/50 border-border"
        />
        <div className="flex items-center gap-1.5">
          <ArrowRight className="w-3 h-3 text-muted-foreground/60 flex-shrink-0" />
          <select
            value={choice.targetSceneId}
            onChange={(e) => onChange({ targetSceneId: e.target.value })}
            className="flex-1 text-[11px] bg-muted/50 border border-border rounded-md px-2 h-7 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">— Link to scene —</option>
            {otherScenes.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title || 'Untitled Scene'}
              </option>
            ))}
          </select>
        </div>
      </div>
      <button
        onClick={onDelete}
        className="w-7 h-7 flex items-center justify-center rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors flex-shrink-0 opacity-0 group-hover:opacity-100"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}
