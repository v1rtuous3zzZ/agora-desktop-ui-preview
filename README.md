# Agora Desktop UI Preview — original renderer

This repository preserves the real Agora renderer, including its original React components, icons, menus, CSS, translations, state stores, and discussion-board renderer. It uses a local simulated Windows desktop host (window.kettu) and fictional chat/project data. It does not include the Electron main process, Agent host, daemon, native integrations or account data.

## Run

npm install
npm run dev
npm run build (Vite production bundle)
npm run typecheck (full TypeScript check, separately)

## Design changes

Edit the original source in src/renderer/src. The preview-only files are preview-entry.ts, preview-host.ts, preview-data.ts and preview-virtual.d.ts, plus standalone Vite/TypeScript configuration. UI edits can be compared against work/agora/src/renderer/src. Native actions are mocked; not every workflow is functional in a browser. AI Studio import compatibility and pixel-perfect parity with a running desktop window are not established.

The previous compact visual recreation is retained in Git history (4493761), not used by this version. Upstream license files are retained.