# Client Deployment Guide

This guide explains the easiest ways to deploy the PEYN site after receiving the source files.

## Before You Start

Requirements:
- Node.js 20 or newer
- npm
- The unzipped PEYN project folder

From the project folder, install dependencies first:

```bash
npm install
```

This project is a static Vite website.
It does not require a backend or any environment variables.

## Best Option

For this project, the least complicated approach is:
1. Unzip the project folder.
2. Deploy from your own account.
3. Add Git later only if you want automatic deployments.

Because this site is static, you do not need GitHub to go live.

## Option 1: Vercel

Use this if you want to host on Vercel and manage the project in your own Vercel account.

Recommended for:
- Clients who prefer Vercel
- Teams that may later connect a Git repository
- Users who want a clean dashboard and custom domain controls

### Commands

```bash
npm install
npx vercel login
npx vercel
npx vercel --prod
```

### Recommended Answers During `npx vercel`

If prompted, use these answers:
1. `Set up and deploy` -> `Yes`
2. `Which scope should contain your project?` -> choose your own account or your own team
3. `Link to existing project?` -> `No`
4. `Project name` -> use `peyn-token` or any preferred name
5. `In which directory is your code located?` -> `.`
6. `Want to modify these settings?` -> `No`

If Vercel asks for build settings manually, use:
- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`

### After Deployment

1. Open the Vercel dashboard.
2. Add your custom domain if needed.
3. In Project Settings, confirm:
   - Build Command: `npm run build`
   - Output Directory: `dist`

### Important Note

If you are using Vercel for a commercial/client project, use the appropriate paid plan for your account if required by Vercel's current terms.

## Option 2: Netlify

Use this if you want a simpler static-hosting workflow and do not need Vercel specifically.

Recommended for:
- Static client websites
- Easy custom-domain setup
- Quick drag-and-drop or CLI deployment

### Commands

```bash
npm install
npm run build
npx netlify login
npx netlify deploy
npx netlify deploy --prod
```

### Recommended Answers During `npx netlify deploy`

If prompted, use:
- Create and configure a new project, or choose an existing project in your account
- Publish directory: `dist`
- Build command: `npm run build`

## Option 3: Cloudflare Pages

Use this if you want a lightweight static host with strong performance and simple asset delivery.

Recommended for:
- Static marketing sites
- Low-cost hosting
- Teams already using Cloudflare DNS

### CLI Option

```bash
npm install
npm run build
npx wrangler login
npx wrangler pages deploy dist
```

### Dashboard Option

1. Create a new Cloudflare Pages project.
2. Upload or connect the source files.
3. Use these build settings:
   - Build command: `npm run build`
   - Output directory: `dist`

## Optional Git Setup Later

If you want source control and automatic deployments later:

```bash
git init
git add .
git commit -m "Initial commit"
```

After that, you can:
1. Create a repository in GitHub, GitLab, or Bitbucket
2. Push the code to that repository
3. Connect the repository to Vercel, Netlify, or Cloudflare

## Which Option Should You Choose?

Choose Vercel if:
- You specifically want Vercel
- You may later connect Git and continue there

Choose Netlify if:
- You want the simplest static deployment flow
- You do not need Vercel specifically

Choose Cloudflare Pages if:
- You want a fast static host and may already use Cloudflare

## Current Project Notes

- No backend is required
- No database is required
- No environment variables are required
- The DZND footer logo is loaded from an external hosted asset URL
- The source package does not include the DZND watermark file
