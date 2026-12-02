// Your projects. These are shown first, in this order.

export type Project = {
  name: string;
  description: string;
  tech: string[]; // tags shown on the card; can be empty
  href: string | null; // link to a repo, video, or write-up; null = no link
  // Optional photo: put the file in /public/projects/ and use e.g. "/projects/pen-dispenser.jpg"
  image?: string;
};

export const manualProjects: Project[] = [
  {
    name: "Fountain Pen Ink Cartridge Dispenser",
    description: "A device I designed and built by hand to store fountain pen ink cartridges and dispense them one at a time.",
    tech: ["Hand-built", "Design"],
    href: null,
  },
  {
    name: "Morse Code Decoder",
    description: "A decoder that listens to Morse code input and translates the dots and dashes into readable text.",
    tech: ["Electronics"],
    href: null,
  },
];

// Optionally also list your public GitHub repos after the projects above.
export const githubProjects = {
  username: "kj101dis",
  showRepos: false, // set to true to add repos from GitHub
  limit: 6,
  // Repo names to always show first, in this order (e.g. ["my-best-repo"]).
  featured: [] as string[],
  // Repo names to hide.
  exclude: [] as string[],
};
