import type { ReactNode } from "react";

export function Section({
  id,
  title,
  eyebrow,
  children,
}: {
  id: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="reveal mx-auto max-w-5xl px-6 py-20 sm:py-28">
      {eyebrow && <p className="text-sm font-medium text-accent">{eyebrow}</p>}
      <h2 id={`${id}-title`} className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
        {title}
      </h2>
      <div className="mt-10">{children}</div>
    </section>
  );
}
