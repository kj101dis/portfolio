import { cacheLife } from "next/cache";
import { site } from "@/data/site";
import { links } from "@/data/links";
import { icons } from "./icons";
import { external } from "@/lib/external";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-zinc-600 sm:flex-row dark:text-zinc-400">
        <p>
          © <Year /> {site.name}
        </p>
        <ul className="flex items-center gap-1">
          {links.filter((l) => l.href).map((link) => {
            const Icon = icons[link.icon];
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...external(link.href!)}
                  aria-label={link.label}
                  className="inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                >
                  <Icon />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}

// Cached at build time (Cache Components requires time values to be cached or deferred).
async function Year() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}
