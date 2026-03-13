# Preact + Server HTML PoC

This repo demonstrates a multi-page setup where:

- the server owns the full HTML documents
- each page has its own HTML template
- Preact mounts only into the page content area
- page data comes from `https://jsonplaceholder.typicode.com/`

## Pages

- `/` serves `templates/index.html` and mounts the home page
- `/users` serves `templates/users.html` and mounts the users list
- `/users/:id/edit` serves `templates/user_edit.html` and mounts the edit form

## Run

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000`.

## Structure

- `server/server.js`: Express server that serves template HTML and built assets
- `templates/*.html`: server-owned document skeletons with header/footer
- `src/pages/*.jsx`: page-specific Preact entry points
- `src/styles.css`: shared styling

## Notes

- This is not a SPA and does not use Preact SSR.
- The server injects the mount node into each HTML template.
- The edit page route injects `data-user-id` into the mount node so the Preact app knows which user to fetch.
