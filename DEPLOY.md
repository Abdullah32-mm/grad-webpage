# Deployment instructions — grad-celebration

This file explains the recommended deployment option (Vercel) and alternative approaches.

## Recommended: Vercel (best fit)

Vercel provides preview deployments, automatic builds, and requires almost no configuration for Vite projects.

Quick steps (preferred):

1. Push your repository to GitHub (or GitLab/Bitbucket).
2. Go to https://vercel.com and sign in with your Git provider.
3. Click "New Project" → Import from GitHub and pick this repository.
4. Accept the detected settings. Vercel will typically use:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Deploy. Vercel will create previews for branches/PRs and a production deployment for your main branch.

Using the Vercel CLI (alternative):

```bash
npm i -g vercel
vercel login
# from project root
vercel --prod
```

The CLI walks you through linking or creating a project and will deploy the `dist/` output.

## Alternative: GitHub Pages (static)

If you prefer static hosting on GitHub Pages:

1. Add `gh-pages` as a dev dependency and scripts to `package.json`:

```json
"homepage": "https://<your-username>.github.io/<repo-name>",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

2. Run:

```bash
npm install --save-dev gh-pages
npm run deploy
```

This will publish `dist/` to GitHub Pages. Note: GitHub Pages does not provide preview deployments.

## Quick local commands recap

```bash
npm install
npm run dev       # dev server
npm run build     # production build
npm run preview   # serve production build locally
```

## If you want me to proceed
- I can push a branch that adds `gh-pages` config + scripts and a GitHub Actions workflow to auto-deploy to Pages.
- Or I can prepare a `vercel.json` and/or push a change and walk you through linking the repo to Vercel.

Tell me which one you'd like me to implement and I will add the necessary files and scripts.