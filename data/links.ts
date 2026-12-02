// Links shown in the "Links" section and the footer.
// `icon` must be one of the keys in components/icons.tsx.
// Leave out `href` for handles without a public URL (e.g. Discord); they show with a copy button.

export type LinkItem = {
  label: string;
  icon: "github" | "linkedin" | "instagram" | "discord" | "mail" | "globe" | "x";
  href?: string;
  handle?: string;
  description?: string;
};

export const links: LinkItem[] = [
  {
    label: "GitHub",
    href: "https://github.com/kj101dis",
    icon: "github",
    description: "Code, experiments, and open source",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kaustubh-jariwala-049821414/",
    icon: "linkedin",
    description: "Work history and professional updates",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/kj101dis/",
    icon: "instagram",
    description: "@kj101dis",
  },
  {
    label: "Discord",
    handle: "kj101dis",
    icon: "discord",
  },
  {
    label: "Email",
    href: "mailto:kj101dis@gmail.com",
    icon: "mail",
    description: "kj101dis@gmail.com",
  },
];
