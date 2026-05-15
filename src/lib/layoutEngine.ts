import dagre from 'dagre'
import type { SceneFlowNode } from '@/types'
import type { Edge } from '@xyflow/react'

const NODE_WIDTH = 200
const NODE_HEIGHT = 148

export function getAutoLayoutedNodes(
  nodes: SceneFlowNode[],
  edges: Edge[],
  direction: 'TB' | 'LR' = 'LR',
): SceneFlowNode[] {
  if (nodes.length === 0) return nodes

  const g = new dagre.graphlib.Graph()
  g.setDefaultEdgeLabel(() => ({}))
  g.setGraph({ rankdir: direction, ranksep: 100, nodesep: 60, marginx: 40, marginy: 40 })

  nodes.forEach((n) => g.setNode(n.id, { width: NODE_WIDTH, height: NODE_HEIGHT }))
  edges.forEach((e) => {
    if (e.source && e.target) g.setEdge(e.source, e.target)
  })

  dagre.layout(g)

  return nodes.map((n) => {
    const node = g.node(n.id)
    if (!node) return n
    return {
      ...n,
      position: {
        x: node.x - NODE_WIDTH / 2,
        y: node.y - NODE_HEIGHT / 2,
      },
    }
  })
}
