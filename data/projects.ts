// Your projects. Add, remove, or reorder entries here.
// Set `href` to null for "coming soon" projects.

export type Project = {
  name: string;
  description: string;
  tech: string[];
  href: string | null;
};

export const projects: Project[] = [
  {
    name: "Project One",
    description: "A short, one-sentence description of what this project does and why it matters.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    href: "https://github.com/your-username/project-one",
  },
  {
    name: "Project Two",
    description: "A tool that solves a specific problem for a specific group of people.",
    tech: ["React", "Node.js", "PostgreSQL"],
    href: "https://github.com/your-username/project-two",
  },
  {
    name: "Project Three",
    description: "An experiment exploring an idea you found interesting.",
    tech: ["Python", "FastAPI"],
    href: "https://github.com/your-username/project-three",
  },
  {
    name: "Project Four",
    description: "Something you're currently building. Coming soon.",
    tech: ["TypeScript", "Vercel"],
    href: null,
  },
];
