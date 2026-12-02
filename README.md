# Agora desktop UI preview
Independent browser-only preview of the Agora renderer, based on the original front-end source. All preview chats, projects, usage and discussion items are fictional. No Electron runtime, daemon or actual Agent account is required.

## Run
npm install
npm run dev
npm run build

Vite production bundling and local initial discussion rendering were tested; the full TypeScript check has not yet completed. Some host RPCs are mock placeholders; do not assume every native workflow is functional. Use the original React components and CSS to adjust styles. The mock entry and host are in src/renderer/src/preview-entry.ts and preview-host.ts. Discussion fixture: preview-data.ts. See LICENSE and LICENSE-EXCEPTION for upstream terms.