import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  applyNodeChanges,
  applyEdgeChanges,
  type NodeChange,
  type EdgeChange,
  type Connection,
  type Edge,
} from '@xyflow/react'
import type { Project, SceneFlowNode } from '@/types'
import type { Scene, Choice } from '@/types/scene'
import { generateId } from '@/lib/utils'
import { getAutoLayoutedNodes } from '@/lib/layoutEngine'

const MAX_HISTORY = 20

interface ProjectStore {
  project: Project | null
  _history: Project[]
  _pushHistory: (project: Project) => void

  // Project lifecycle
  createProject: (name: string) => void
  loadProject: (project: Project) => void
  renameProject: (name: string) => void
  importProjectJson: (json: string) => boolean

  // Scene CRUD
  addScene: (position?: { x: number; y: number }) => string
  updateScene: (id: string, patch: Partial<Omit<Scene, 'id'>>) => void
  deleteScene: (id: string) => void
  setStartScene: (id: string) => void

  // Choice CRUD
  addChoice: (sceneId: string) => void
  updateChoice: (sceneId: string, choiceId: string, patch: Partial<Omit<Choice, 'id'>>) => void
  deleteChoice: (sceneId: string, choiceId: string) => void

  // React Flow sync
  onNodesChange: (changes: NodeChange<SceneFlowNode>[]) => void
  onEdgesChange: (changes: EdgeChange[]) => void
  onConnect: (connection: Connection) => void
  applyAutoLayout: () => void

  // Helpers
  getScene: (id: string) => Scene | undefined
  undo: () => void
}

function touch(project: Project): Project {
  return { ...project, updatedAt: new Date().toISOString() }
}

