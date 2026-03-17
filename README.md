# Preact + Server HTML PoC

This repo is structured for the deployment model you described:

- a backend returns the HTML shell
- Preact mounts into a server-rendered node
- page data is fetched from an API/controller endpoint
- Vite is only for frontend development and production asset builds

## Development with HMR

Run:

```bash
npm install
npm run dev
```

Open:

- `http://127.0.0.1:5173/`
- `http://127.0.0.1:5173/users.html`
- `http://127.0.0.1:5173/user_edit.html?userId=3`

The root HTML files in this repo are Vite-served development shells. They simulate backend-rendered pages while preserving HMR for the Preact parts.

## Production shape

Run:

```bash
npm run build
```

This builds stable frontend assets in `dist/assets/`:

- `home.js`
- `users.js`
- `userEdit.js`
- `styles.css`

In production, your backend should render the full page and include the correct asset files for that page. Pass runtime values through `data-*` attributes on the mount element.

Example:

```html
<div
  id="app"
  data-api-base="/api"
  data-user-id="{{ user.id }}"
></div>
<link rel="stylesheet" href="/assets/styles.css" />
<script type="module" src="/assets/userEdit.js"></script>
```

## Files

- `index.html`, `users.html`, `user_edit.html`: dev-only HTML shells for Vite + HMR
- `templates/*.html`: example backend templates showing dev/prod asset wiring
- `src/pages/*.jsx`: page-specific Preact entry points
- `src/shared/page-context.js`: reads `data-*` from the server-rendered mount node
- `src/styles.css`: shared styling

## Notes

- This is not a SPA.
- This does not require Node in production.
- HMR updates the Preact/client side only. Backend template edits depend on your backend reload flow.
