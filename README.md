# Mohd Kaif — Portfolio

Personal developer portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS v4**.

## Features

- Responsive editorial layout with warm paper palette and `Instrument Serif` + `Geist` typography
- Hero section, impact metrics, selected work grid, experience timeline, skills, certifications, and contact card
- Case study detail pages (`/work/:slug`)
- Embedded PDF resume preview & direct download (`/resume`)

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle locally:

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically picks up the settings from `vercel.json`:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. SPA routing for `/resume` and `/work/:slug` as well as inline PDF headers are preconfigured in `vercel.json`.

*(Or deploy directly from the terminal using `npx vercel --prod`.)*
