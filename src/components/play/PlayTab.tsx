import { useEffect } from 'react'
import { SceneView } from './SceneView'
import { PlayControls } from './PlayControls'
import { usePlaySession } from '@/hooks/usePlaySession'
import { useProjectStore } from '@/stores/useProjectStore'

export function PlayTab() {
  const project = useProjectStore((s) => s.project)
  const currentSceneId = usePlaySession((s) => s.currentSceneId)
  const start = usePlaySession((s) => s.start)

  // Auto-start when switching to Play tab
  useEffect(() => {
    if (project?.startSceneId && !currentSceneId) {
      start(project.startSceneId)
    }
  }, [project?.startSceneId, currentSceneId, start])

  // Re-sync if start scene changes in editor
  useEffect(() => {
    if (project?.startSceneId && !currentSceneId) {
      start(project.startSceneId)
    }
  }, [project?.startSceneId, currentSceneId, start])

  if (!project) {
    return (
      <div className="flex-1 flex items-center justify-center text-muted-foreground">
        <p>No project loaded</p>
      </div>
    )
  }

  if (!project.startSceneId) {
    return (
      <div className="flex-1 flex items-center justify-center text-center px-8">
        <div className="space-y-2">
          <p className="text-foreground font-medium">No starting scene set</p>
          <p className="text-sm text-muted-foreground">Right-click a scene in the editor and choose "Set as Start"</p>
        </div>
      </div>
    )
  }

  const currentScene = project.scenes.find((s) => s.id === currentSceneId)
    ?? project.scenes.find((s) => s.id === project.startSceneId)

  if (!currentScene) {
    return (
      <div className="flex-1 flex items-center justify-center text-muted-foreground">
        <p>Scene not found</p>
      </div>
    )
  }

  return (
    <div className="flex-1 relative overflow-hidden bg-black">
      {/* key forces remount on scene change, triggering fade-in animation */}
      <SceneView key={currentSceneId ?? currentScene.id} scene={currentScene} />
      <PlayControls />
    </div>
  )
}
