import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60dvh] max-w-5xl flex-col items-start justify-center px-6 py-24">
      <p className="text-sm font-medium text-accent">404</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
        Page not found
      </h1>
      <p className="mt-4 text-lg">Sorry, the page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Link href="/" className={`${buttonClass("primary")} mt-8`}>
        Back home
      </Link>
    </section>
  );
}
