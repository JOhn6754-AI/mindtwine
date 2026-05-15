# MindTwine

A beautiful, modern interactive story builder with a visual mind-map editor. Create branching "if-then" stories where each scene is an image — and every choice leads somewhere new.

---

## Features

- **Visual Mind-Map Editor** — Drag, zoom, and connect scenes on a live node-graph canvas (powered by React Flow)
- **Scene Editor** — Upload images, write narrative text, and define player choices per scene
- **Play Mode** — Full-screen immersive game view with fade transitions, live-synced to your edits
- **Export** — Publish as a standalone HTML file (no internet needed) or save/load `.mindtwine` project files
- **Auto-save** — Changes saved automatically to localStorage
- **Undo** — Ctrl+Z / Cmd+Z support
- **iPad Safari optimized** — Large touch targets, responsive layout
- **Dark theme** — Minimalist Apple-like dark UI

---

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open http://localhost:5173
```

Other commands:
```bash
npm run build       # Production build → dist/
npm run preview     # Preview the production build locally
npm run typecheck   # TypeScript type check without building
```

---

## How to Use

### Editor Tab
1. On first launch, choose **Create Story**, **Load Sample** (5-scene adventure), or **Open File**
2. Click **+ (Add Scene)** in the toolbar or right-click the canvas to add scenes
3. **Click a scene node** to open the Scene Editor panel on the right
4. Upload an image by dragging onto the drop zone or clicking it
5. Write your narrative text and add choices
6. **Connect scenes**: drag from the right handle of one node to the left handle of another
7. Use **Auto Layout** to organize the graph automatically
8. Right-click a scene to **Set as Start** or **Delete**

### Play Tab
- Click **Play** in the top bar to enter full-screen game mode
- All changes in the Editor are instantly reflected — no reload needed
- Use **Restart** to go back to the start scene
- Use **Editor** button to return to editing

### Export Tab
- **Publish Game as HTML** — generates a single self-contained HTML file with all images embedded. Open it in any browser, share it, or host it anywhere
- **Save .mindtwine** — saves your full project as a JSON file (for backup or sharing the editable project)
- **Load .mindtwine** — opens a previously saved project

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `Delete` / `Backspace` | Delete selected scene (when not typing) |
| `Escape` | Deselect scene / close sidebar |
| `Ctrl+Z` / `Cmd+Z` | Undo |
| `Ctrl+S` / `Cmd+S` | Save (auto-save handles this automatically) |

---

## Cloudflare Pages Deployment

This app is a fully static site — no server required.

### Step-by-step

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/mindtwine.git
   git push -u origin main
   ```

2. **Create a Cloudflare Pages project**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → **Pages** → **Create application**
   - Click **Connect to Git** → Select your GitHub repo

3. **Configure build settings**
   | Setting | Value |
   |---------|-------|
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | *(leave blank)* |
   | Node.js version | `18` or `20` |

4. **Deploy** — Click **Save and Deploy**

Cloudflare Pages automatically provides:
- ✅ Free HTTPS (SSL/TLS)
- ✅ Global CDN (200+ edge locations)
- ✅ DDoS protection
- ✅ Automatic deployments on every `git push`
- ✅ Preview deployments for every branch

The `public/_redirects` file handles SPA routing so direct URL access works correctly.

---

## Architecture

```
src/
├── components/
│   ├── editor/     React Flow canvas, scene sidebar, image upload
│   ├── play/       Full-screen game view with fade transitions  
│   ├── export/     HTML export, project file I/O
│   ├── layout/     TopBar, WelcomeScreen, AppShell
│   └── ui/         shadcn/ui primitives (Button, Input, Dialog, etc.)
├── stores/
│   ├── useProjectStore.ts   All story data + React Flow sync (Zustand + persist)
│   ├── useEditorStore.ts    UI state (tab, selection, sidebar)
│   └── useSettingsStore.ts  User preferences
├── hooks/
│   ├── usePlaySession.ts    Play mode state (current scene, history)
│   ├── useImageUpload.ts    File → resized base64 conversion
│   ├── useExport.ts         HTML + JSON export/import
│   └── useKeyboardShortcuts.ts
├── lib/
│   ├── exportEngine.ts      Standalone HTML generator (vanilla JS game engine)
│   ├── layoutEngine.ts      Dagre auto-layout
│   └── sampleProject.ts     Built-in demo story
└── types/                   TypeScript interfaces
```

**Key design decisions:**
- `edge.id === choice.id` — this invariant keeps React Flow edges and story choices in sync bidirectionally
- All three tabs (Editor/Play/Export) stay mounted simultaneously — switching tabs uses CSS `hidden` not unmounting, preserving React Flow viewport state
- Images are resized to 1280px max and compressed to JPEG 0.85 quality on upload to keep localStorage usage manageable
