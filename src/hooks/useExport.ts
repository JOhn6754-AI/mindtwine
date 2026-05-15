import { useProjectStore } from '@/stores/useProjectStore'
import { generateStandaloneHtml } from '@/lib/exportEngine'
import { downloadBlob } from '@/lib/utils'

export function useExport() {
  const project = useProjectStore((s) => s.project)
  const importProjectJson = useProjectStore((s) => s.importProjectJson)

  const exportHtml = () => {
    if (!project) return
    const html = generateStandaloneHtml(project)
    const blob = new Blob([html], { type: 'text/html' })
    downloadBlob(blob, `${project.name.replace(/\s+/g, '-').toLowerCase()}.html`)
  }

  const exportJson = () => {
    if (!project) return
    const json = JSON.stringify(project, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    downloadBlob(blob, `${project.name.replace(/\s+/g, '-').toLowerCase()}.mindtwine`)
  }

  const importJson = (file: File): Promise<boolean> => {
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const json = e.target?.result as string
        resolve(importProjectJson(json))
      }
      reader.onerror = () => resolve(false)
      reader.readAsText(file)
    })
  }

  return { exportHtml, exportJson, importJson, hasProject: !!project }
}
