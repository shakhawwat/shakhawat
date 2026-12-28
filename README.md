# VisionGlass Portfolio — Md. Shakhawat Hossain

A static, JSON-driven personal portfolio (AI Engineer & Researcher) with a VisionOS-inspired glassmorphism design. React + Vite + Tailwind CSS + Lucide. No backend, no database, no tracking.

## Features
- Floating glass dock navbar (hover magnification, IntersectionObserver active section, mobile menu)
- Light / dark theme (persisted in `localStorage`), CSS-variable design tokens
- Hero, animated statistics (derived from JSON), bento About, expertise, skills, experience timeline, featured + filterable/searchable projects, project detail modal, publications (Copy DOI), achievements with lightbox, education, masonry gallery with lightbox (keyboard + swipe), resume panel, contact
- Optional sections hide automatically when their JSON is empty or the file is missing
- SEO meta, Open Graph/Twitter tags, JSON-LD (Person + ScholarlyArticle), `robots.txt`
- `prefers-reduced-motion` support, skip link, focus management, WCAG-minded contrast

## Stack
React 18, Vite 5, Tailwind CSS 3, Lucide React, self-hosted fonts via `@fontsource-variable` (Space Grotesk, Inter, JetBrains Mono). Brand marks (GitHub, LinkedIn) are inline SVGs in `src/components/BrandIcons.jsx`.

## Structure
```
public/ images/{profile,projects,achievements,gallery,technologies}  documents/resume.pdf  favicon.svg  robots.txt
src/ components/  sections/  data/*.json  hooks/  utils/assetPath.js  App.jsx  main.jsx  index.css
.github/workflows/deploy.yml
```

## Commands
```bash
npm install      # or `npm ci` to reproduce the locked install
npm run dev      # http://localhost:5173/portfolio/
npm run build    # outputs dist/
npm run preview
```

## Editing content (all in `src/data/`)
| File | Purpose |
|---|---|
| `profile.json` | name, headline, summary, email, social URLs (empty string = hidden), phone/WhatsApp (shown only if `showPhone` / `showWhatsapp` is true) |
| `settings.json` | SEO text, site URL, resume text, contact headline, source repo link |
| `projects.json` | `published: false` hides a project. Fill `image`, `technologies`, `status`, `links`, `details.*` — empty fields are not rendered. `featured: true` puts it in the Featured showcase |
| `publications.json`, `achievements.json`, `education.json`, `experience.json`, `gallery.json`, `skills.json`, `expertise.json` | Lists with stable `id`, `published`, `order` |

Experience and gallery are empty arrays, so those sections are hidden. Example experience entry fields: `id, company, logo, designation, type, start, end, location, responsibilities[], achievements[], technologies[], website`. Gallery entry: `id, image, alt, caption, category` (categories: International competitions, Research activities, Robotics projects, Award ceremonies, Technology exhibitions, Team collaborations).

## Replacing images and resume
Image paths in JSON are relative to `public/` (e.g. `"image": "images/projects/bostrobilash.webp"`).
- Profile photo: `public/images/profile/profile.webp` (4:5 ratio). Until it exists a monogram is shown.
- Social share image: `public/images/profile/og.png` (then add an `og:image` tag in `index.html` with the confirmed absolute URL).
- Certificates/photos: put files in `public/images/achievements/` and set `certificate` / `photos` in `achievements.json`.
- Skill icons: optional; add `"icons": {"Python": "images/technologies/python.svg"}` to a skill group. Text labels are the fallback.
- Resume: place the PDF at `public/documents/resume.pdf`. If missing, all resume buttons are hidden.

## Deployment (GitHub Pages)
Vite `base` defaults to `/portfolio/` (repository name). Override with `VITE_BASE=/` for a custom domain or user site.
```bash
git add . && git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/shakhawwat/portfolio.git
git push -u origin main
```
Then in the repository: **Settings → Pages → Source: GitHub Actions**. The workflow `.github/workflows/deploy.yml` runs `npm ci`, `npm run build` and deploys `dist/` on every push to `main` or manual dispatch. The repository and URL are proposed, not verified.

### Custom domain
Add `public/CNAME` with your domain, set `VITE_BASE: /` in the workflow build step env, configure DNS per GitHub docs, then update `siteUrl` in `settings.json`, the canonical/OG URLs in `index.html`, and `robots.txt`/sitemap.

## Known limitations
- No profile photo, project screenshots, certificates, gallery photos or resume PDF are bundled; they must be supplied.
- Experience is empty (no verified history provided). Six extra projects are unpublished pending verified details.
- LinkedIn, Scholar, ResearchGate and ORCID URLs are not configured.
- `sitemap.xml` is not generated until the final public URL is confirmed.
- No lint step is configured. Lighthouse scores must be measured by you after deployment.
