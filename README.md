# Labs Studio

**English** · [Bahasa Indonesia](README.id.md)

A local, lightweight **After Effects-style motion studio** that runs on your own machine and exports straight to MP4, with workflows for **ChatGPT, Codex, and Claude Code**.

Layers, keyframes, easing, text animation, 3D scenes, voice over, sound effects, and a timeline, all in the browser, with no cloud render queue. New layer types, templates, and animation presets are single files that register themselves, so "add a progress bar layer I can animate" is a normal request, not a refactor.

> The UI comes in **English and Indonesian**. It follows your browser language, and the **EN / ID** button in the top bar switches it. The chibi episode editor is Indonesian-only.

## Features

- **Motion editor:** a slim tool rail on the left (text, shape, image, video, camera, an **Audio** menu, AI voice, import, and an "All layers" flyout for every layer type and snippet), a timeline grouped into collapsible **Text / Visual / Audio** sections (reordering stays inside a group, so front-to-back order across groups is untouched) that you can resize by dragging its top edge, layer-based composition, keyframes on any numeric/color property, easing (including a flowing spline that passes through keyframes without stopping, and a custom bezier curve editor), automatic keyframing once a layer is animated (only the property you change gets a keyframe), a timeline that expands each layer into one row per animated property where keyframes can be dragged, multi-selected, deleted, and copied/pasted (K add, J/L previous/next, U expand), in/out animation presets (fade, pop, blur, flowing, per-word, typewriter, scatter, and pixel or ASCII dissolve for any layer), canvas snapping with guides, scale and crop handles, canvas zoom, undo/redo, and autosave.
- **Layer types:** text (with *accent*, `[pill]`, and `{logo}` markup, serif-italic accents), shapes, images, video, audio, synthesized SFX, liquid gradients, 3D app screens (Three.js), chibi 3D character, halftone dot fields, gradient orbs, procedural landscapes (or your own photo), glass radial diagrams, UI cards, counters, word rolls, cursors, pills, logos, a game-engine level editor UI, and a 3D world builder (WebGL terrain that rises from the editor grid, lakes, rivers, instanced forests, a city of windowed towers, and an orbit view of the planet). App-demo layers: phone/browser mockups (screenshot or screen recording, scrollable), mascot-style agent characters that blink and float, app icons (Instagram, Canva, task icons), and chat bubbles with a typing indicator, plus a masked word-rise text preset for product-promo titles, and an Apple-style liquid-glass background (WebGL shader: your own photo or a flowing pastel gradient, under clear glass lenses and slabs that bend the image near their edges, with chromatic fringes, specular rims, and an optional large frosted panel behind the content). A 2D **camera** layer (zoom, pan, roll, subtle shake; keyframe it with the flowing easing) moves every layer below it, with full-frame backgrounds following only partly for a sense of depth; the After Effects export bakes the camera in. The background layer also offers matte texture, film grain and vignette. Chat bubbles and icon tiles can also be liquid glass: they refract whatever is behind them (background, photo, a phone screen), like a backdrop filter. Showreel layers: a search/comment bar that types letter by letter (side and send buttons slide out), glass folders that fan out image cards when opened, a rotating frame tunnel with sunlight and lens flares, a module grid, dark glowing UI cards (a "+ New" button, option menu, input field, upload tile, progress list that turns green, success check; tiltable for a 3D feel), and a cloudy sky that can grow out of a liquid blob.
- **Templates:** blank, kinetic text, 3D character, liquid-gradient app intro, editorial promo (about 60 s, with voice-over timing), a one-shot "Building Indonesia" world build (a command typed in the level editor → the Lake Toba highlands rise → the camera flies down a street between the towers of a lakeside city → orbit over the archipelago), and a script-to-video chibi episode editor.
- **Audio:** the toolbar's **Audio** button opens a menu with **Music / SFX / Import** tabs: a built-in sound-effect library (whooshes, clicks & UI, notifications, impacts, sparkles, typing) you can listen to right in the studio before adding it at the playhead, plus searchable music. The library is just the folders `media/library/sfx/<category>/` and `media/library/music/` (a leading number on a folder name only sets the order). Also: import audio/video (video tracks stay visual, the sound goes to its own layer), speed and trim, synthesized SFX with no audio files, and optional **ElevenLabs** voice over that runs through the local server so your key never reaches the browser.
- **Export:** MP4 (WebCodecs H.264 + ffmpeg mux, frame-accurate), audio (MP3 + WAV), and PNG frames.
- **After Effects export:** writes `output/<id>-after-effects/` with a `.jsx` script and a `media/` folder. In AE run *File → Scripts → Run Script File…* to rebuild the composition. Text, shapes, images, video, audio and backgrounds become editable AE layers with their keyframes and easing (custom curves included); studio-only layers are pre-rendered per layer as transparent ProRes 4444. So Claude drafts the video here, you edit and render fast locally, and you can still finish it in After Effects.
- **Local and private:** projects are plain JSON files in this folder.

