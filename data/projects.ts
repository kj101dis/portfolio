// Projects are pulled automatically from your public GitHub repos (see lib/github.ts).
// Tweak which repos show up here.

export type Project = {
  name: string;
  description: string;
  tech: string[];
  href: string | null; // null shows a "Soon" badge
};

export const githubProjects = {
  username: "kj101dis",
  limit: 6,
  // Repo names to always show first, in this order (e.g. ["my-best-repo"]).
  featured: [] as string[],
  // Repo names to hide.
  exclude: [] as string[],
};

// Extra projects that aren't on GitHub. Shown after the GitHub ones.
export const manualProjects: Project[] = [];
