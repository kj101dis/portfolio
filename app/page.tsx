import Image from "next/image";
import { site, skills } from "@/data/site";
import { githubProjects } from "@/data/projects";
import { getProjects } from "@/lib/github";
import { external } from "@/lib/external";
import { links } from "@/data/links";
import { Section } from "@/components/section";
import { ButtonLink } from "@/components/button";
import { ContactForm } from "@/components/contact-form";
import { icons } from "@/components/icons";
import { CopyHandle } from "@/components/copy-handle";

const cardClass =
  "rounded-2xl border border-zinc-200 bg-white transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700";

export default async function Home() {
  const projects = await getProjects();
  const githubUrl = `https://github.com/${githubProjects.username}`;

  return (
    <>
      {/* Home / hero */}
      <section aria-labelledby="hero-title" className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-5xl flex-col justify-center px-6 py-24">
        {site.location && <p className="fade-up text-sm font-medium text-accent">Based in {site.location}</p>}
        <h1 id="hero-title" className="mt-3 text-5xl font-semibold tracking-tight text-zinc-950 sm:text-6xl dark:text-zinc-50">
          {site.name}
        </h1>
        <p className="fade-up mt-4 text-xl text-zinc-600 sm:text-2xl dark:text-zinc-400">{site.tagline}</p>
        <p className="fade-up mt-6 max-w-2xl text-lg leading-relaxed">{site.intro}</p>
        <div className="fade-up mt-10 flex flex-wrap gap-3">
          <ButtonLink href="#projects">View Projects</ButtonLink>
          <ButtonLink href="#contact" variant="secondary">
            Contact
          </ButtonLink>
        </div>
      </section>

      {/* About */}
      <Section id="about" eyebrow="About" title="A little about me">
        <div className="grid gap-12 md:grid-cols-[1fr_220px] md:items-start">
          <div className="space-y-5 text-lg leading-relaxed">
            {site.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h3 className="pt-6 text-sm font-semibold tracking-wide text-zinc-950 uppercase dark:text-zinc-50">
              Interests &amp; activities
            </h3>
            <ul className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-zinc-200 px-3 py-1 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
          <div className="order-first md:order-last">
            {site.photo ? (
              <Image
                src={site.photo}
                alt={`Portrait of ${site.name}`}
                width={220}
                height={220}
                sizes="220px"
                className="size-40 rounded-2xl object-cover md:size-[220px]"
              />
            ) : (
              <div
                role="img"
                aria-label="Photo placeholder"
                className="flex size-40 items-center justify-center rounded-2xl bg-zinc-100 text-4xl font-semibold text-zinc-400 md:size-[220px] dark:bg-zinc-900 dark:text-zinc-600"
              >
                {site.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" eyebrow="Projects" title="Things I've built">
        {projects.length === 0 && (
          <p className="text-lg">
            Projects are loading from GitHub. In the meantime, see them on{" "}
            <a href={githubUrl} className="font-medium text-accent underline-offset-4 hover:underline">
              my GitHub profile
            </a>
            .
          </p>
        )}
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.name} className={`${cardClass} group relative flex flex-col p-6`}>
              <h3 className="flex items-start justify-between gap-3 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                {project.href ? (
                  // The stretched ::after makes the whole card clickable while keeping one link per card.
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
                  >
                    {project.name}
                  </a>
                ) : (
                  <span>{project.name}</span>
                )}
                {project.href ? (
                  <icons.arrow className="shrink-0 text-zinc-400 transition-colors group-hover:text-accent" />
                ) : (
                  <span className="shrink-0 rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                    Soon
                  </span>
                )}
              </h3>
              <p className="mt-3 flex-1 leading-relaxed">{project.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech used">
                {project.tech.map((t) => (
                  <li key={t} className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        {projects.length > 0 && (
          <p className="mt-10">
            <ButtonLink href={githubUrl} variant="secondary" target="_blank" rel="noopener noreferrer">
              More on GitHub <icons.arrow className="size-4" />
            </ButtonLink>
          </p>
        )}
      </Section>

      {/* Links */}
      <Section id="links" eyebrow="Links" title="Find me elsewhere">
        <ul className="max-w-xl space-y-3">
          {links.map((link) => {
            const Icon = icons[link.icon];
            const rowClass = `${cardClass} group flex items-center gap-4 px-5 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`;
            if (!link.href) {
              return (
                <li key={link.label}>
                  <CopyHandle label={link.label} handle={link.handle ?? ""} icon={link.icon} className={rowClass} />
                </li>
              );
            }
            return (
              <li key={link.label}>
                <a href={link.href} {...external(link.href)} className={rowClass}>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 transition-colors group-hover:text-accent dark:bg-zinc-900 dark:text-zinc-300">
                    <Icon />
                  </span>
                  <span className="flex-1">
                    <span className="block font-medium text-zinc-950 dark:text-zinc-50">{link.label}</span>
                    {link.description && (
                      <span className="block text-sm text-zinc-600 dark:text-zinc-400">{link.description}</span>
                    )}
                  </span>
                  <icons.arrow className="shrink-0 text-zinc-400 transition-colors group-hover:text-accent" />
                </a>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Contact */}
      <Section id="contact" eyebrow="Contact" title="Get in touch">
        <div className="max-w-2xl">
          <p className="mb-8 text-lg leading-relaxed">
            Have a question, an idea, or just want to say hi? Send me a message and I&apos;ll reply by email.
          </p>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
