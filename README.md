# linktree-alternative

A simple, self-hosted Linktree-style link-in-bio page. One config file, one page, no database, no signup, no lock-in.

Built with **Next.js 16**, **React 19**, **Tailwind CSS 4**, and statically exported so it runs on GitHub Pages, Vercel, Netlify, Cloudflare Pages, or any static host.

![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)

## Features

- Single config file (`src/config/site.config.ts`) — name, bio, avatar, links, socials, theme
- Featured buttons with accent color
- Built-in social icons (GitHub, Twitter/X, Instagram, YouTube, TikTok, LinkedIn, email, RSS, website)
- Fully static export — deploy anywhere for free
- Responsive, mobile-first
- Zero client-side JavaScript for the default page
- No tracking, no analytics, no external dependencies at runtime

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
# open http://localhost:3000/linktree-alternative
```

Then edit `src/config/site.config.ts` to customize your page.

## Customize

Everything lives in a single file: [`src/config/site.config.ts`](src/config/site.config.ts).

```ts
export const siteConfig: SiteConfig = {
  metadata: {
    title: "your name | links",
    description: "All my important links in one place.",
    favicon: "/favicon.png",
  },

  profile: {
    name: "your name",
    handle: "@handle",
    bio: "Short one-line bio.",
    avatar: "/avatar.jpg", // or null to hide
  },

  theme: {
    background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
    foreground: "#f8fafc",
    muted: "#94a3b8",
    cardBackground: "rgba(255, 255, 255, 0.06)",
    cardHover: "rgba(255, 255, 255, 0.12)",
    cardBorder: "rgba(255, 255, 255, 0.10)",
    accent: "#f97316",
    accentForeground: "#0f172a",
  },

  links: [
    {
      label: "My Website",
      url: "https://example.com",
      icon: "🌐",
      description: "Portfolio and about me",
      featured: true,
    },
    { label: "YouTube", url: "https://youtube.com", icon: "▶️" },
  ],

  socials: [
    { platform: "instagram", url: "https://instagram.com/..." },
    { platform: "youtube",   url: "https://youtube.com/..." },
    { platform: "email",     url: "mailto:hello@example.com" },
  ],

  footer: { text: "© 2025 your name" },
};
```

### Adding an avatar

Drop your avatar into `public/`, e.g. `public/avatar.jpg`, and set
`profile.avatar = "/avatar.jpg"`. The base path is handled automatically.

### Changing theme colors

Edit the `theme` block in `site.config.ts`. Any valid CSS color works for every
field — `background` accepts full CSS (solid colors, gradients, `url(...)`).

### Supported social platforms

`github`, `twitter`, `instagram`, `youtube`, `tiktok`, `linkedin`, `email`, `rss`, `website`.

To add more, extend the `SocialPlatform` union and the `switch` in
[`src/components/SocialIcon.tsx`](src/components/SocialIcon.tsx).

## Deploy

### GitHub Pages (default)

`main` → GitHub Pages is already wired up in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

1. In the repo: **Settings → Pages → Source → GitHub Actions**.
2. Push to `master`. The workflow builds and publishes to `https://<user>.github.io/linktree-alternative/`.

If you rename the repo, update the `basePath` and `assetPrefix` in
[`next.config.ts`](next.config.ts) and `getBasePath()` in
[`site.config.ts`](src/config/site.config.ts) to match.

### Custom domain / Vercel / Netlify

Set `basePath: ""` and `assetPrefix: ""` in `next.config.ts`, and return `""`
from `getBasePath()` in `site.config.ts`.

Then:

```bash
npm run build     # outputs to ./out
```

Upload `out/` to any static host, or point Vercel/Netlify at the repo — they
auto-detect the Next.js export.

## Project structure

```
src/
  app/
    globals.css    # Tailwind import + tiny base styles
    layout.tsx     # Document shell + metadata
    page.tsx       # The single Linktree page
  components/
    SocialIcon.tsx # Inline SVG icons for socials
  config/
    site.config.ts # Everything you'll ever edit
public/
  favicon.png
  favicon.svg
```

## License

Apache 2.0 — see [LICENSE](LICENSE).
