# PEYN Landing Site

This document is for the client or project owner receiving the PEYN site.

This is a production-ready Vite site with:
- Hero and token sections
- On-chain contract + pair data with copy buttons
- PancakeSwap routes
- Vision whitepaper preview + full PDF download
- DZND footer watermark text with optional external logo support

For deployment instructions written directly for the client, see:
- `CLIENT-DEPLOY.md`

## Project Structure

- `index.html` - page content and section data
- `src/styles.css` - all styling and responsive layout rules
- `src/main.js` - copy button behavior, particle animation, and footer year
- `public/assets/logos/` - PEYN logo assets
- `public/documents/peyn-vision-whitepaper.pdf` - downloadable whitepaper

## Working Locally

Requirements:
- Node.js 20+
- npm

To run the project locally:

```bash
npm install
npm run dev
```

Open:
- `http://127.0.0.1:5173`

To build the production version:

```bash
npm run build
```

Production files are generated in:
- `dist/`

## Content Updates

Update these areas when needed:
- Contract, pair, and swap links: `index.html` in `#how-to-buy` and `#swap`
- Tokenomics values: `index.html` in `#tokenomics`
- Whitepaper preview text: `index.html` in `#whitepaper .whitepaper-preview`
- Full downloadable whitepaper file: replace `public/documents/peyn-vision-whitepaper.pdf`
- DZND watermark logo URL: `index.html` on `.dznd-watermark` using `data-dznd-logo-url`

## Vercel Setup After Transfer

This project can be owned and managed on Vercel without any GitHub repository.

After the Vercel project is transferred:
1. Accept the Vercel project transfer or team invitation.
2. Open the project in the Vercel dashboard and confirm it now lives under your account or team.
3. In Project Settings, confirm:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Add your domain in Vercel Domains and point DNS to Vercel.
5. Trigger a production redeploy from the dashboard after domain setup.

No environment variables are required for the current version of the site.

## Source Files and Ownership

If you only need to manage the live hosted site on Vercel, the Vercel project transfer is enough.

If you want to edit the code, redeploy from your own computer, or move the project to another platform later, you should also receive the project source files. The cleanest options are:
1. Receive the project folder as a `.zip` file.
2. Receive the code in your own GitHub, GitLab, or Bitbucket repository.

Without the source files, you will still own the deployed Vercel project, but you will not have a normal development copy of the codebase.

## DZND Brand Asset Note

This handoff package does not include the DZND watermark logo file.

The footer supports an optional externally hosted logo so DZND can retain control of its brand asset. To enable the logo:
1. Host the DZND watermark logo at a public HTTPS URL controlled by DZND.
2. Open `index.html`.
3. Update the `.dznd-watermark` element and set:

```html
data-dznd-logo-url="https://your-public-asset-url.example/dznd-watermark.svg"
```

If `data-dznd-logo-url` is left empty, the site will display the text watermark only: `Crafted by DZND`.

Current hosted DZND watermark URL:
- `https://dznd-brand-assets-20260316.netlify.app/logos/dznd-watermark.svg`

## Deploying Again On Vercel Without GitHub

If you want to deploy from a local folder instead of GitHub:

```bash
npm install
npx vercel login
npx vercel link
npx vercel --prod
```

During `vercel link`, choose the transferred PEYN project in your Vercel account or team.

## Optional Git Workflow Later

If you later want automatic deployments:
1. Create a repository in your GitHub, GitLab, or Bitbucket account.
2. Push this project there.
3. Connect that repository in the Vercel project settings.
4. Keep these Vercel settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`

## Other Hosting Options

### Netlify
1. Import the repository or upload the project.
2. Build command: `npm run build`
3. Publish directory: `dist`

### Cloudflare Pages
1. Create a Pages project.
2. Build command: `npm run build`
3. Build output directory: `dist`

### Any Static Host
1. Run `npm run build`.
2. Upload the contents of `dist/` to the host root.

## Backend Requirement

No backend is required for the current implementation.
The site is fully static and can be hosted on any static platform.

## Go-Live Checklist

1. Verify contract and pair addresses.
2. Verify both PancakeSwap URLs.
3. Confirm whitepaper PDF content and branding.
4. Test desktop and mobile layout after deployment.
5. Check all CTA buttons and copy buttons.
