# Hair Ways — Website

The website for **Hair Ways**, a men's grooming salon in Perambra, Calicut ([hairways.in](https://www.hairways.in)).

It is a simple one-page static site: no backend, no database, no login. Customers book by phone or WhatsApp.

Sections: Hero · About · Services · Popular styles gallery · Opening hours & map · FAQ · Footer.

## Editing the content

All shop details are in one file: [`frontend_web/src/siteData.js`](frontend_web/src/siteData.js)

- phone number and WhatsApp number, email, address, map location
- Instagram / Facebook links
- opening hours
- services, FAQs and gallery photos

Gallery photos are in `frontend_web/public/styles/`. The logo is `frontend_web/public/icon.png`.

## Run locally

```bash
cd frontend_web
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in frontend_web/dist
```

## Deployment

Hosted on **Vercel** with the project root set to `frontend_web` (build command `npm run build`, output `dist`). Every push to `main` deploys automatically.

Built with React, Vite and Tailwind CSS.

> The earlier full-stack version (Django backend, AI engine, Docker, AWS ECS) is kept in git history at commit `bc80037`.
