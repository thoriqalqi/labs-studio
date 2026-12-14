# Labs Studio

- Run `npm ci`, then `npm run dev`; open http://localhost:5173 in a local browser. The project MCP is available in trusted local Codex sessions. Rendering and export need a connected studio browser tab.
- For motion requests, compose with existing layers by default. Use `list_layer_types`, create/open the composition, edit the layers and keyframes, and inspect `render_frames` before exporting. Keep edits to the requested project. Never report successful rendering without checking the output.
- Source is plain JavaScript (Vite + Three.js). Follow the architecture and extension conventions in [CLAUDE.md](CLAUDE.md), which are shared across assistant clients. Update both README languages and the EN translation for new Indonesian UI text.
- Run `npm test` and `npm run build`. Do not add project JSON, private uploads, posters, renders, or API keys to Git. Use repo-generated test data only.
- Do not publish the studio, expose its local server, or use paid voice generation without user approval.