## Requirements

- **Node.js 18+**
- **ffmpeg** on your PATH for MP4 export and video import: `winget install ffmpeg` (Windows), `brew install ffmpeg` (macOS), `sudo apt install ffmpeg` (Linux). The editor still runs without it.
- Optional: an **ElevenLabs** API key for voice over. It is stored only in `settings.local.json`, which is git-ignored.
- A Chromium-based browser (Chrome or Edge) is recommended for WebCodecs export.

## Quick start

```bash
npm install
npm run dev
```

Then open http://localhost:5173. Shortcuts: double-click `Labs Studio.bat` (Windows) or run `sh labs-studio.sh` (macOS/Linux).

## Use ChatGPT or Codex

**ChatGPT (web or mobile):** in the studio home page, go to **Extend → ChatGPT → Copy ChatGPT prompt**. Paste it into ChatGPT, replace the brief placeholder, and copy the JSON reply back into **JSON from ChatGPT → Import motion draft**. Each import creates a new local project. The importer accepts bounded text/shape layers and transform keyframes, not scripts, remote URLs, uploads or video. Review and refine the result in the editor, then export. If clipboard access is blocked, copy the prompt from [the source](src/home/chatgpt-motion.js). No OpenAI API key, plugin, or tunnel is needed for this draft workflow.

**Codex (direct local control):** open this repository as a trusted local Codex project and start Labs Studio with `npm run dev`. Keep a browser tab on the same machine open at http://localhost:5173. The bundled [project MCP config](.codex/config.toml) registers the existing local tools. In Codex, ask “Use Labs Studio to make a 10-second vertical title, preview three frames, then export MP4.” See [OpenAI's Codex MCP guide](https://developers.openai.com/codex/mcp). If your client only loads user-level config, run `codex mcp add labs-studio -- node "/absolute/path/to/labs-studio/plugins/labs-studio/mcp/labs-studio-mcp.mjs"` and reopen Codex. Don't register it twice.

Regular ChatGPT doesn't connect directly to this local stdio server. It uses the copy-and-import path above. Do not expose the local studio server to the internet.

## Extending it with Codex or Claude Code

Open Codex or Claude Code in this folder and ask in plain language, for example:

- "Make a *Progress bar* layer whose percentage I can keyframe."
- "Add a template for a 15-second vertical product teaser."
- "Add an entry animation that slides in with a slight bounce."

[`AGENTS.md`](AGENTS.md) and [`CLAUDE.md`](CLAUDE.md) document where things go:

| Extension | Where | Registers automatically |
|---|---|---|
| Layer type | `src/motion/layers/<name>.js` | yes |
| Project template | `src/templates/<name>.js` | yes |
| In/out animation preset | `src/motion/presets.js` | yes |
| Multi-layer snippet | `src/motion/snippets.js` | yes |
| Synthesized sound | `SFX` in `src/audio.js` + label in `src/catalog.js` | yes |

Rendering is a pure function of `(document, time)`, so seeking and frame-by-frame export always match the preview.

## Let Claude drive the studio (MCP)

