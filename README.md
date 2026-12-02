# Personal Hub

A clean, minimal personal site and portfolio built with Next.js (App Router), TypeScript, and Tailwind CSS. It includes a contact form powered by Resend, light and dark mode, and SEO basics. It's ready to deploy on Vercel with zero config.

## Edit your content

Everything personal lives in `/data`:

| File | What it holds |
| --- | --- |
| `data/site.ts` | Name, tagline, intro, bio, location, skills, photo |
| `data/projects.ts` | GitHub username, how many repos to show, which to feature or hide, plus any non-GitHub projects |
| `data/links.ts` | Social links (Links section + footer). Leave out `href` for a handle like Discord to show a copy button |

### How projects work

Projects are pulled from your public GitHub repos by `lib/github.ts`. It skips forks, archived repos, and your profile-README repo, then shows featured repos first, then the most-starred, then the most recently updated. Each card uses:

- **Name:** the repo name
- **Description:** the repo's "About" description on GitHub
- **Tech:** the repo's topics (or its main language)
- **Link:** the repo's website field if set, otherwise the repo page

To improve a card, edit the repo on GitHub: click the ⚙️ next to **About** and add a description, website, and topics. The site re-fetches at most once an hour. If GitHub can't be reached, it retries within minutes and shows a link to your profile in the meantime.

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
cp .env.example .env.local
```

```bash
npm run dev
```

Open http://localhost:3000. The site works without env vars. Only the contact form needs them, and without them it shows a friendly "not configured" message.

Before deploying, check that the production build passes:

```bash
npm run build
```

## Get a Resend API key

1. Sign up at [resend.com](https://resend.com) (the free tier is plenty for a contact form).
2. Go to **API Keys** → **Create API Key**. Choose "Sending access" and copy the key (it starts with `re_`).
3. Put it in `.env.local` as `RESEND_API_KEY`, and set `CONTACT_TO_EMAIL` to the address that should receive messages.

**About the sender address:** until you verify a domain, Resend only lets you send from `onboarding@resend.dev` **to the email address you signed up with**. So, for a quick start, set `CONTACT_TO_EMAIL` to your Resend account email. To send to any address, or from your own domain:

1. In Resend, go to **Domains** → **Add Domain** and add the DNS records it shows at your DNS provider (or in Vercel, if Vercel manages your domain).
2. Once it's verified, set `CONTACT_FROM_EMAIL="Portfolio <hello@yourdomain.com>"`.

Each message arrives with **Reply-To** set to the sender's email, so you can just hit reply.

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

3. **Add environment variables:** in the import screen (or later under **Project → Settings → Environment Variables**), add:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`
   - optional: `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`, `GITHUB_TOKEN` (a [fine-grained token](https://github.com/settings/personal-access-tokens) with no extra permissions, which raises GitHub's rate limit; not needed for a personal site)

   If you add or change variables after the first deploy, redeploy for them to take effect (**Deployments → ⋯ → Redeploy**).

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
  actions/contact.ts     Server Action: validates with zod, sends via Resend
  layout.tsx             Fonts, metadata, theme script, header/footer, Analytics
  page.tsx               Home, About, Projects, Links, Contact sections
  not-found.tsx          404 page
  sitemap.ts, robots.ts  sitemap.xml and robots.txt
  opengraph-image.tsx    Generated social preview image
  icon.svg, apple-icon.tsx
components/              Header (nav + mobile menu), theme toggle, contact form, etc.
data/                    ← your content
lib/contact-schema.ts    zod schema shared by client and server
lib/github.ts            Fetches and picks your GitHub repos for the Projects section
```

## Notes on a few decisions

- **Single page with anchored sections.** The sticky nav smooth-scrolls to each section (motion is disabled if the visitor prefers reduced motion).
- **Theme:** a tiny inline script applies the saved or system theme before first paint, so there's no flash. The toggle saves an explicit choice to `localStorage`.
- **Contact form:** uses a Server Action, so it works even before JavaScript loads. The same zod schema validates on the client (instant feedback) and the server (the source of truth). A hidden honeypot field silently drops bot submissions.
- **Animations:** hero content fades up on load, and sections fade in on scroll using CSS scroll-driven animations (no JS). Browsers that don't support them just show the content.
- **Static, refreshed hourly:** pages are prerendered and served from Vercel's CDN. The home page regenerates in the background at most once an hour to pick up new repos.
