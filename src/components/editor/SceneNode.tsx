import { memo } from 'react'
import { Handle, Position, type NodeProps, type Node } from '@xyflow/react'
import { ImageIcon, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { SceneNodeData } from '@/types'

export type SceneFlowNodeType = Node<SceneNodeData, 'sceneNode'>

function SceneNodeComponent({ data, selected }: NodeProps<SceneFlowNodeType>) {
  const { scene, isStartScene } = data

  return (
    <div
      className={cn(
        'w-48 rounded-xl border-2 bg-card shadow-xl transition-all duration-150 overflow-hidden',
        selected
          ? 'border-primary shadow-primary/20 shadow-2xl'
          : 'border-border hover:border-muted-foreground',
      )}
    >
      {/* Image thumbnail */}
      <div className="aspect-video bg-muted relative overflow-hidden">
        {scene.imageBase64 ? (
          <img
            src={scene.imageBase64}
            alt={scene.title}
            className="w-full h-full object-cover"
            draggable={false}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ImageIcon className="w-8 h-8 text-muted-foreground/40" />
          </div>
        )}
        {isStartScene && (
          <div className="absolute top-1.5 left-1.5 bg-primary/90 text-primary-foreground text-[9px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1">
            <Star className="w-2.5 h-2.5 fill-current" />
            START
          </div>
        )}
      </div>

      {/* Title */}
      <div className="px-3 py-2">
        <p className="text-xs font-medium text-foreground truncate">{scene.title || 'Untitled Scene'}</p>
        {scene.choices.length > 0 && (
          <p className="text-[10px] text-muted-foreground mt-0.5">
            {scene.choices.length} {scene.choices.length === 1 ? 'choice' : 'choices'}
          </p>
        )}
      </div>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  )
}

export const SceneNode = memo(SceneNodeComponent)
