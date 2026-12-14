# Employee Frontend & Chrome Extension

React 19 + Vite 6 + Tailwind CSS 4 frontend packaged as a Manifest V3 Chrome Extension.

For full project documentation, see the [root README](../README.md).

## Scripts

```powershell
npm install
npm run dev      # Local dev server at http://localhost:5173 (proxies /api to http://localhost:8080)
npm run build    # Production build into dist/ for Chrome Extension packaging
npm run lint     # Run ESLint
```

## Chrome Extension Packaging

`npm run build` outputs the unpacked extension into `employee-frontend/dist/`, including:
- `manifest.json` (Manifest V3)
- `background.js` (opens or focuses the dashboard tab on icon click)
- `icons/` (`icon16.png`, `icon32.png`, `icon48.png`, `icon128.png`)
- `index.html` and `assets/` (relative paths via `base: './'` and `HashRouter`)

Load `employee-frontend/dist` via `chrome://extensions` → **Developer mode** → **Load unpacked**.
