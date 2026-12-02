// ─────────────────────────────────────────────────────────────
// Your personal info. Edit this file to update the whole site.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Kaustubh",
  tagline: "Developer, designer, and lifelong tinkerer",
  intro:
    "I build thoughtful, fast, and accessible things for the web. This is my corner of the internet: projects, links, and a way to get in touch.",
  bio: [
    "I'm a developer who enjoys turning fuzzy ideas into simple, well-crafted software. I care about clean interfaces, good performance, and code that's pleasant to work on.",
    "When I'm not coding, you'll find me reading, sketching interface ideas, or tinkering with side projects.",
  ],
  location: "", // e.g. "Mumbai"; leave "" to hide
  // Production URL, used for metadata, sitemap and Open Graph.
  // On Vercel, set NEXT_PUBLIC_SITE_URL to your custom domain once you have one.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  // Put a square photo at /public/profile.jpg and set this to "/profile.jpg".
  // Leave as null to show a placeholder with your initials.
  photo: null as string | null,
};

export const skills: string[] = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "Figma",
  "Git",
];
