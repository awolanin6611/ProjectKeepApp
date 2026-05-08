# ProjectKeep App

ProjectKeep is a Next.js app for organizing home projects in one clean place. It includes a built-in idea assistant that suggests YouTube videos, tutorials, and Pinterest inspiration links from a project query.

## Features

- Dashboard of house projects with priority and task progress
- Add and edit project details (room, deadline, notes, tasks)
- Project detail panel with checklist tracking
- Idea assistant chatbot panel that returns:
  - YouTube search links
  - Pinterest idea links
  - Tutorial and tip search links
- Seed data included so the app is immediately usable

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS (v4 via PostCSS)
- ESLint
- Electron (desktop app shell)

## Scripts

- `npm run dev` starts the local development server
- `npm run dev:desktop` starts Next.js and opens the Electron desktop app
- `npm run build` compiles for production
- `npm run start` runs the production build
- `npm run desktop` runs production server + Electron desktop shell
- `npm run dist:win` builds a Windows `.exe` installer into `release/`
- `npm run lint` runs ESLint checks

## Run Locally

1. Install dependencies:
   `npm install`
2. Start the development server:
   `npm run dev`
3. Open `http://localhost:3000`

## Run As Desktop App

1. Install dependencies:
   `npm install`
2. Start desktop development mode:
   `npm run dev:desktop`
3. For production-mode desktop shell:
   `npm run build`
   `npm run desktop`

## Build Windows Installer (.exe)

1. Run:
   `npm run dist:win`
2. Find installer in:
   `release/ProjectKeep-Setup-<version>.exe`

## CI Workflow

- GitHub Actions workflow file: `.github/workflows/desktop-build.yml`
- Triggered on pushes to `main` and manual runs.
- It runs lint, builds the Windows installer, and uploads the `.exe` as a workflow artifact.

## Local Save Persistence

- Project data is stored locally in browser storage and persists between app restarts.
- The packaged desktop app uses a stable localhost origin so saved data remains available after app updates.

## Notes

- The chatbot endpoint is a local mock route at `/api/chat-suggestions`.
- You can replace the mock suggestion logic with real API integrations later.
