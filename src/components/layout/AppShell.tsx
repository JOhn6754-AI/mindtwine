import { TopBar } from './TopBar'
import { WelcomeScreen } from './WelcomeScreen'
import { EditorTab } from '@/components/editor/EditorTab'
import { PlayTab } from '@/components/play/PlayTab'
import { ExportTab } from '@/components/export/ExportTab'
import { useEditorStore } from '@/stores/useEditorStore'
import { useProjectStore } from '@/stores/useProjectStore'
import { useSettingsStore } from '@/stores/useSettingsStore'

export function AppShell() {
  const activeTab = useEditorStore((s) => s.activeTab)
  const project = useProjectStore((s) => s.project)
  const hasVisited = useSettingsStore((s) => s.hasVisited)

  const showWelcome = !hasVisited || !project

  return (
    <div className="h-full flex flex-col">
      {showWelcome ? (
        <WelcomeScreen />
      ) : (
        <>
          <TopBar />
          {/* Keep all tabs mounted to preserve React Flow viewport state */}
          <div className={`flex-1 overflow-hidden flex flex-col ${activeTab === 'editor' ? '' : 'hidden'}`}>
            <EditorTab />
          </div>
          <div className={`flex-1 overflow-hidden flex flex-col ${activeTab === 'play' ? '' : 'hidden'}`}>
            <PlayTab />
          </div>
          <div className={`flex-1 overflow-hidden flex flex-col ${activeTab === 'export' ? '' : 'hidden'}`}>
            <ExportTab />
          </div>
        </>
      )}
    </div>
  )
}
