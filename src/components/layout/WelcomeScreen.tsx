import { useState, useRef } from 'react'
import { Sparkles, FolderOpen, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useProjectStore } from '@/stores/useProjectStore'
import { useSettingsStore } from '@/stores/useSettingsStore'
import { sampleProject } from '@/lib/sampleProject'
import { toast } from '@/hooks/useToast'

export function WelcomeScreen() {
  const [name, setName] = useState('My Story')
  const [creating, setCreating] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const createProject = useProjectStore((s) => s.createProject)
  const loadProject = useProjectStore((s) => s.loadProject)
  const importProjectJson = useProjectStore((s) => s.importProjectJson)
  const markVisited = useSettingsStore((s) => s.markVisited)

  const handleCreate = () => {
    if (!name.trim()) return
    setCreating(true)
    createProject(name.trim())
    markVisited()
  }

  const handleSample = () => {
    loadProject(sampleProject)
    markVisited()
    toast({ title: 'Sample loaded', description: '"The Lost Expedition" — 5 scenes ready to explore.' })
  }

  const handleLoad = async (file: File) => {
    const text = await file.text()
    const ok = importProjectJson(text)
    if (ok) {
      markVisited()
      toast({ title: 'Project loaded', description: file.name })
    } else {
      toast({ title: 'Invalid file', variant: 'destructive' })
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8 animate-scale-in">
        {/* Logo */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/20 border border-primary/30 mb-2">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">MindTwine</h1>
          <p className="text-sm text-muted-foreground">Visual interactive story builder</p>
        </div>

        {/* New Project */}
        <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-foreground">Start a new story</h2>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Project name</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My Story"
              className="h-10"
              onKeyDown={(e) => { if (e.key === 'Enter') handleCreate() }}
              autoFocus
            />
          </div>
          <Button
            className="w-full h-10"
            onClick={handleCreate}
            disabled={!name.trim() || creating}
          >
            Create Story
          </Button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted-foreground">or</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Other options */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="h-12 gap-2 text-sm" onClick={handleSample}>
            <BookOpen className="w-4 h-4" />
            Load Sample
          </Button>
          <Button variant="outline" className="h-12 gap-2 text-sm" onClick={() => fileRef.current?.click()}>
            <FolderOpen className="w-4 h-4" />
            Open File
          </Button>
        </div>

        <input
          ref={fileRef}
          type="file"
          accept=".mindtwine,application/json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) handleLoad(f)
          }}
        />
      </div>
    </div>
  )
}
