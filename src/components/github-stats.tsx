import { socialLinks } from "@/lib/data";
import { io } from "next/cache";
import { Suspense } from "react";

interface GithubProfileResponse {
  public_repos: number;
  followers: number;
}

interface GithubRepositoryResponse {
  name: string;
  language: string | null;
  html_url: string;
  pushed_at: string;
}

interface GithubStatsData {
  publicRepos: number;
  followers: number;
  repositories: GithubRepositoryResponse[];
}

const githubProfileUrl =
  socialLinks.find((link) => link.platform === "GitHub")?.href ??
  "https://github.com/anandtudu078";

const fallbackStats: GithubStatsData = {
  publicRepos: 35,
  followers: 8,
  repositories: [
    {
      name: "my_portfolio",
      language: "TypeScript",
      html_url: "https://github.com/anandtudu078/my_portfolio",
      pushed_at: "2026-12-17T13:53:43Z",
    },
    {
      name: "safeship",
      language: "JavaScript",
      html_url: "https://github.com/anandtudu078/safeship",
      pushed_at: "2026-12-11T13:38:27Z",
    },
    {
      name: "safe-to-touch",
      language: "Python",
      html_url: "https://github.com/anandtudu078/safe-to-touch",
      pushed_at: "2026-11-02T14:17:26Z",
    },
  ],
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isGithubProfile(value: unknown): value is GithubProfileResponse {
  return (
    isRecord(value) &&
    typeof value.public_repos === "number" &&
    typeof value.followers === "number"
  );
}

function isGithubRepository(value: unknown): value is GithubRepositoryResponse {
  return (
    isRecord(value) &&
    typeof value.name === "string" &&
    (typeof value.language === "string" || value.language === null) &&
    typeof value.html_url === "string" &&
    typeof value.pushed_at === "string"
  );
}

async function getGithubStats(): Promise<GithubStatsData> {
  try {
    const [profileResponse, repositoriesResponse] = await Promise.all([
      fetch("https://api.github.com/users/anandtudu078", {
        next: { revalidate: 3600 },
      }),
      fetch("https://api.github.com/users/anandtudu078/repos?sort=updated&per_page=3", {
        next: { revalidate: 3600 },
      }),
    ]);

    if (!profileResponse.ok || !repositoriesResponse.ok) return fallbackStats;

    const [profileData, repositoriesData]: [unknown, unknown] = await Promise.all([
      profileResponse.json(),
      repositoriesResponse.json(),
    ]);

    if (!isGithubProfile(profileData) || !Array.isArray(repositoriesData)) {
      return fallbackStats;
    }

    const repositories = repositoriesData
      .filter(isGithubRepository)
      .sort((first, second) => Date.parse(second.pushed_at) - Date.parse(first.pushed_at))
      .slice(0, 3);

    if (repositories.length === 0) return fallbackStats;

    return {
      publicRepos: profileData.public_repos,
      followers: profileData.followers,
      repositories,
    };
  } catch {
    return fallbackStats;
  }
}

function formatRelativeDate(date: string) {
  const timestamp = Date.parse(date);
  if (Number.isNaN(timestamp)) return "date unavailable";

  const seconds = Math.round((timestamp - Date.now()) / 1000);
  const days = seconds / 86_400;
  const relativeTime = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  if (Math.abs(seconds) < 60) return relativeTime.format(seconds, "second");
  if (Math.abs(seconds) < 3_600) {
    return relativeTime.format(Math.round(seconds / 60), "minute");
  }
  if (Math.abs(seconds) < 86_400) {
    return relativeTime.format(Math.round(seconds / 3_600), "hour");
  }
  if (Math.abs(days) < 30) return relativeTime.format(Math.round(days), "day");
  if (Math.abs(days) < 365) return relativeTime.format(Math.round(days / 30), "month");
  return relativeTime.format(Math.round(days / 365), "year");
}

async function RelativeUpdatedDate({ date }: { date: string }) {
  await io();

  return (
    <time dateTime={date} className="shrink-0 font-mono text-[10px] text-zinc-600">
      {formatRelativeDate(date)}
    </time>
  );
}

function getLanguageDot(language: string | null) {
  switch (language) {
    case "TypeScript":
      return "bg-blue-400";
    case "JavaScript":
      return "bg-yellow-300";
    case "Python":
      return "bg-sky-300";
    case "":
    case null:
      return "bg-zinc-600";
    default:
      return "bg-violet-400";
  }
}

export default async function GithubStats() {
  const stats = await getGithubStats();

  return (
    <section
      aria-labelledby="github-stats-title"
      className="mt-12 rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
            GitHub // Proof of work
          </p>
          <h2 id="github-stats-title" className="text-lg font-medium text-zinc-100">
            Building in public
          </h2>
        </div>
        <a
          href={githubProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] text-zinc-500 transition-colors hover:text-zinc-200"
        >
          View profile ↗
        </a>
      </div>

      <div className="mt-5 grid gap-6 border-t border-zinc-800/80 pt-5 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
        <dl className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-zinc-800/70 bg-zinc-900/40 px-3.5 py-3">
            <dt className="text-[11px] text-zinc-500">Public repos</dt>
            <dd className="mt-1 font-mono text-xl text-zinc-100">
              {stats.publicRepos.toLocaleString("en")}
            </dd>
          </div>
          <div className="rounded-lg border border-zinc-800/70 bg-zinc-900/40 px-3.5 py-3">
            <dt className="text-[11px] text-zinc-500">Followers</dt>
            <dd className="mt-1 font-mono text-xl text-zinc-100">
              {stats.followers.toLocaleString("en")}
            </dd>
          </div>
        </dl>

        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-zinc-600">
            Recently pushed
          </p>
          <ul className="divide-y divide-zinc-800/70">
            {stats.repositories.map((repository) => (
              <li key={repository.html_url}>
                <a
                  href={repository.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center justify-between gap-4 py-2.5 text-xs transition-colors hover:text-white"
                >
                  <span className="flex min-w-0 items-center gap-2.5 text-zinc-300">
                    <span
                      aria-hidden="true"
                      className={`size-1.5 shrink-0 rounded-full ${getLanguageDot(repository.language)}`}
                    />
                    <span className="truncate">{repository.name}</span>
                    <span className="shrink-0 text-[10px] text-zinc-600">
                      {repository.language ?? "Other"}
                    </span>
                  </span>
                  <Suspense
                    fallback={
                      <span className="shrink-0 font-mono text-[10px] text-zinc-600">
                        recently
                      </span>
                    }
                  >
                    <RelativeUpdatedDate date={repository.pushed_at} />
                  </Suspense>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}