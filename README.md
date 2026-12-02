# Agora Desktop UI Preview
Compact browser-only design sandbox for Google AI Studio Build. Import the main branch. All test data is fictional; no real Agent, Electron, backend, login or external service is used.

## Run
- npm install
- npm run dev
- npm run build

## Design mapping
| Preview file | Original source |
| --- | --- |
| src/tokens.css | work/agora/src/renderer/src/styles/tokens.css (original, unchanged) |
| src/plugin-views.css | work/agora/src/renderer/src/features/plugin-views/plugin-views.css (original, unchanged) |
| src/Discussion.tsx | features/plugin-views/list-body.tsx and detail-body.tsx (adapted markup) |
| src/App.tsx | app/app.tsx, features/sidebar, features/shell |
| src/Session.tsx | features/session and styles/session.css |
| src/Board.tsx | features/board |
| src/Pages.tsx | features/artifacts, settings, marketplace, usage, routines |
| src/styles.css | compact layout adaptation based on original renderer tokens |
| src/preview-data.ts | synthetic fixture shared with mobile preview |

The compact components are visual adaptations, not the complete original renderer. Real RPC, agent operations, SSH, native integrations, advanced file viewers and workflow execution are intentionally omitted. The initial full export remains available in Git history. Changes in AI Studio can be mapped back to the original components using the table above. Original license files retained.
