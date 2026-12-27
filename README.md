# skafshop

This is a [Next.js](https://nextjs.org) project bootstrapped with [v0](https://v0.app).

## Built with v0

This repository is linked to a [v0](https://v0.app) project. You can continue developing by visiting the link below -- start new chats to make changes, and v0 will push commits directly to this repo. Every merge to `main` will automatically deploy.

[Continue working on v0 →](https://v0.app/chat/projects/prj_VbYghISjAAOytc0hxJPXegvNo2Eg)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Airtable lead capture setup

This app submits catalog leads to Airtable through `POST /api/submissions`.

> Important: API routes require a server runtime. If you deploy this project as static export (`output: 'export'`) to cPanel, `/api/submissions` will not run there.

1. Create an Airtable base and a table (default name: `Leads`).
2. Add these environment variables in `.env`:
    - `AIRTABLE_API_KEY` (Personal Access Token)
    - `AIRTABLE_BASE_ID`
    - `AIRTABLE_TABLE_NAME` (for example: `Leads`)
3. In the Airtable table, create these fields (exact names):
    - `Submission ID`
    - `Submission Time`
    - `Claim Token`
    - `Artist Name`
    - `Country`
    - `Preferred Language`
    - `Monthly Revenue Range`
    - `Rights Ownership`
    - `YouTube Links`
    - `Spotify URL`
    - `Apple Music URL`
    - `TikTok URL`
    - `Drive Folder URL`
    - `Notes`
    - `Accepted Terms`
    - `Wants Account`

If any Airtable variable is missing, the API returns a clear configuration error so leads are not silently dropped.

## Deploy to cPanel (Static Hosting)

This project is configured for static export (`output: 'export'`) so you can deploy it on standard cPanel hosting.

1. Build export files:

```bash
pnpm run build:cpanel
```

Or build and package everything into one upload file:

```bash
pnpm run build:cpanel:zip
```

This creates both `skafshop-cpanel.zip` and `skafshop-cpanel.tar.gz` in the project root.

Use these generated files directly. Do **not** compress the `out/` folder with Finder/GUI tools, because that can add `__MACOSX` and `._*` metadata entries that some cPanel/antivirus setups reject.

If your hosting antivirus flags the ZIP, the safe packaging flow (already wired in `build:cpanel:zip`) does two things:

- builds with Webpack (`next build --webpack`) instead of Turbopack bundles
- removes unused demo/legacy font files from `out/assets/Macan Font` and keeps only the required `.woff2` files

If ZIP is still blocked (`Sanesecurity.Foxhole.JS_Zip_*`), use one of these:

- Build TAR only (recommended for this case):

```bash
pnpm run build:cpanel:tar
```

The TAR build is created in a metadata-safe format to avoid Linux `gtar` warnings like `LIBARCHIVE.xattr.com.apple.provenance` and to prevent `._*` entries.

- Upload `skafshop-cpanel.tar.gz` instead (if your cPanel can extract tar.gz)
- Or upload `out/` files directly via FTP/SFTP to `public_html/` (no archive)

1. After build, use the generated `out/` directory.
1. Upload **contents of `out/`** (not the folder itself) to your cPanel `public_html/` directory,
   or upload `skafshop-cpanel.zip` and extract it inside `public_html/`.
1. If `public_html` already has old files, remove/replace them before upload.

Your site will be served as static files directly by Apache/cPanel.

## Learn More

To learn more, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [v0 Documentation](https://v0.app/docs) - learn about v0 and how to use it.

<a href="https://v0.app/chat/api/kiro/clone/enisgjinii/skafshop" alt="Open in Kiro"><img src="https://pdgvvgmkdvyeydso.public.blob.vercel-storage.com/open%20in%20kiro.svg?sanitize=true" /></a>

---

## Author & maintainer

**Enis Gjini** — Full-Stack Engineer & founder of [ANEN Builds](https://anenbuilds.com)  
Kosovo · Available worldwide

I build software for products that don't fit into templates — real-time 3D configurators, custom commerce platforms, business software and AI-powered tools — from the first interface to the infrastructure behind it.

**Skafshop** is part of my project portfolio. It is built with Next.js, React, Three.js, Tailwind, TypeScript. See [AUTHOR.md](AUTHOR.md) for my full profile.

[GitHub](https://github.com/enisgjinii) · [Portfolio](https://enis-gjini.framer.website/) · [ANEN Builds](https://anenbuilds.com) · [LinkedIn](https://linkedin.com/in/enisgjinii) · [hello@enis.dev](mailto:hello@enis.dev)
