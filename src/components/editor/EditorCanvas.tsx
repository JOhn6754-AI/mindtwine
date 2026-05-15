import { useCallback, useRef } from 'react'
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  MiniMap,
  Controls,
  ReactFlowProvider,
  type NodeMouseHandler,
  type OnConnect,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { SceneNode } from './SceneNode'
import { ChoiceEdge } from './ChoiceEdge'
import { FlowToolbar } from './FlowToolbar'
import { NodeContextMenu } from './NodeContextMenu'
import { useProjectStore } from '@/stores/useProjectStore'
import { useEditorStore } from '@/stores/useEditorStore'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { SceneFlowNode } from '@/types'
import type { NodeChange, EdgeChange, NodeTypes, EdgeTypes } from '@xyflow/react'

// CRITICAL: defined at module scope to prevent React Flow re-registration on every render
const nodeTypes: NodeTypes = { sceneNode: SceneNode as NodeTypes['string'] }
const edgeTypes: EdgeTypes = { choiceEdge: ChoiceEdge as EdgeTypes['string'] }


function EditorCanvasInner() {
  const project = useProjectStore((s) => s.project)
  const onNodesChange = useProjectStore((s) => s.onNodesChange)
  const onEdgesChange = useProjectStore((s) => s.onEdgesChange)
  const onConnect = useProjectStore((s) => s.onConnect)
  const addScene = useProjectStore((s) => s.addScene)

  const selectScene = useEditorStore((s) => s.selectScene)
  const openContextMenu = useEditorStore((s) => s.openContextMenu)
  const closeContextMenu = useEditorStore((s) => s.closeContextMenu)

  const wrapperRef = useRef<HTMLDivElement>(null)

  const handleNodeClick: NodeMouseHandler = useCallback(
    (_event, node) => {
      selectScene(node.id)
      closeContextMenu()
    },
    [selectScene, closeContextMenu],
  )

  const handlePaneClick = useCallback(() => {
    selectScene(null)
    closeContextMenu()
  }, [selectScene, closeContextMenu])

  const handleNodeContextMenu: NodeMouseHandler = useCallback(
    (event, node) => {
      event.preventDefault()
      openContextMenu({ x: event.clientX, y: event.clientY, sceneId: node.id })
    },
    [openContextMenu],
  )

  const handleDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault()
      const bounds = wrapperRef.current?.getBoundingClientRect()
      if (!bounds) return
      addScene({ x: event.clientX - bounds.left - 96, y: event.clientY - bounds.top - 70 })
    },
    [addScene],
  )

  if (!project) {
    return (
      <div className="flex-1 flex items-center justify-center text-muted-foreground">
        <p>No project loaded</p>
      </div>
    )
  }

  return (
    <div ref={wrapperRef} className="flex-1 relative" onDrop={handleDrop} onDragOver={(e) => e.preventDefault()}>
      <TooltipProvider delayDuration={400}>
        <ReactFlow
          nodes={project.nodes as SceneFlowNode[]}
          edges={project.edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onNodesChange={(changes) => onNodesChange(changes as NodeChange<SceneFlowNode>[])}
          onEdgesChange={(changes) => onEdgesChange(changes as EdgeChange[])}
          onConnect={onConnect as OnConnect}
          onNodeClick={handleNodeClick}
          onPaneClick={handlePaneClick}
          onNodeContextMenu={handleNodeContextMenu}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.1}
          maxZoom={2}
          proOptions={{ hideAttribution: true }}
          deleteKeyCode={null}
        >
          <Background variant={BackgroundVariant.Dots} gap={24} size={1.5} />
          <Controls showInteractive={false} />
          <MiniMap
            nodeStrokeWidth={3}
            nodeColor={(n) => {
              const data = n.data as { isStartScene?: boolean }
              return data?.isStartScene ? 'hsl(262 80% 65%)' : 'hsl(222 47% 15%)'
            }}
            maskColor="hsl(222 47% 5% / 0.7)"
          />
          <FlowToolbar />
        </ReactFlow>
      </TooltipProvider>
      <NodeContextMenu />
    </div>
  )
}

export function EditorCanvas() {
  return (
    <ReactFlowProvider>
      <EditorCanvasInner />
    </ReactFlowProvider>
  )
}
