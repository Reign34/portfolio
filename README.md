# Portfolio

My personal site. React + Vite + Tailwind, no backend.

## Run it

```bash
npm install
npm run dev
```

## Content

Text, projects, skills and links all live in `src/content.js`. The page title and
meta description are in `index.html`. Images and the CV go in `public/`.

## Contact form

Posts to Web3Forms so there's no server to run. Put an access key in
`WEB3FORMS_KEY` in `src/content.js` and it emails me. Without a key it falls back
to a mailto link.

## Deploy

Push to GitHub and import the repo on Vercel. It picks up Vite on its own.
