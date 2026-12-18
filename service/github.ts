export type Platform =
  | "windows"
  | "macos"
  | "linux"
  | "android"
  | "ios"
  | "web";

export type GithubRelease = {
  tagName: string;
  name: string;
  body: string;
  htmlUrl: string;
  publishedAt: string | null;
};

export type ProjectPreviewMedia = {
  kind: "video" | "image";
  url: string;
};

export type GithubRepo = {
  id: number;
  name: string;
  full_name: string;
  default_branch: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  topics: string[];
  latestRelease: GithubRelease | null;
  platforms: Platform[];
  preview: ProjectPreviewMedia | null;
};

export type GithubProfile = {
  avatar_url: string;
};

export type GithubData = {
  repos: GithubRepo[];
  profile: GithubProfile;
  forbiddenTopics: string[];
};

let cache: GithubData | null = null;
let lastFetch = 0;

const CACHE_TTL = 1000 * 60 * 15;
const GITHUB_API_URL = (process.env.GITHUB_API_URL ?? "").replace(/\/+$/, "");

const PREVIEW_CANDIDATES: Array<{
  filename: string;
  kind: ProjectPreviewMedia["kind"];
}> = [
  { filename: "preview.webm", kind: "video" },
  { filename: "preview.mp4", kind: "video" },
  { filename: "preview.webp", kind: "image" },
  { filename: "preview.png", kind: "image" },
  { filename: "preview.jpg", kind: "image" },
  { filename: "preview.jpeg", kind: "image" },
  { filename: "preview.gif", kind: "image" },
];

const parseForbiddenTopics = (): string[] => {
  const value = process.env.FORBIDDEN_TOPICS;

  if (!value) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(value);

    if (Array.isArray(parsed)) {
      return parsed.filter(
        (topic): topic is string => typeof topic === "string" && Boolean(topic),
      );
    }
  } catch {
    // Fallback to CSV below.
  }

  return value
    .split(",")
    .map((topic) => topic.trim())
    .filter(Boolean);
};

function normalizeExternalUrl(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return null;
  return `https://${trimmed}`;
}

export function detectPlatforms(
  assetNames: string[],
  homepage: string | null,
): Platform[] {
  const found = new Set<Platform>();

  if (homepage) {
    found.add("web");
  }

  for (const name of assetNames) {
    const lower = name.toLowerCase();

    if (
      lower.endsWith(".exe") ||
      lower.endsWith(".msi") ||
      lower.endsWith(".msix") ||
      lower.endsWith(".msixbundle") ||
      lower.endsWith(".appx")
    ) {
      found.add("windows");
    } else if (
      lower.endsWith(".dmg") ||
      lower.endsWith(".pkg") ||
      lower.endsWith(".app") ||
      lower.endsWith(".app.zip") ||
      lower.endsWith(".app.tar.gz")
    ) {
      found.add("macos");
    } else if (
      lower.endsWith(".appimage") ||
      lower.endsWith(".deb") ||
      lower.endsWith(".rpm") ||
      lower.endsWith(".flatpak") ||
      lower.endsWith(".snap") ||
      lower.endsWith(".pkg.tar.zst") ||
      lower.endsWith(".tar.xz")
    ) {
      found.add("linux");
    } else if (lower.endsWith(".apk") || lower.endsWith(".aab")) {
      found.add("android");
    } else if (lower.endsWith(".ipa")) {
      found.add("ios");
    } else if (lower.endsWith(".zip") || lower.endsWith(".tar.gz")) {
      if (lower.includes("win")) found.add("windows");
      if (lower.includes("mac") || lower.includes("darwin") || lower.includes("osx")) {
        found.add("macos");
      }
      if (lower.includes("linux")) found.add("linux");
    }
  }

  const order: Platform[] = ["web", "linux", "windows", "macos", "android", "ios"];
  return order.filter((p) => found.has(p));
}

async function fetchLatestRelease(
  fullName: string,
  headers: HeadersInit,
): Promise<{ release: GithubRelease; assetNames: string[] } | null> {
  if (!fullName) return null;

  try {
    const res = await fetch(
      `https://api.github.com/repos/${fullName}/releases/latest`,
      { headers },
    );

    if (!res.ok) return null;

    const json: unknown = await res.json();
    if (typeof json !== "object" || json === null) return null;

    const data = json as Record<string, unknown>;
    const rawAssets = Array.isArray(data.assets) ? data.assets : [];

    const assetNames = rawAssets
      .filter(
        (item): item is Record<string, unknown> =>
          typeof item === "object" && item !== null,
      )
      .map((item) => String(item.name ?? ""))
      .filter(Boolean);

    return {
      release: {
        tagName: String(data.tag_name ?? ""),
        name: String(data.name ?? data.tag_name ?? ""),
        body: typeof data.body === "string" ? data.body : "",
        htmlUrl: String(data.html_url ?? ""),
        publishedAt:
          typeof data.published_at === "string" ? data.published_at : null,
      },
      assetNames,
    };
  } catch {
    return null;
  }
}

