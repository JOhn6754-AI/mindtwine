import { FileCode2, PackageOpen, Shield, Globe } from 'lucide-react'
import { PublishButton } from './PublishButton'
import { ProjectFileIO } from './ProjectFileIO'
import { Separator } from '@/components/ui/separator'
import { useProjectStore } from '@/stores/useProjectStore'

export function ExportTab() {
  const project = useProjectStore((s) => s.project)

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-lg mx-auto px-6 py-12 space-y-8">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Export</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Share your story or back up your project.
          </p>
        </div>

        {project && (
          <div className="bg-muted/30 border border-border rounded-xl p-4 space-y-1">
            <p className="text-sm font-medium text-foreground">{project.name}</p>
            <p className="text-xs text-muted-foreground">
              {project.scenes.length} scenes · {project.edges.length} connections
            </p>
          </div>
        )}

        {/* Publish as HTML */}
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
              <FileCode2 className="w-4.5 h-4.5 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Publish as Playable HTML</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Single standalone HTML file with all images embedded. No internet required — host it anywhere or share directly.
              </p>
            </div>
          </div>
          <PublishButton />
        </div>

        <Separator />

        {/* Project File */}
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
              <PackageOpen className="w-4.5 h-4.5 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Project File (.mindtwine)</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Save your full project including all images. Reload it anytime to continue editing.
              </p>
            </div>
          </div>
          <ProjectFileIO />
        </div>

        <Separator />

        {/* Cloudflare note */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
              <Globe className="w-4.5 h-4.5 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Deploy to the Web</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Drop the exported HTML onto any static host — Cloudflare Pages, Netlify, or even a USB drive.
              </p>
            </div>
          </div>
          <div className="bg-muted/30 border border-border rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-medium text-foreground">Cloudflare Pages (Recommended)</span>
            </div>
            <ol className="text-xs text-muted-foreground space-y-1 pl-5 list-decimal">
              <li>Push your project to a GitHub repository</li>
              <li>Go to Cloudflare Dashboard → Pages → Create application</li>
              <li>Connect your GitHub repo</li>
              <li>Set build command: <code className="bg-muted px-1 rounded text-[10px]">npm run build</code></li>
              <li>Set output directory: <code className="bg-muted px-1 rounded text-[10px]">dist</code></li>
              <li>Deploy — you get HTTPS + DDoS protection + global CDN free</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
