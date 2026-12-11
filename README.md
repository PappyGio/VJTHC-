# VJTHC Memory Lane

Responsive React + TypeScript + Tailwind CSS prototype with separate files for each page.

## Run locally
1. Install Node.js 18 or newer.
2. Open this folder in VS Code.
3. Run `npm install`
4. Run `npm run dev`
5. Open the localhost URL printed by Vite.

## Build
Run `npm run build`. Vite outputs the production website to `dist/`.

## Deploy to Vercel
1. Push this project folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel should detect Vite. Confirm:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click Deploy.

`vercel.json` is included with the Vite build configuration.

## Folder structure
- `src/pages/` — Home, Timeline, Gallery, Challenges, Games pages.
- `src/components/` — shared FeatureCard and PageIntro components.
- `src/games/` — reusable quiz runner and question data.
- `src/data/` — timeline, gallery and shared TypeScript types.
- `src/App.tsx` — navigation, shared page state and layout.
- `src/index.css` — Tailwind directives and custom styling.

## Content notes
Timeline and gallery entries are sample content. Replace them with verified VJTHC records and approved event photos before public launch. The games currently run entirely in the browser; student accounts and permanent leaderboard storage would require a backend.