async function fetchRepoPreview(
  fullName: string,
  defaultBranch: string,
  headers: HeadersInit,
): Promise<ProjectPreviewMedia | null> {
  if (!fullName) return null;

  try {
    const res = await fetch(
      `https://api.github.com/repos/${fullName}/contents/.portfolio`,
      { headers },
    );

    if (!res.ok) return null;

    const json: unknown = await res.json();
    if (!Array.isArray(json)) return null;

    const files = new Map<string, string>();
    for (const item of json) {
      if (typeof item !== "object" || item === null) continue;
      const entry = item as Record<string, unknown>;
      if (entry.type !== "file" || typeof entry.name !== "string") continue;
      const downloadUrl =
        typeof entry.download_url === "string" && entry.download_url
          ? entry.download_url
          : `https://raw.githubusercontent.com/${fullName}/${defaultBranch}/.portfolio/${encodeURIComponent(entry.name)}`;
      files.set(entry.name.toLowerCase(), downloadUrl);
    }

    for (const candidate of PREVIEW_CANDIDATES) {
      const url = files.get(candidate.filename);
      if (url) {
        return { kind: candidate.kind, url };
      }
    }

    return null;
  } catch {
    return null;
  }
}

function getFallbackData(forbiddenTopics: string[]): GithubData {
  return (
    cache ?? {
      repos: [],
      profile: { avatar_url: "/logo512.png" },
      forbiddenTopics,
    }
  );
}

export async function getGithubData(): Promise<GithubData> {
  const now = Date.now();
  const forbiddenTopics = parseForbiddenTopics();

  if (cache && now - lastFetch < CACHE_TTL) {
    return {
      ...cache,
      forbiddenTopics,
    };
  }

  if (!GITHUB_API_URL) {
    return getFallbackData(forbiddenTopics);
  }

  const token = process.env.GITHUB_TOKEN;
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const [reposRes, profileRes] = await Promise.all([
      fetch(`${GITHUB_API_URL}/repos?per_page=100&sort=updated`, { headers }),
      fetch(GITHUB_API_URL, { headers }),
    ]);

    if (!reposRes.ok || !profileRes.ok) {
      return getFallbackData(forbiddenTopics);
    }

    const reposJson: unknown = await reposRes.json();
    const profileJson: Partial<GithubProfile> = await profileRes.json();

    const baseRepos = Array.isArray(reposJson)
      ? reposJson
          .filter(
            (item): item is Record<string, unknown> =>
              typeof item === "object" && item !== null,
          )
          .map((item) => ({
            id: Number(item.id ?? 0),
            name: String(item.name ?? ""),
            full_name: String(item.full_name ?? ""),
            default_branch: String(item.default_branch ?? "main"),
            html_url: String(item.html_url ?? ""),
            homepage: normalizeExternalUrl(item.homepage),
            description:
              typeof item.description === "string" && item.description.trim()
                ? item.description.trim()
                : null,
            language: typeof item.language === "string" ? item.language : null,
            stargazers_count: Number(item.stargazers_count ?? 0),
            updated_at: String(item.updated_at ?? ""),
            topics: Array.isArray(item.topics)
              ? item.topics.filter((t): t is string => typeof t === "string")
              : [],
          }))
      : [];

    // Enrich only visible repos (saves API quota)
    const enrichedRepos: GithubRepo[] = await Promise.all(
      baseRepos.map(async (repo) => {
        const isHidden =
          !repo.name ||
          repo.topics.some((topic) => forbiddenTopics.includes(topic));

        if (isHidden) {
          return {
            ...repo,
            latestRelease: null,
            platforms: [],
            preview: null,
          };
        }

        const [releaseInfo, preview] = await Promise.all([
          fetchLatestRelease(repo.full_name, headers),
          fetchRepoPreview(repo.full_name, repo.default_branch, headers),
        ]);

        const platforms = detectPlatforms(
          releaseInfo?.assetNames ?? [],
          repo.homepage,
        );

        return {
          ...repo,
          latestRelease: releaseInfo?.release ?? null,
          platforms,
          preview,
        };
      }),
    );

    const data: GithubData = {
      repos: enrichedRepos,
      profile: {
        avatar_url: profileJson.avatar_url ?? "/logo512.png",
      },
      forbiddenTopics,
    };

    cache = data;
    lastFetch = now;

    return data;
  } catch {
    return getFallbackData(forbiddenTopics);
  }
}
