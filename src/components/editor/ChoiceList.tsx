import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { ChoiceRow } from './ChoiceRow'
import { useProjectStore } from '@/stores/useProjectStore'
import type { Scene } from '@/types'

interface Props {
  scene: Scene
  allScenes: Scene[]
}

export function ChoiceList({ scene, allScenes }: Props) {
  const addChoice = useProjectStore((s) => s.addChoice)
  const updateChoice = useProjectStore((s) => s.updateChoice)
  const deleteChoice = useProjectStore((s) => s.deleteChoice)

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-xs text-muted-foreground">Choices</Label>
        <Button
          variant="ghost"
          size="sm"
          className="h-6 text-[11px] text-muted-foreground hover:text-foreground px-2"
          onClick={() => addChoice(scene.id)}
        >
          <Plus className="w-3 h-3 mr-1" />
          Add
        </Button>
      </div>

      {scene.choices.length === 0 ? (
        <p className="text-[11px] text-muted-foreground/60 italic py-2">
          No choices yet — this will be an ending scene.
        </p>
      ) : (
        <div className="space-y-3">
          {scene.choices.map((choice) => (
            <ChoiceRow
              key={choice.id}
              choice={choice}
              scenes={allScenes}
              currentSceneId={scene.id}
              onChange={(patch) => updateChoice(scene.id, choice.id, patch)}
              onDelete={() => deleteChoice(scene.id, choice.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
