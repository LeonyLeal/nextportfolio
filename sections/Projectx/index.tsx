import Link from "next/link";
import { useState, type PointerEvent } from "react";
import PatchNotesModal from "../../components/PatchNotesModal";
import ScrollReveal from "../../components/ScrollReveal";
import type { PublicLinks } from "../../data/publicLinks";
import { resume } from "../../data/resume";
import type {
  GithubRelease,
  GithubRepo,
  Platform,
  ProjectPreviewMedia,
} from "../../service/github";

function handleSpotMove(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  event.currentTarget.style.setProperty("--spot-opacity", "1");
}

function handleSpotLeave(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--spot-opacity", "0");
}

type ProjectsProps = {
  repos?: GithubRepo[];
  forbiddenTopics: string[];
  publicLinks: PublicLinks;
};

type RepoMeta = {
  title?: string;
  preview: "geco" | "auth" | "nixos" | "default";
  order: number;
};

const REPO_META: Record<string, RepoMeta> = {
  "geco-releases": {
    title: "Geco",
    preview: "geco",
    order: 0,
  },
  "auth-app-monilith": {
    title: "Auth App",
    preview: "auth",
    order: 1,
  },
  "nixos-config": {
    title: "NixOS — Z30N",
    preview: "nixos",
    order: 2,
  },
};

function isReleaseOnlyRepo(repo: GithubRepo): boolean {
  return (
    repo.name.toLowerCase().endsWith("-releases") ||
    repo.topics.includes("releases-only")
  );
}

const PLATFORM_LABELS: Record<Platform, string> = {
  web: "Web",
  linux: "Linux",
  windows: "Windows",
  macos: "macOS",
  android: "Android",
  ios: "iOS",
};

