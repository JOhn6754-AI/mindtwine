import { useState } from 'react'
import { Pencil, Play, Download, Edit2, Check, RotateCcw, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useEditorStore } from '@/stores/useEditorStore'
import { useProjectStore } from '@/stores/useProjectStore'
import { useAutoSave } from '@/hooks/useAutoSave'
import type { AppTab } from '@/types'

const TABS: { id: AppTab; label: string; icon: typeof Pencil }[] = [
  { id: 'editor', label: 'Editor', icon: Pencil },
  { id: 'play', label: 'Play', icon: Play },
  { id: 'export', label: 'Export', icon: Download },
]

export function TopBar() {
  const activeTab = useEditorStore((s) => s.activeTab)
  const setTab = useEditorStore((s) => s.setTab)
  const project = useProjectStore((s) => s.project)
  const renameProject = useProjectStore((s) => s.renameProject)
  const undo = useProjectStore((s) => s.undo)
  const { lastSaved } = useAutoSave()

  const [editingName, setEditingName] = useState(false)
  const [nameInput, setNameInput] = useState('')

  const startEdit = () => {
    setNameInput(project?.name ?? '')
    setEditingName(true)
  }

  const commitEdit = () => {
    if (nameInput.trim()) renameProject(nameInput.trim())
    setEditingName(false)
  }

  return (
    <header className="flex items-center h-12 px-4 border-b border-border bg-card/80 backdrop-blur flex-shrink-0 gap-3">
      {/* Logo */}
      <div className="flex items-center gap-2 mr-2">
        <Sparkles className="w-4 h-4 text-primary" />
        <span className="text-sm font-semibold text-foreground hidden sm:block">MindTwine</span>
      </div>

      {/* Project name */}
      <div className="flex items-center gap-1.5 min-w-0">
        {editingName ? (
          <>
            <Input
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="h-7 w-40 text-sm bg-background"
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitEdit()
                if (e.key === 'Escape') setEditingName(false)
              }}
              autoFocus
            />
            <button onClick={commitEdit} className="w-6 h-6 flex items-center justify-center text-primary">
              <Check className="w-3.5 h-3.5" />
            </button>
          </>
        ) : (
          <>
            <span className="text-sm text-foreground truncate max-w-[160px]">
              {project?.name ?? 'Untitled'}
            </span>
            {project && (
              <button
                onClick={startEdit}
                className="w-5 h-5 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <Edit2 className="w-3 h-3" />
              </button>
            )}
          </>
        )}
      </div>

      {/* Save indicator */}
      {lastSaved && (
        <span className="text-[10px] text-muted-foreground/60 hidden md:block">
          Saved
        </span>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Undo */}
      {activeTab === 'editor' && (
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={undo} title="Undo (Ctrl+Z)">
          <RotateCcw className="w-3.5 h-3.5" />
        </Button>
      )}

      {/* Tab pills */}
      <nav className="flex items-center bg-muted/60 rounded-xl p-0.5 gap-0.5">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-1.5 px-3 h-7 rounded-lg text-xs font-medium transition-all ${
              activeTab === id
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon className="w-3 h-3" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </nav>
    </header>
  )
}
