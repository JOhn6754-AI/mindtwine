import type { Project } from '@/types'

interface ExportScene {
  title: string
  imageBase64: string | null
  narrativeText: string
  choices: Array<{ id: string; text: string; targetSceneId: string }>
}

interface GameData {
  title: string
  startSceneId: string
  scenes: Record<string, ExportScene>
}

export function generateStandaloneHtml(project: Project): string {
  const gameData: GameData = {
    title: project.name,
    startSceneId: project.startSceneId ?? project.scenes[0]?.id ?? '',
    scenes: {},
  }

  for (const scene of project.scenes) {
    gameData.scenes[scene.id] = {
      title: scene.title,
      imageBase64: scene.imageBase64,
      narrativeText: scene.narrativeText,
      choices: scene.choices.map((c) => ({
        id: c.id,
        text: c.text,
        targetSceneId: c.targetSceneId,
      })),
    }
  }

  const dataJson = JSON.stringify(gameData)

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>${escapeHtml(project.name)}</title>
<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;overflow:hidden;background:#08090f;color:#e2e8f0;font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
#game{position:fixed;inset:0;display:flex;flex-direction:column}
#scene{position:relative;flex:1;display:flex;flex-direction:column;justify-content:flex-end;background:#08090f;background-size:cover;background-position:center;transition:opacity .35s ease}
#scene.hidden{opacity:0;pointer-events:none}
#scene.visible{opacity:1}
.vignette{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.92) 0%,rgba(0,0,0,.5) 40%,rgba(0,0,0,.15) 70%,transparent 100%);pointer-events:none}
.content{position:relative;z-index:1;padding:2rem 1.5rem 2.5rem;max-width:700px;margin:0 auto;width:100%}
.scene-title{font-size:.8rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.45);margin-bottom:.75rem}
.narrative{font-size:1.1rem;line-height:1.75;color:rgba(255,255,255,.9);margin-bottom:2rem;white-space:pre-wrap}
.choices{display:flex;flex-direction:column;gap:.75rem}
.choice-btn{width:100%;min-height:52px;padding:.9rem 1.5rem;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:12px;color:rgba(255,255,255,.9);font-size:1rem;font-weight:500;font-family:inherit;cursor:pointer;text-align:left;transition:background .2s,border-color .2s,transform .1s;-webkit-tap-highlight-color:transparent}
.choice-btn:hover{background:rgba(139,92,246,.2);border-color:rgba(139,92,246,.5);transform:translateX(4px)}
.choice-btn:active{transform:scale(.98)}
#controls{position:fixed;top:1rem;right:1rem;display:flex;gap:.5rem;z-index:10}
.ctrl-btn{padding:.5rem 1rem;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-radius:8px;color:rgba(255,255,255,.7);font-size:.8rem;font-family:inherit;cursor:pointer;transition:background .2s}
.ctrl-btn:hover{background:rgba(255,255,255,.15)}
#ending{display:none;position:fixed;inset:0;background:#08090f;align-items:center;justify-content:center;flex-direction:column;gap:1.5rem;z-index:20}
#ending.show{display:flex}
#ending h2{font-size:1.8rem;font-weight:600;color:#fff}
#ending p{color:rgba(255,255,255,.5);font-size:1rem}
.end-btn{padding:.75rem 2rem;background:#7c3aed;border:none;border-radius:10px;color:#fff;font-size:1rem;font-family:inherit;cursor:pointer}
.end-btn:hover{background:#6d28d9}
</style>
</head>
<body>
<div id="game">
  <div id="scene" class="hidden">
    <div class="vignette"></div>
    <div class="content">
      <div class="scene-title" id="scene-title"></div>
      <div class="narrative" id="narrative"></div>
      <div class="choices" id="choices"></div>
    </div>
  </div>
</div>
<div id="controls">
  <button class="ctrl-btn" onclick="restart()">↺ Restart</button>
</div>
<div id="ending">
  <h2>The End</h2>
  <p>This scene has no choices. Your story concludes here.</p>
  <button class="end-btn" onclick="restart()">Play Again</button>
</div>
<script>
const GAME=${dataJson};
let current=GAME.startSceneId;
function render(id){
  const scene=GAME.scenes[id];
  if(!scene)return;
  current=id;
  const el=document.getElementById('scene');
  el.classList.remove('visible');
  el.classList.add('hidden');
  setTimeout(()=>{
    if(scene.imageBase64){
      el.style.backgroundImage='url('+scene.imageBase64+')';
    } else {
      el.style.backgroundImage='none';
    }
    document.getElementById('scene-title').textContent=scene.title;
    document.getElementById('narrative').textContent=scene.narrativeText;
    const cc=document.getElementById('choices');
    cc.innerHTML='';
    if(!scene.choices||scene.choices.length===0){
      document.getElementById('ending').classList.add('show');
    } else {
      document.getElementById('ending').classList.remove('show');
      scene.choices.forEach(c=>{
        const btn=document.createElement('button');
        btn.className='choice-btn';
        btn.textContent=c.text;
        btn.onclick=()=>render(c.targetSceneId);
        cc.appendChild(btn);
      });
    }
    el.classList.remove('hidden');
    requestAnimationFrame(()=>el.classList.add('visible'));
  },320);
}
function restart(){
  document.getElementById('ending').classList.remove('show');
  render(GAME.startSceneId);
}
render(GAME.startSceneId);
</script>
</body>
</html>`
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
