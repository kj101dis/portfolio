# Personal Hub

A clean, minimal personal site and portfolio built with Next.js (App Router), TypeScript, and Tailwind CSS. It includes light and dark mode and SEO basics. It's ready to deploy on Vercel with zero config.

## Edit your content

Everything personal lives in `/data`:

| File | What it holds |
| --- | --- |
| `data/site.ts` | Name, tagline, intro, bio, location, skills, photo |
| `data/projects.ts` | Your projects (name, description, tags, optional link and photo), plus optional GitHub repo settings |
| `data/links.ts` | Social links (Links section + footer). Leave out `href` for a handle like Discord to show a copy button |

### How projects work

Edit `manualProjects` in `data/projects.ts`. Each project can have:

- **`href`:** a link to a repo, video, or write-up (or `null` for no link)
- **`image`:** a photo. Put it in `public/projects/` and set e.g. `image: "/projects/morse-decoder.jpg"`
- **`tech`:** tags shown on the card (can be empty)

To also list your public GitHub repos after them, set `showRepos: true` in the same file. The site then fetches them from GitHub (skipping forks and archived repos) and refreshes at most once an hour.

Other things you might change:

- **Photo:** put a square image at `public/profile.jpg` and set `photo: "/profile.jpg"` in `data/site.ts`. It's rendered with `next/image`.
- **Accent color:** edit `--accent`, `--accent-hover`, and `--accent-fg` in `app/globals.css` (one set for light mode, one for dark). Also update the hex color in `app/icon.svg`, `app/apple-icon.tsx`, and `app/opengraph-image.tsx`.
- **Social preview image:** generated automatically from your name and tagline by `app/opengraph-image.tsx`.

## Run locally

Requires Node.js 20.9 or later (22+ recommended).

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. No environment variables are needed.

Before deploying, check that the production build passes:

```bash
npm run build
```

## Deploy to Vercel

1. **Push to GitHub**

   ```bash
   git add -A && git commit -m "Initial site"
   ```

   Create an empty repository on GitHub, then:

   ```bash
   git remote add origin https://github.com/<you>/<repo>.git
   ```

   ```bash
   git push -u origin main
   ```

2. **Import into Vercel:** go to [vercel.com/new](https://vercel.com/new), sign in with GitHub, and pick the repository. Vercel detects Next.js automatically, so leave the build settings as they are.

3. **Environment variables (optional):** none are required. Once you have a custom domain, add `NEXT_PUBLIC_SITE_URL` under **Project → Settings → Environment Variables** and redeploy.

4. **Deploy:** click **Deploy**. Every later push to `main` deploys to production automatically, and pushes to other branches get preview URLs.

5. **Turn on Analytics:** in the project, open the **Analytics** tab and click **Enable**. The `<Analytics />` component is already in `app/layout.tsx`. (Locally you'll see a harmless 404 for `/_vercel/insights/script.js`. That script only exists on Vercel.)

## Add a custom domain

1. In Vercel, go to **Project → Settings → Domains** and enter your domain (e.g. `yourname.com`). Add `www.yourname.com` too, and let Vercel redirect one to the other.
2. Vercel shows the DNS records to add at your registrar. Usually that's an **A** record for the apex domain and a **CNAME** for `www`. Or you can point your nameservers to Vercel to let it manage DNS. You can also buy a domain directly in Vercel.
3. Wait for the domain to show **Valid Configuration**. HTTPS certificates are issued automatically.
4. Set `NEXT_PUBLIC_SITE_URL=https://yourname.com` in your environment variables and redeploy, so the sitemap, canonical URL, and Open Graph tags use your domain.

## Project structure

```
app/
  layout.tsx             Fonts, metadata, theme script, header/footer, Analytics
  page.tsx               Home, About, Projects, Links sections
  not-found.tsx          404 page
  sitemap.ts, robots.ts  sitemap.xml and robots.txt
  opengraph-image.tsx    Generated social preview image
  icon.svg, apple-icon.tsx
components/              Header (nav + mobile menu), theme toggle, etc.
data/                    ← your content
lib/github.ts            Optional: fetches your GitHub repos for the Projects section
```

## Notes on a few decisions

- **Single page with anchored sections.** The sticky nav smooth-scrolls to each section (motion is disabled if the visitor prefers reduced motion).
- **Theme:** a tiny inline script applies the saved or system theme before first paint, so there's no flash. The toggle saves an explicit choice to `localStorage`.
- **Animations:** hero content fades up on load, and sections fade in on scroll using CSS scroll-driven animations (no JS). Browsers that don't support them just show the content.
- **Static:** every page is prerendered and served from Vercel's CDN. (If you turn on `showRepos`, the home page also regenerates at most once an hour to pick up new repos.)