function syncNodeData(project: Project): Project {
  const sceneMap = new Map(project.scenes.map((s) => [s.id, s]))
  return {
    ...project,
    nodes: project.nodes.map((n) => ({
      ...n,
      data: {
        scene: sceneMap.get(n.id) ?? n.data.scene,
        isStartScene: n.id === project.startSceneId,
      },
    })),
  }
}

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set, get) => ({
      project: null,
      _history: [],

      _pushHistory: (project: Project) => {
        const h = get()._history
        const next = h.length >= MAX_HISTORY ? h.slice(1) : h
        set({ _history: [...next, project] })
      },

      createProject: (name) => {
        const id = generateId()
        const now = new Date().toISOString()
        const project: Project = {
          id,
          name,
          scenes: [],
          nodes: [],
          edges: [],
          startSceneId: null,
          createdAt: now,
          updatedAt: now,
        }
        set({ project, _history: [] })
      },

      loadProject: (project) => {
        set({ project: syncNodeData(project), _history: [] })
      },

      renameProject: (name) => {
        const { project } = get()
        if (!project) return
        set({ project: touch({ ...project, name }) })
      },

      importProjectJson: (json) => {
        try {
          const parsed = JSON.parse(json) as Project
          if (!parsed.id || !parsed.scenes) return false
          set({ project: syncNodeData(parsed), _history: [] })
          return true
        } catch {
          return false
        }
      },

      addScene: (position) => {
        const { project, _pushHistory } = get()
        if (!project) return ''
        const id = generateId()
        const pos = position ?? { x: 100 + project.nodes.length * 220, y: 200 }
        const scene: Scene = {
          id,
          title: `Scene ${project.scenes.length + 1}`,
          imageBase64: null,
          narrativeText: '',
          choices: [],
        }
        const node: SceneFlowNode = {
          id,
          type: 'sceneNode',
          position: pos,
          data: { scene, isStartScene: project.scenes.length === 0 },
        }
        const startSceneId = project.scenes.length === 0 ? id : project.startSceneId
        const updated = syncNodeData(
          touch({ ...project, scenes: [...project.scenes, scene], nodes: [...project.nodes, node], startSceneId }),
        )
        _pushHistory(project)
        set({ project: updated })
        return id
      },

      updateScene: (id, patch) => {
        const { project } = get()
        if (!project) return
        const scenes = project.scenes.map((s) => (s.id === id ? { ...s, ...patch } : s))
        set({ project: syncNodeData(touch({ ...project, scenes })) })
      },

      deleteScene: (id) => {
        const { project, _pushHistory } = get()
        if (!project) return
        _pushHistory(project)
        const scenes = project.scenes.filter((s) => s.id !== id)
        const nodes = project.nodes.filter((n) => n.id !== id)
        const edges = project.edges.filter((e) => e.source !== id && e.target !== id)
        const cleanedScenes = scenes.map((s) => ({
          ...s,
          choices: s.choices.filter((c) => c.targetSceneId !== id),
        }))
        const startSceneId =
          project.startSceneId === id ? (cleanedScenes[0]?.id ?? null) : project.startSceneId
        set({
          project: syncNodeData(
            touch({ ...project, scenes: cleanedScenes, nodes, edges, startSceneId }),
          ),
        })
      },

      setStartScene: (id) => {
        const { project } = get()
        if (!project) return
        set({ project: syncNodeData(touch({ ...project, startSceneId: id })) })
      },

      addChoice: (sceneId) => {
        const { project } = get()
        if (!project) return
        const choice: Choice = { id: generateId(), text: 'New choice', targetSceneId: '' }
        const scenes = project.scenes.map((s) =>
          s.id === sceneId ? { ...s, choices: [...s.choices, choice] } : s,
        )
        set({ project: syncNodeData(touch({ ...project, scenes })) })
      },

      updateChoice: (sceneId, choiceId, patch) => {
        const { project } = get()
        if (!project) return
        const scenes = project.scenes.map((s) => {
          if (s.id !== sceneId) return s
          const choices = s.choices.map((c) => (c.id === choiceId ? { ...c, ...patch } : c))
          return { ...s, choices }
        })

        let edges = project.edges
        if (patch.targetSceneId !== undefined) {
          const exists = project.edges.some((e) => e.id === choiceId)
          if (exists) {
            edges = project.edges.map((e) =>
              e.id === choiceId ? { ...e, target: patch.targetSceneId! } : e,
            )
          } else if (patch.targetSceneId) {
            edges = [...edges, { id: choiceId, source: sceneId, target: patch.targetSceneId, type: 'choiceEdge' }]
          }
        }
        if (patch.text !== undefined) {
          edges = edges.map((e) => (e.id === choiceId ? { ...e, label: patch.text } : e))
        }

        set({ project: syncNodeData(touch({ ...project, scenes, edges })) })
      },

      deleteChoice: (sceneId, choiceId) => {
        const { project } = get()
        if (!project) return
        const scenes = project.scenes.map((s) =>
          s.id === sceneId ? { ...s, choices: s.choices.filter((c) => c.id !== choiceId) } : s,
        )
        const edges = project.edges.filter((e) => e.id !== choiceId)
        set({ project: syncNodeData(touch({ ...project, scenes, edges })) })
      },

      onNodesChange: (changes) => {
        const { project } = get()
        if (!project) return
        const nodes = applyNodeChanges(changes, project.nodes as SceneFlowNode[]) as SceneFlowNode[]
        set({ project: { ...project, nodes } })
      },

      onEdgesChange: (changes) => {
        const { project } = get()
        if (!project) return
        const removedIds = changes
          .filter((c) => c.type === 'remove')
          .map((c) => (c as { id: string }).id)

        const edges = applyEdgeChanges(changes, project.edges)

        let scenes = project.scenes
        if (removedIds.length > 0) {
          scenes = project.scenes.map((s) => ({
            ...s,
            choices: s.choices.filter((c) => !removedIds.includes(c.id)),
          }))
        }
        set({ project: syncNodeData(touch({ ...project, edges, scenes })) })
      },

      onConnect: (connection) => {
        const { project } = get()
        if (!project) return
        const choiceId = generateId()
        const newEdge: Edge = {
          id: choiceId,
          source: connection.source,
          target: connection.target,
          type: 'choiceEdge',
          label: 'New choice',
        }
        const scenes = project.scenes.map((s) => {
          if (s.id !== connection.source) return s
          const choice: Choice = {
            id: choiceId,
            text: 'New choice',
            targetSceneId: connection.target,
          }
          return { ...s, choices: [...s.choices, choice] }
        })
        const edges = [...project.edges, newEdge]
        set({ project: syncNodeData(touch({ ...project, scenes, edges })) })
      },

      applyAutoLayout: () => {
        const { project, _pushHistory } = get()
        if (!project) return
        _pushHistory(project)
        const nodes = getAutoLayoutedNodes(project.nodes, project.edges)
        set({ project: syncNodeData(touch({ ...project, nodes })) })
      },

      getScene: (id) => get().project?.scenes.find((s) => s.id === id),

      undo: () => {
        const { _history } = get()
        if (_history.length === 0) return
        const prev = _history[_history.length - 1]
        set({ project: syncNodeData(prev), _history: _history.slice(0, -1) })
      },
    }),
    {
      name: 'mindtwine-project',
      partialize: (state) => ({ project: state.project }),
    },
  ),
)
