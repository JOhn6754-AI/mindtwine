import type { Edge } from '@xyflow/react'
import type { Scene } from './scene'

export interface NodePosition {
  x: number
  y: number
}

export interface SceneNodeData extends Record<string, unknown> {
  scene: Scene
  isStartScene: boolean
}

export interface SceneFlowNode {
  id: string
  type: 'sceneNode'
  position: NodePosition
  data: SceneNodeData
}

export interface Project {
  id: string
  name: string
  scenes: Scene[]
  nodes: SceneFlowNode[]
  edges: Edge[]
  startSceneId: string | null
  createdAt: string
  updatedAt: string
}
