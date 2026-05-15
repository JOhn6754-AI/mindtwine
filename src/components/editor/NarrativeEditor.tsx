import { useEffect, useRef } from 'react'
import { Label } from '@/components/ui/label'

interface Props {
  value: string
  onChange: (value: string) => void
}

export function NarrativeEditor({ value, onChange }: Props) {
  const ref = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.max(el.scrollHeight, 100)}px`
  }, [value])

  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground">Scene Text</Label>
      <textarea
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Describe this scene... What does the player see, hear, feel?"
        className="w-full min-h-[100px] px-3 py-2 text-sm bg-muted/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring resize-none transition-colors"
        style={{ overflow: 'hidden' }}
      />
    </div>
  )
}
