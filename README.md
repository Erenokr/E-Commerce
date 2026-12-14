# Storefront UI

A React 19 storefront prototype built with Vite 8. The project explores how to structure a shopping experience as reusable components and page layouts.

## Run locally

Use a Node.js release supported by Vite 8 and npm. Start in the repository root.

```sh
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. The default view is the contact page.

## Explore the pages

[App.jsx](frontend/src/App.jsx) renders one page at a time. To preview another layout, comment out `<ContactPage />` and uncomment one of the other imported pages in the same fragment.

- **Shopping** — Home, catalog, product details and cart
- **Account and support** — Authentication and contact forms
- **Editorial** — Blog index and article details

The [page layouts](frontend/src/Pages) use [shared components](frontend/src/components). The focus is the interface. Page routing and a live checkout flow are outside the scope of this prototype.

## Development commands

Run these from `frontend/`.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the source with ESLint |
| `npm run build` | Build the frontend for production |
| `npm run preview` | Serve the built files locally |
