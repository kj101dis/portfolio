// Links shown in the "Links" section and the footer.
// `icon` must be one of the keys in components/icons.tsx.

export type LinkItem = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "x" | "mail" | "globe";
  description?: string;
};

export const links: LinkItem[] = [
  {
    label: "GitHub",
    href: "https://github.com/your-username",
    icon: "github",
    description: "Code, experiments, and open source",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/your-username",
    icon: "linkedin",
    description: "Work history and professional updates",
  },
  {
    label: "X / Twitter",
    href: "https://x.com/your-username",
    icon: "x",
    description: "Short thoughts and things I find interesting",
  },
  {
    label: "Blog",
    href: "https://example.com",
    icon: "globe",
    description: "Longer writing",
  },
];
