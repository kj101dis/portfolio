// ─────────────────────────────────────────────────────────────
// Your personal info. Edit this file to update the whole site.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Kaustubh",
  tagline: "Student, maker, and athlete who's happiest in winter",
  intro:
    "I like building things with my hands, competing in Model UN and DECA, and spending as much time as I can on the slopes or in the water. This is where I share what I'm working on.",
  bio: [
    "I'm Kaustubh, a student at EHS who loves building things by hand. I enjoy figuring out how things work and turning ideas into something real.",
    "Outside of class I'm part of Model UN and DECA, where I get to practice public speaking, debate, and thinking like an entrepreneur.",
    "I stay active with soccer, swimming, badminton, and scuba diving. Winter is my favorite season, mostly because it means skiing.",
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

// Shown as tags under "Interests & activities" in the About section.
export const skills: string[] = [
  "Building things by hand",
  "Model UN",
  "DECA",
  "Soccer",
  "Swimming",
  "Scuba diving",
  "Badminton",
  "Skiing",
];
