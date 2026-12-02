import type { ComponentProps } from "react";

const styles = {
  primary:
    "bg-accent text-accent-fg hover:bg-accent-hover",
  secondary:
    "border border-zinc-300 text-zinc-900 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-900",
};

export const buttonClass = (variant: keyof typeof styles = "primary") =>
  `inline-flex h-11 shrink-0 items-center whitespace-nowrap justify-center gap-2 rounded-full px-6 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 ${styles[variant]}`;

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof styles }) {
  return <a className={`${buttonClass(variant)} ${className}`} {...props} />;
}
