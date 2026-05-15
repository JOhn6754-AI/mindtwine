import { useEffect, useRef, useState } from 'react'
import { useProjectStore } from '@/stores/useProjectStore'

export function useAutoSave() {
  const project = useProjectStore((s) => s.project)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!project) return
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setLastSaved(new Date())
    }, 1500)
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [project])

  return { lastSaved }
}
