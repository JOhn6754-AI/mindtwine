import { useState } from 'react'
import { Download, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useExport } from '@/hooks/useExport'
import { toast } from '@/hooks/useToast'

export function PublishButton() {
  const { exportHtml, hasProject } = useExport()
  const [loading, setLoading] = useState(false)

  const handle = async () => {
    setLoading(true)
    try {
      exportHtml()
      toast({ title: 'Game exported!', description: 'Standalone HTML file downloaded.' })
    } catch {
      toast({ title: 'Export failed', variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      className="w-full h-12 text-base gap-2 bg-primary hover:bg-primary/90"
      onClick={handle}
      disabled={!hasProject || loading}
    >
      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
      Publish Game as HTML
    </Button>
  )
}
