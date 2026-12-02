import { cacheLife } from "next/cache";
import { githubProjects, manualProjects, type Project } from "@/data/projects";

export type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  stargazers_count: number;
  pushed_at: string;
};

// Pure function so the selection logic is easy to follow (and test).
export function reposToProjects(
  repos: Repo[],
  { username, limit, featured, exclude }: typeof githubProjects,
): Project[] {
  const rank = (name: string) => {
    const i = featured.indexOf(name);
    return i === -1 ? Infinity : i;
  };
  return repos
    .filter(
      (r) =>
        !r.fork &&
        !r.archived &&
        !exclude.includes(r.name) &&
        r.name.toLowerCase() !== username.toLowerCase(), // skip the profile README repo
    )
    .sort(
      (a, b) =>
        rank(a.name) - rank(b.name) ||
        b.stargazers_count - a.stargazers_count ||
        Date.parse(b.pushed_at) - Date.parse(a.pushed_at),
    )
    .slice(0, limit)
    .map((r) => ({
      name: r.name,
      description: r.description ?? "No description yet.",
      tech: r.topics?.length ? r.topics.slice(0, 4) : r.language ? [r.language] : [],
      href: r.homepage || r.html_url,
    }));
}

// Cached: fetched at build time, then refreshed at most once an hour on Vercel.
export async function getProjects(): Promise<Project[]> {
  "use cache";
  if (!githubProjects.showRepos) {
    cacheLife("max");
    return manualProjects;
  }
  cacheLife("hours");

  const { username } = githubProjects;
  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "personal-site",
        // Optional: raises the rate limit from 60 to 5000 requests/hour.
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
    });
    if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
    const repos = (await res.json()) as Repo[];
    return [...manualProjects, ...reposToProjects(repos, githubProjects)];
  } catch (err) {
    console.error("Could not load GitHub projects:", err);
    cacheLife("minutes"); // retry soon instead of caching the failure for an hour
    return manualProjects;
  }
}
