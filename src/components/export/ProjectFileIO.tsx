import { useRef } from 'react'
import { Save, FolderOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useExport } from '@/hooks/useExport'
import { toast } from '@/hooks/useToast'

export function ProjectFileIO() {
  const { exportJson, importJson, hasProject } = useExport()
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="flex gap-3">
      <Button
        variant="outline"
        className="flex-1 h-10 gap-2 text-sm"
        onClick={exportJson}
        disabled={!hasProject}
      >
        <Save className="w-4 h-4" />
        Save .mindtwine
      </Button>
      <Button
        variant="outline"
        className="flex-1 h-10 gap-2 text-sm"
        onClick={() => inputRef.current?.click()}
      >
        <FolderOpen className="w-4 h-4" />
        Load .mindtwine
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept=".mindtwine,application/json"
        className="hidden"
        onChange={async (e) => {
          const file = e.target.files?.[0]
          if (!file) return
          const ok = await importJson(file)
          if (ok) {
            toast({ title: 'Project loaded', description: file.name })
          } else {
            toast({ title: 'Invalid file', description: 'Could not read .mindtwine file.', variant: 'destructive' })
          }
          e.target.value = ''
        }}
      />
    </div>
  )
}
