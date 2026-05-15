import { useEffect, useRef } from 'react'
import { X, Star, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { ImageUploader } from './ImageUploader'
import { NarrativeEditor } from './NarrativeEditor'
import { ChoiceList } from './ChoiceList'
import { useProjectStore } from '@/stores/useProjectStore'
import { useEditorStore } from '@/stores/useEditorStore'
import { cn } from '@/lib/utils'

export function SceneSidebar() {
  const selectedSceneId = useEditorStore((s) => s.selectedSceneId)
  const sidebarOpen = useEditorStore((s) => s.sidebarOpen)
  const selectScene = useEditorStore((s) => s.selectScene)

  const project = useProjectStore((s) => s.project)
  const updateScene = useProjectStore((s) => s.updateScene)
  const deleteScene = useProjectStore((s) => s.deleteScene)
  const setStartScene = useProjectStore((s) => s.setStartScene)

  const scene = selectedSceneId ? project?.scenes.find((s) => s.id === selectedSceneId) : null
  const isStart = scene?.id === project?.startSceneId
  const prevIdRef = useRef<string | null>(null)

  // Scroll to top when switching scenes
  const scrollRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (selectedSceneId !== prevIdRef.current) {
      prevIdRef.current = selectedSceneId
      scrollRef.current?.scrollTo({ top: 0 })
    }
  }, [selectedSceneId])

  return (
    <div
      className={cn(
        'flex-shrink-0 w-80 border-l border-border bg-card flex flex-col transition-all duration-300 overflow-hidden',
        sidebarOpen ? 'translate-x-0' : 'translate-x-full w-0 border-l-0',
      )}
    >
      {scene ? (
        <>
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border flex-shrink-0">
            <h3 className="text-sm font-semibold text-foreground">Scene Editor</h3>
            <button
              onClick={() => selectScene(null)}
              className="w-6 h-6 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <ScrollArea className="flex-1">
            <div ref={scrollRef} className="p-4 space-y-5">
              {/* Scene Title */}
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Scene Title</Label>
                <Input
                  value={scene.title}
                  onChange={(e) => updateScene(scene.id, { title: e.target.value })}
                  placeholder="Scene title..."
                  className="h-9 bg-muted/50 border-border"
                />
              </div>

              {/* Image */}
              <ImageUploader
                currentImage={scene.imageBase64}
                onImageChange={(base64) => updateScene(scene.id, { imageBase64: base64 })}
              />

              <Separator />

              {/* Narrative */}
              <NarrativeEditor
                value={scene.narrativeText}
                onChange={(text) => updateScene(scene.id, { narrativeText: text })}
              />

              <Separator />

              {/* Choices */}
              <ChoiceList scene={scene} allScenes={project?.scenes ?? []} />

              <Separator />

              {/* Actions */}
              <div className="space-y-2 pb-2">
                {!isStart && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full h-9 text-xs"
                    onClick={() => setStartScene(scene.id)}
                  >
                    <Star className="w-3.5 h-3.5 mr-2" />
                    Set as Starting Scene
                  </Button>
                )}
                {isStart && (
                  <div className="flex items-center gap-2 text-xs text-primary px-1">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>This is the starting scene</span>
                  </div>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full h-9 text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={() => {
                    deleteScene(scene.id)
                    selectScene(null)
                  }}
                >
                  <Trash2 className="w-3.5 h-3.5 mr-2" />
                  Delete Scene
                </Button>
              </div>
            </div>
          </ScrollArea>
        </>
      ) : (
        <div className="flex-1 flex items-center justify-center p-6 text-center">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Select a scene to edit</p>
            <p className="text-xs text-muted-foreground/60">Click any node on the canvas</p>
          </div>
        </div>
      )}
    </div>
  )
}
