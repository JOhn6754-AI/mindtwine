import type { Project } from '@/types'
import { generateId } from './utils'

function svgPlaceholder(label: string, color: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${color};stop-opacity:1" />
      <stop offset="100%" style="stop-color:#0f0f1a;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#g)"/>
  <text x="400" y="200" font-family="Inter,sans-serif" font-size="32" font-weight="600" fill="rgba(255,255,255,0.9)" text-anchor="middle">${label}</text>
  <text x="400" y="250" font-family="Inter,sans-serif" font-size="16" fill="rgba(255,255,255,0.4)" text-anchor="middle">Scene Image</text>
</svg>`
  return `data:image/svg+xml;base64,${btoa(svg)}`
}

const s1 = generateId()
const s2 = generateId()
const s3 = generateId()
const s4 = generateId()
const s5 = generateId()

const c1a = generateId()
const c1b = generateId()
const c2a = generateId()
const c2b = generateId()
const c3a = generateId()
const c3b = generateId()
const c4a = generateId()

export const sampleProject: Project = {
  id: generateId(),
  name: 'The Lost Expedition',
  startSceneId: s1,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  scenes: [
    {
      id: s1,
      title: 'The Dark Forest',
      imageBase64: svgPlaceholder('The Dark Forest', '#1a1a4e'),
      narrativeText:
        'You stand at the edge of an ancient forest. The trees tower above you, their gnarled branches blocking out the moonlight. A cold wind carries whispers from the depths ahead.\n\nYour lantern flickers. Somewhere in the darkness, something moves.',
      choices: [
        { id: c1a, text: 'Enter the forest', targetSceneId: s2 },
        { id: c1b, text: 'Follow the river path', targetSceneId: s3 },
      ],
    },
    {
      id: s2,
      title: 'The Ancient Tree',
      imageBase64: svgPlaceholder('The Ancient Tree', '#1a3a1a'),
      narrativeText:
        'Deep in the forest, you discover an enormous oak tree, its trunk wider than a house. Strange glowing symbols are carved into its bark. At its roots lies a leather-bound journal.\n\nThe air hums with strange energy.',
      choices: [
        { id: c2a, text: 'Read the journal', targetSceneId: s4 },
        { id: c2b, text: 'Climb the tree', targetSceneId: s5 },
      ],
    },
    {
      id: s3,
      title: 'The Hidden Cave',
      imageBase64: svgPlaceholder('The Hidden Cave', '#3a1a1a'),
      narrativeText:
        "The river leads you to a hidden cave entrance, partially concealed behind a waterfall. Inside, you can see the faint glint of gold. But the sound of breathing echoes from within — you're not alone.\n\nYour heart pounds.",
      choices: [
        { id: c3a, text: 'Sneak inside carefully', targetSceneId: s4 },
        { id: c3b, text: 'Call out into the cave', targetSceneId: s5 },
      ],
    },
    {
      id: s4,
      title: 'The Treasure Chamber',
      imageBase64: svgPlaceholder('The Treasure Chamber', '#3a2a0a'),
      narrativeText:
        "You've found it — the legendary Treasure Chamber of the Lost Expedition. Ancient coins, jeweled artifacts, and a glowing orb fill the room. The journal was a map all along.\n\nYou've uncovered a mystery centuries in the making. Congratulations, explorer.",
      choices: [{ id: c4a, text: 'Take the orb and leave', targetSceneId: s1 }],
    },
    {
      id: s5,
      title: 'The Guardian Awakens',
      imageBase64: svgPlaceholder('The Guardian', '#2a0a3a'),
      narrativeText:
        "A massive stone guardian blocks your path. Its eyes glow with ancient fire. But it speaks — it has been waiting for someone worthy to pass.\n\n\"Prove your worth,\" it rumbles. The ground shakes.",
      choices: [{ id: generateId(), text: 'Start over', targetSceneId: s1 }],
    },
  ],
  nodes: [
    { id: s1, type: 'sceneNode', position: { x: 80, y: 200 }, data: { scene: {} as never, isStartScene: true } },
    { id: s2, type: 'sceneNode', position: { x: 380, y: 80 }, data: { scene: {} as never, isStartScene: false } },
    { id: s3, type: 'sceneNode', position: { x: 380, y: 320 }, data: { scene: {} as never, isStartScene: false } },
    { id: s4, type: 'sceneNode', position: { x: 680, y: 80 }, data: { scene: {} as never, isStartScene: false } },
    { id: s5, type: 'sceneNode', position: { x: 680, y: 320 }, data: { scene: {} as never, isStartScene: false } },
  ],
  edges: [
    { id: c1a, source: s1, target: s2, type: 'choiceEdge', label: 'Enter the forest', animated: false },
    { id: c1b, source: s1, target: s3, type: 'choiceEdge', label: 'Follow the river path', animated: false },
    { id: c2a, source: s2, target: s4, type: 'choiceEdge', label: 'Read the journal', animated: false },
    { id: c2b, source: s2, target: s5, type: 'choiceEdge', label: 'Climb the tree', animated: false },
    { id: c3a, source: s3, target: s4, type: 'choiceEdge', label: 'Sneak inside', animated: false },
    { id: c3b, source: s3, target: s5, type: 'choiceEdge', label: 'Call out', animated: false },
  ],
}