function formatRepoTitle(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function PlatformIcon({ platform }: { platform: Platform }) {
  const label = PLATFORM_LABELS[platform];

  const icon = (() => {
    switch (platform) {
      case "windows":
        return (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
            <path d="M3 5.55 10.35 4.5v7.05H3V5.55Zm8.35-1.2L21 3v8.55h-9.65V4.35ZM3 12.45h7.35v7.05L3 18.45v-6Zm8.35 0H21V21l-9.65-1.35v-7.2Z" />
          </svg>
        );
      case "macos":
      case "ios":
        return (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
            <path d="M16.36 12.76c-.02-2.06 1.68-3.05 1.76-3.1-.96-1.4-2.45-1.59-2.98-1.61-1.27-.13-2.48.75-3.12.75-.65 0-1.64-.73-2.7-.71-1.39.02-2.67.81-3.39 2.05-1.45 2.51-.37 6.23 1.04 8.27.69 1 1.51 2.12 2.59 2.08 1.04-.04 1.43-.67 2.69-.67s1.61.67 2.7.65c1.12-.02 1.82-1.01 2.5-2.02.79-1.15 1.11-2.27 1.13-2.33-.02-.01-2.2-.84-2.22-3.36ZM14.3 6.66c.57-.7.96-1.66.85-2.63-.82.03-1.82.55-2.41 1.24-.52.61-.98 1.59-.86 2.54.92.07 1.85-.46 2.42-1.15Z" />
          </svg>
        );
      case "linux":
        return (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="4 17 10 11 4 5" />
            <line x1="12" y1="19" x2="20" y2="19" />
          </svg>
        );
      case "android":
        return (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
            <path d="M17.6 9.48 19.44 6.3a.38.38 0 0 0-.14-.52.38.38 0 0 0-.52.14l-1.86 3.22a11.3 11.3 0 0 0-9.84 0L5.22 5.92a.38.38 0 0 0-.52-.14.38.38 0 0 0-.14.52l1.84 3.18A10.67 10.67 0 0 0 1 18h22a10.67 10.67 0 0 0-5.4-8.52ZM7 14.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm10 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
          </svg>
        );
      case "web":
        return (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18" />
          </svg>
        );
    }
  })();

  return (
    <span
      title={label}
      aria-label={label}
      className="inline-flex items-center gap-1 rounded-full border border-(--border-subtle) bg-(--bg-canvas) px-2 py-0.5 font-mono text-[11px] text-(--text-secondary)"
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </span>
  );
}

function WireframePreview({
  variant,
  featured,
  label,
}: {
  variant: RepoMeta["preview"];
  featured?: boolean;
  label: string;
}) {
  if (variant === "geco") {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden ${
          featured ? "min-h-[200px] sm:min-h-[280px] lg:min-h-full" : "h-[160px]"
        }`}
        style={{
          background: "linear-gradient(135deg, #0f1e1a 0%, #18322c 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-52 w-72 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(16,185,129,0.24) 0%, transparent 70%)",
          }}
        />
        <div className="relative flex items-end justify-center px-6 py-8">
          <div className="h-[118px] w-[228px] rounded-xl border border-emerald-400/35 bg-[#071a13] p-2.5 sm:h-[168px] sm:w-[320px] sm:p-3.5">
            <div className="flex gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/60" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/30" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/30" />
            </div>
            <div className="mt-2.5 grid h-[calc(100%-16px)] grid-cols-[1fr_3fr] gap-2">
              <div className="rounded-md bg-[#0f2e22]" />
              <div className="grid grid-rows-[1fr_2fr] gap-2">
                <div className="rounded-md bg-[#113628]" />
                <div className="rounded-md bg-[#0e291f]" />
              </div>
            </div>
          </div>
          <div className="-ml-6 h-[112px] w-[68px] rounded-xl border border-emerald-400/45 bg-[#05130e] p-2 shadow-xl sm:-ml-8 sm:h-[152px] sm:w-[92px]">
            <div className="mx-auto h-1 w-6 rounded-full bg-emerald-400/35" />
            <div className="mt-2.5 flex flex-col gap-1.5">
              <div className="h-7 rounded bg-[#113628] sm:h-10" />
              <div className="h-4 rounded bg-[#0e291f] sm:h-6" />
              <div className="h-4 rounded bg-[#0e291f] sm:h-6" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "auth") {
    return (
      <div
        className="relative flex h-[156px] items-center justify-center overflow-hidden sm:h-[190px]"
        style={{
          background: "linear-gradient(135deg, #10172a 0%, #19274a 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-40 w-60 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(59,130,246,0.22) 0%, transparent 70%)",
          }}
        />
        <div className="relative h-[106px] w-[216px] rounded-xl border border-blue-400/30 bg-[#0a1122] p-3 sm:h-[126px] sm:w-[260px]">
          <div className="flex gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400/60" />
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400/30" />
          </div>
          <div className="mx-auto mt-4 flex w-3/4 flex-col gap-2">
            <div className="h-4 rounded bg-slate-800 sm:h-5" />
            <div className="h-4 rounded bg-slate-800 sm:h-5" />
            <div className="mx-auto mt-1 h-3.5 w-1/2 rounded-full bg-blue-500/70" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "nixos") {
    return (
      <div
        className="relative flex h-[156px] items-center justify-center overflow-hidden sm:h-[190px]"
        style={{
          background: "linear-gradient(135deg, #170d29 0%, #261547 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-40 w-60 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(168,85,247,0.24) 0%, transparent 70%)",
          }}
        />
        <div className="relative grid w-[274px] grid-cols-[1fr_1.08fr] gap-2.5 px-3 sm:w-[300px]">
          <div className="h-[96px] rounded-xl border border-purple-400/35 bg-[#0f081d] p-2.5 sm:h-[116px]">
            <div className="h-1.5 w-3/4 rounded bg-purple-400/30" />
            <div className="mt-3 h-1 w-2/3 rounded bg-purple-300/20" />
            <div className="mt-1.5 h-1 w-4/5 rounded bg-purple-300/15" />
            <div className="mt-1.5 h-1 w-1/2 rounded bg-purple-300/20" />
          </div>
          <div className="grid h-[96px] grid-rows-[1fr_1.8fr] gap-2 rounded-xl border border-purple-400/30 bg-[#0f081d] p-2.5 sm:h-[116px]">
            <div className="rounded-md bg-[#1f113b]" />
            <div className="rounded-md bg-[#180d2e]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-(--bg-elevated) ${
        featured ? "min-h-[200px] sm:min-h-[280px] lg:min-h-full" : "h-[156px] sm:h-[190px]"
      }`}
    >
      <span className="font-mono text-xs text-(--text-secondary)">{label}</span>
    </div>
  );
}

