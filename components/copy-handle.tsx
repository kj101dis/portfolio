"use client";

import { useState } from "react";
import { icons } from "./icons";

export function CopyHandle({
  label,
  handle,
  icon,
  className,
}: {
  label: string;
  handle: string;
  icon: keyof typeof icons;
  className: string;
}) {
  const Icon = icons[icon];
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(handle);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  return (
    <button type="button" onClick={copy} className={`${className} w-full text-left`}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 transition-colors group-hover:text-accent dark:bg-zinc-900 dark:text-zinc-300">
        <Icon />
      </span>
      <span className="flex-1">
        <span className="block font-medium text-zinc-950 dark:text-zinc-50">{label}</span>
        <span className="block text-sm text-zinc-600 dark:text-zinc-400">
          {handle} <span className="sr-only">(copy username)</span>
        </span>
      </span>
      <span aria-live="polite" className="flex items-center gap-1 text-sm text-zinc-500 group-hover:text-accent dark:text-zinc-400">
        {copied ? (
          <>
            Copied <icons.check />
          </>
        ) : (
          <icons.copy />
        )}
      </span>
    </button>
  );
}
