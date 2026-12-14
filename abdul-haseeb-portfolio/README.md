# Abdul Haseeb — Backend Developer Portfolio

A responsive React and Vite portfolio for Abdul Haseeb. The site uses React, modern CSS, and Lucide icons, with no backend or frontend secrets.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with:

```bash
npm run build
npm run preview
```

## CV PDF

No CV PDF was included in the project. Add the final PDF as `public/assets/Abdul-Haseeb-CV.pdf`. The Download CV buttons check for that exact file and only become active when it is available. See `public/assets/Abdul-Haseeb-CV-PLACEHOLDER.txt`.

## Contact form and social profiles

The contact form opens a prefilled email draft using the visitor's default email application. It does not submit messages to a server. To receive submissions directly on the site, connect a backend or email service and update the form handler.

GitHub and LinkedIn profile URLs were not supplied, so the portfolio does not link to guessed profiles. Add verified profile URLs in `src/components/PortfolioSections.jsx` when available. Project demo and repository links can be added to `src/data/portfolio.js` only after verified URLs are provided.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and choose **Add New → Project**.
3. Import the GitHub repository and select `abdul-haseeb-portfolio` as the Root Directory if the repository contains the parent workspace.
4. Confirm the Vite settings: build command `npm run build`, output directory `dist`, and install command `npm install`.
5. Select **Deploy**. No environment variables are required for this static portfolio.
6. Future pushes to the connected GitHub branch trigger Vercel deployments automatically.

The site uses hash-based section navigation and does not require custom SPA routing configuration.

The production site is indexed from `https://abdul-haseeb-portfolio-rouge.vercel.app/` using `index.html` metadata, `public/robots.txt`, `public/sitemap.xml`, and JSON-LD structured data.