function ProjectPreview({
  media,
  variant,
  featured,
  label,
}: {
  media: ProjectPreviewMedia | null;
  variant: RepoMeta["preview"];
  featured?: boolean;
  label: string;
}) {
  const [failed, setFailed] = useState(false);

  if (media && !failed) {
    const heightClass = featured
      ? "h-[220px] sm:h-[300px] lg:h-full lg:min-h-[290px]"
      : "h-[168px] sm:h-[200px]";

    return (
      <div className={`relative w-full overflow-hidden bg-(--bg-elevated) ${heightClass}`}>
        {media.kind === "video" ? (
          <video
            src={media.url}
            autoPlay
            loop
            muted
            playsInline
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={media.url}
            alt={`Preview do projeto ${label}`}
            loading={featured ? "eager" : "lazy"}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        )}
        <span aria-hidden="true" className="preview-glare" />
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden">
      <div className="h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
        <WireframePreview variant={variant} featured={featured} label={label} />
      </div>
      <span aria-hidden="true" className="preview-glare" />
    </div>
  );
}

export default function Projectxs({
  repos = [],
  forbiddenTopics,
  publicLinks,
}: ProjectsProps) {
  const [activePatch, setActivePatch] = useState<{
    title: string;
    release: GithubRelease;
  } | null>(null);

  const visibleRepos = repos
    .filter(
      (repo) =>
        repo.name &&
        !repo.topics.some((topic) => forbiddenTopics.includes(topic)),
    )
    .sort((a, b) => {
      const orderA = REPO_META[a.name]?.order ?? 99;
      const orderB = REPO_META[b.name]?.order ?? 99;
      if (orderA !== orderB) return orderA - orderB;
      return b.updated_at.localeCompare(a.updated_at);
    });

  const [featuredRepo, ...otherRepos] = visibleRepos;
  const privateProjects = resume.projects.filter((project) => project.isPrivate);

  return (
    <section id="Section-D" className="mt-16 px-5 sm:mt-24 sm:px-6">
      <ScrollReveal className="mx-auto max-w-[1180px]">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="m-0 font-display text-[28px] font-extrabold tracking-tight text-(--text-primary) sm:text-[38px]">
            Projetos
          </h2>
          {publicLinks.github && (
            <a
              href={publicLinks.github}
              target="_blank"
              rel="noreferrer"
              className="text-[13px] font-semibold text-(--accent-link) no-underline transition-opacity hover:opacity-80 sm:text-sm"
            >
              Ver todos no GitHub →
            </a>
          )}
        </div>

        {visibleRepos.length === 0 ? (
          <div className="mt-7 flex flex-col items-center rounded-[28px] border border-(--border-subtle) bg-(--bg-surface) px-6 py-14 text-center">
            <p className="m-0 font-display text-xl font-bold text-(--text-primary)">
              Projetos públicos em curadoria
            </p>
            <p className="m-0 mt-2.5 max-w-xl text-sm leading-relaxed text-(--text-secondary) sm:text-base">
              Estou reorganizando quais repositórios entram aqui para manter esta
              área focada nos projetos que melhor representam meu trabalho atual.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {publicLinks.github && (
                <a
                  href={publicLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-(--border-strong) px-5 text-sm font-semibold text-(--text-primary) no-underline transition hover:bg-(--bg-elevated)"
                >
                  Ver GitHub
                </a>
              )}
              {publicLinks.linkedin && (
                <a
                  href={publicLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-(--accent-primary) px-5 text-sm font-semibold text-(--text-on-accent) no-underline transition hover:bg-(--accent-primary-hover)"
                >
                  Conversar no LinkedIn
                </a>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-5 sm:mt-8 sm:gap-6">
            {/* Featured repo (full width) */}
            {featuredRepo &&
              (() => {
                const meta = REPO_META[featuredRepo.name] ?? {
                  preview: "default" as const,
                  order: 99,
                };
                const title = meta.title ?? formatRepoTitle(featuredRepo.name);
                const liveUrl = featuredRepo.homepage;
                const version = featuredRepo.latestRelease?.tagName;
                const description =
                  featuredRepo.description ??
                  "Descrição ainda não cadastrada no repositório do GitHub.";
                const platforms = featuredRepo.platforms;

                return (
                  <article
                    key={featuredRepo.id}
                    id={`repo-${featuredRepo.name}`}
                    onPointerMove={handleSpotMove}
                    onPointerLeave={handleSpotLeave}
                    className="spotlight-card group grid grid-cols-1 overflow-hidden rounded-[28px] border border-(--border-subtle) bg-(--bg-surface) shadow-(--shadow-card) transition-colors hover:border-(--border-strong) lg:grid-cols-[1.1fr_1fr]"
                  >
                    <ProjectPreview
                      media={featuredRepo.preview}
                      variant={meta.preview}
                      featured
                      label={title}
                    />
                    <div className="relative z-10 flex flex-col justify-center gap-4 p-6 sm:p-10">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="m-0 font-display text-2xl font-extrabold tracking-tight text-(--text-primary) sm:text-[32px]">
                          {title}
                        </h3>
                        {version && (
                          <span className="inline-flex items-center rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                            {version}
                          </span>
                        )}
                        {featuredRepo.language && (
                          <span className="inline-flex items-center rounded-full border border-(--border-subtle) bg-(--bg-canvas) px-2.5 py-0.5 font-mono text-[11px] text-(--text-secondary)">
                            {featuredRepo.language}
                          </span>
                        )}
                      </div>

                      <p className="m-0 text-sm leading-relaxed text-(--text-secondary) sm:text-[15px]">
                        {description}
                      </p>

                      {platforms.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          {platforms.map((platform) => (
                            <PlatformIcon key={platform} platform={platform} />
                          ))}
                        </div>
                      )}

                      <div className="mt-1 flex flex-wrap items-center gap-2.5 sm:gap-3">
                        {liveUrl && (
                          <a
                            href={liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-10 items-center justify-center rounded-full bg-(--cta-nav-bg) px-5 text-sm font-bold text-(--cta-nav-text) no-underline transition hover:opacity-90 active:scale-[0.98]"
                          >
                            Acessar site ↗
                          </a>
                        )}
                        {featuredRepo.latestRelease && (
                          <button
                            type="button"
                            onClick={() =>
                              setActivePatch({
                                title,
                                release: featuredRepo.latestRelease!,
                              })
                            }
                            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full border border-(--border-subtle) bg-(--bg-canvas) px-4 text-sm font-semibold text-(--text-primary) transition hover:border-(--border-strong) hover:bg-(--bg-elevated) active:scale-[0.98]"
                          >
                            Patch notes
                          </button>
                        )}
                        <a
                          href={featuredRepo.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-10 items-center justify-center rounded-full border border-(--border-subtle) bg-(--bg-canvas) px-4 text-sm font-semibold text-(--text-primary) no-underline transition hover:border-(--border-strong) hover:bg-(--bg-elevated)"
                        >
                          {isReleaseOnlyRepo(featuredRepo)
                            ? "Ver releases ↗"
                            : "Código no GitHub ↗"}
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })()}

            {/* Secondary repos (asymmetric 7/5 Bento row on desktop) */}
            {otherRepos.length > 0 && (
              <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
                {otherRepos.map((repo, index) => {
                  const meta = REPO_META[repo.name] ?? {
                    preview: "default" as const,
                    order: 99,
                  };
                  const title = meta.title ?? formatRepoTitle(repo.name);
                  const version = repo.latestRelease?.tagName;
                  const description =
                    repo.description ??
                    "Descrição ainda não cadastrada no repositório do GitHub.";
                  const colSpan =
                    index % 2 === 0 ? "lg:col-span-7" : "lg:col-span-5";

                  return (
                    <article
                      key={repo.id}
                      id={`repo-${repo.name}`}
                      onPointerMove={handleSpotMove}
                      onPointerLeave={handleSpotLeave}
                      className={`spotlight-card group flex flex-col overflow-hidden rounded-[26px] border border-(--border-subtle) bg-(--bg-surface) shadow-(--shadow-card) transition-colors hover:border-(--border-strong) ${colSpan}`}
                    >
                      <ProjectPreview
                        media={repo.preview}
                        variant={meta.preview}
                        label={title}
                      />
                      <div className="relative z-10 flex flex-1 flex-col justify-between gap-4 p-6 sm:p-7">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="m-0 font-display text-xl font-extrabold tracking-tight text-(--text-primary) sm:text-2xl">
                                {title}
                              </h3>
                              {version && (
                                <span className="inline-flex items-center rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                                  {version}
                                </span>
                              )}
                            </div>
                            {repo.language && (
                              <span className="rounded-full border border-(--border-subtle) bg-(--bg-canvas) px-2.5 py-0.5 font-mono text-[11px] text-(--text-secondary)">
                                {repo.language}
                              </span>
                            )}
                          </div>
                          <p className="m-0 mt-2.5 text-sm leading-relaxed text-(--text-secondary)">
                            {description}
                          </p>
                          {repo.platforms.length > 0 && (
                            <div className="mt-3 flex flex-wrap items-center gap-1.5">
                              {repo.platforms.map((platform) => (
                                <PlatformIcon
                                  key={platform}
                                  platform={platform}
                                />
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                          {repo.homepage && (
                            <a
                              href={repo.homepage}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex w-fit items-center text-[13px] font-semibold text-(--accent-link) no-underline transition-opacity hover:opacity-80"
                            >
                              Acessar site ↗
                            </a>
                          )}
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noreferrer"
                            className={`inline-flex w-fit items-center text-[13px] font-semibold no-underline transition-colors ${
                              repo.homepage
                                ? "text-(--text-secondary) hover:text-(--text-primary)"
                                : "text-(--accent-link) hover:opacity-80"
                            }`}
                          >
                            {isReleaseOnlyRepo(repo)
                              ? "Ver releases ↗"
                              : "Código no GitHub ↗"}
                          </a>
                          {repo.latestRelease && (
                            <button
                              type="button"
                              onClick={() =>
                                setActivePatch({
                                  title,
                                  release: repo.latestRelease!,
                                })
                              }
                              className="inline-flex cursor-pointer items-center border-0 bg-transparent p-0 text-[13px] font-semibold text-(--text-secondary) transition-colors hover:text-(--text-primary)"
                            >
                              Patch notes
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Private / R&D featured projects (linked to resume details) */}
        {privateProjects.length > 0 && (
          <div className="mt-10 sm:mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="m-0 font-display text-lg font-bold tracking-tight text-(--text-primary) sm:text-xl">
                Projetos privados &amp; P&amp;D
              </h3>
              <span className="font-mono text-[11px] text-(--text-secondary)">
                Sem código público · detalhes no currículo
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3">
              {privateProjects.map((project) => (
                <article
                  key={project.id}
                  onPointerMove={handleSpotMove}
                  onPointerLeave={handleSpotLeave}
                  className="spotlight-card flex flex-col justify-between gap-4 overflow-hidden rounded-[22px] border border-(--border-subtle) bg-(--bg-surface) p-5 shadow-(--shadow-card) transition-colors hover:border-(--border-strong) sm:p-6"
                >
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-(--border-subtle) bg-(--bg-canvas) px-2.5 py-0.5 font-mono text-[10px] font-medium text-(--text-secondary)">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-2.5 w-2.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect x="4" y="11" width="16" height="10" rx="2" />
                          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                        </svg>
                        {project.context}
                      </span>
                      <span className="font-mono text-[10px] text-(--text-secondary)">
                        {project.period}
                      </span>
                    </div>

                    <h4 className="m-0 mt-3 font-display text-lg leading-snug font-extrabold tracking-tight text-(--text-primary)">
                      {project.shortTitle}
                    </h4>

                    <p className="m-0 mt-2 text-sm leading-relaxed text-(--text-secondary)">
                      {project.shortDescription}
                    </p>
                  </div>

                  <Link
                    href={`/curriculo#${project.id}`}
                    className="relative z-10 inline-flex w-fit items-center text-[13px] font-semibold text-(--accent-link) no-underline transition-opacity hover:opacity-80"
                  >
                    Ver detalhes no currículo →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}
      </ScrollReveal>

      <PatchNotesModal
        projectTitle={activePatch?.title ?? ""}
        release={activePatch?.release ?? null}
        onClose={() => setActivePatch(null)}
      />
    </section>
  );
}