Labs Studio ships an [MCP](https://modelcontextprotocol.io) server (`plugins/labs-studio/mcp/labs-studio-mcp.mjs`, no extra dependencies) so Claude can edit your videos directly, and **look at the result** before telling you it's done.

| Tool | What it does |
|---|---|
| `studio_status`, `start_studio` | Check or start the local server and open the studio |
| `list_projects`, `list_templates`, `create_project`, `get_project` | Browse and create projects |
| `list_layer_types` | Layer types with their properties, animation presets, easings |
| `add_layer`, `update_layer`, `set_keyframes`, `move_layer`, `remove_layer`, `update_composition` | Edit the composition |
| `render_frames` | Render one frame or a labelled contact sheet and return it as an image |
| `export_video`, `export_audio` | Export MP4 / MP3 + WAV to `output/` |
| `export_after_effects` | After Effects folder (`.jsx` script + media) in `output/` |
| `list_voices`, `generate_voice` | ElevenLabs voice over (uses your paid quota, so Claude asks first) |

**Claude Code plugin (recommended):** installs the MCP server plus skills: a Labs Studio guide Claude loads on its own, and the commands `/labs-studio:make-video`, `/labs-studio:render-check`, `/labs-studio:new-layer` and `/labs-studio:new-template`. In Claude Code (2.1.275 or later):

```
/plugin install labs-studio --marketplace thoriqalqi/labs-studio
```

On older versions, run `/plugin marketplace add thoriqalqi/labs-studio`, then `/plugin install labs-studio@labs-studio`. The plugin drives the studio app, so you still need this repository cloned (`npm install`). Set the plugin's **Studio folder** option to the clone (`/plugin configure labs-studio@labs-studio`) so Claude can start the studio for you, or just open Claude Code inside the clone.

**Claude Code without the plugin:** open Claude Code in this folder. The bundled [`.mcp.json`](.mcp.json) registers the server, and Claude Code asks you to approve it once. From another folder:

```bash
claude mcp add labs-studio -- node /path/to/labs-studio/plugins/labs-studio/mcp/labs-studio-mcp.mjs
```

**Claude Desktop and other MCP clients:** add this to the client's MCP config:

```json
{ "mcpServers": { "labs-studio": { "command": "node", "args": ["/path/to/labs-studio/plugins/labs-studio/mcp/labs-studio-mcp.mjs"] } } }
```

Rendering, exporting and templates run in the browser, so keep a Labs Studio tab open (`start_studio` can open one). If the project is open in the editor, Claude's changes show up live and can be undone with Ctrl+Z. Set `LABS_STUDIO_URL` if the studio runs somewhere other than `http://localhost:5173`. The server speaks both the current MCP revision (2026-07-28) and the older `initialize`-based ones.

## Project layout

| Path | What |
|---|---|
| `index.html`, `src/home/` | Home: projects, templates, vibe-coding guide |
| `motion.html`, `src/motion/` | Motion editor (engine, layers, UI) |
| `chibi.html`, `src/main.js`, `src/ui/` | Chibi episode editor (script → scenes with a 3D character) |
| `src/templates/` | Project templates |
| `vite.config.js` | Local server: save/load, uploads, ElevenLabs proxy, ffmpeg export, browser bridge |
| `plugins/labs-studio/`, `.claude-plugin/` | Claude Code plugin (MCP server + skills) and its marketplace |
| `src/core/bridge.js` | In-browser bridge the MCP server uses for rendering/export |
| `motion/`, `episodes/`, `media/`, `posters/`, `output/` | Your data (created on first use, git-ignored) |

## Keep the repository lean

Only commit source, templates, and documentation. Keep photos and footage in ignored `media/` (or `assets-local/`), exports in ignored `output/`, and credentials in local settings. Common media/archive extensions and output folders are ignored as a guardrail. These rules do not delete local files. Run `npm test` and `npm run build` before proposing a change.

## Contributing

Ideas and pull requests are welcome: new layer types, templates, presets, translations. The fastest route is the Claude Code plugin's `/labs-studio:new-layer` and `/labs-studio:new-template` commands. UI text lives in Indonesian in the code, with English in [`src/core/i18n-en.js`](src/core/i18n-en.js).

## License

[MIT](LICENSE)

The Indonesia coastline in `src/motion/data/indonesia.js` is derived from [Natural Earth](https://www.naturalearthdata.com/) (public domain).
