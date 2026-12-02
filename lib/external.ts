// New tab for web links; mailto/tel open in place.
export const external = (href: string) =>
  /^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
