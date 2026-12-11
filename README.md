# Hair Ways — Website

The website for **Hair Ways Gents Beauty Parlour**, a men's grooming salon in Nadapuram, Kozhikode, since 2019 ([hairways.in](https://www.hairways.in)).

A static multi-page website: no backend, no database, no login. Customers book by phone or WhatsApp
(the booking form on the Contact page opens WhatsApp with their details filled in).

| Page | URL | What's on it |
|---|---|---|
| Home | `/` | Hero, services ticker, welcome, featured services, styles preview, why us |
| About | `/about` | Story, values, what to expect on a visit |
| Services | `/services` | Full service list by category, pricing note |
| Gallery | `/gallery` | 19 hairstyles with filters and a full-screen viewer |
| Contact | `/contact` | Contact options, opening hours, booking form, map, FAQ |

## Editing the content

All shop details are in one file: [`frontend_web/src/siteData.js`](frontend_web/src/siteData.js)

- phone / WhatsApp number, address, map location
- Instagram link
- opening hours and booking time slots
- services, FAQs, gallery photos and page images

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

Built with React, React Router, Vite and Tailwind CSS. Page code is in `frontend_web/src/pages/`, shared parts in `frontend_web/src/components/`.

> The earlier full-stack version (Django backend, AI engine, Docker, AWS ECS) is kept in git history at commit `bc80037`.
