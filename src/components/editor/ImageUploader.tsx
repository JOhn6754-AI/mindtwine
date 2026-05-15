import { useRef, useState } from 'react'
import { Upload, ImageIcon, X, Loader2 } from 'lucide-react'
import { useImageUpload } from '@/hooks/useImageUpload'
import { cn } from '@/lib/utils'
import { toast } from '@/hooks/useToast'

interface Props {
  currentImage: string | null
  onImageChange: (base64: string | null) => void
}

export function ImageUploader({ currentImage, onImageChange }: Props) {
  const [dragging, setDragging] = useState(false)
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const { processFile } = useImageUpload()

  const handle = async (file: File) => {
    setLoading(true)
    try {
      const result = await processFile(file)
      if (result.base64) {
        onImageChange(result.base64)
        if (result.oversized) {
          toast({ title: 'Large image', description: 'Image was compressed. Large images increase export file size.' })
        }
      } else {
        toast({ title: 'Preview unavailable', description: 'HEIC format not supported for preview in this browser.' })
      }
    } catch {
      toast({ title: 'Upload failed', description: 'Could not process image.', variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-2">
      <div
        className={cn(
          'relative aspect-video rounded-xl border-2 border-dashed overflow-hidden cursor-pointer transition-all',
          dragging ? 'border-primary bg-primary/10' : 'border-border bg-muted/50 hover:border-muted-foreground',
          loading && 'pointer-events-none',
        )}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          const file = e.dataTransfer.files[0]
          if (file) handle(file)
        }}
      >
        {loading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="w-6 h-6 text-muted-foreground animate-spin" />
          </div>
        ) : currentImage ? (
          <>
            <img src={currentImage} alt="Scene" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
              <div className="bg-card/80 backdrop-blur rounded-lg px-3 py-1.5 text-sm font-medium text-foreground flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5" />
                Replace image
              </div>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div className="text-center">
              <p className="text-xs font-medium">Drop image or click to upload</p>
              <p className="text-[10px] mt-0.5 opacity-60">JPG, PNG, GIF, WEBP, HEIC</p>
            </div>
          </div>
        )}
      </div>

      {currentImage && (
        <button
          className="text-[11px] text-muted-foreground hover:text-destructive flex items-center gap-1 transition-colors"
          onClick={() => onImageChange(null)}
        >
          <X className="w-3 h-3" />
          Remove image
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/gif,image/webp,image/heic,.heic"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) handle(file)
          e.target.value = ''
        }}
      />
    </div>
  )
}
