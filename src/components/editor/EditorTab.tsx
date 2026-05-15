import { EditorCanvas } from './EditorCanvas'
import { SceneSidebar } from './SceneSidebar'

export function EditorTab() {
  return (
    <div className="flex flex-1 overflow-hidden">
      <EditorCanvas />
      <SceneSidebar />
    </div>
  )
}
