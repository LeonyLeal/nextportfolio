import { Fragment, useEffect, type ReactNode } from "react";
import type { GithubRelease } from "../../service/github";

type PatchNotesModalProps = {
  projectTitle: string;
  release: GithubRelease | null;
  onClose: () => void;
};

function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function renderInline(text: string): ReactNode[] {
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  const parts = text.split(pattern);

  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold text-(--text-primary)">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded-md border border-(--border-subtle) bg-(--bg-canvas) px-1.5 py-0.5 font-mono text-[12px] text-(--accent-link)"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function renderMarkdown(body: string): ReactNode[] {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (key: string) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul
        key={key}
        className="m-0 space-y-2 pl-5 text-sm leading-[1.6] text-(--text-secondary)"
      >
        {listItems.map((item, idx) => (
          <li key={idx}>{renderInline(item)}</li>
        ))}
      </ul>,
    );
    listItems = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();

    if (!line) {
      flushList(`list-${index}`);
      return;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      listItems.push(line.slice(2).trim());
      return;
    }

    flushList(`list-${index}`);

    const headingMatch = /^(#{1,3})\s+(.+)$/.exec(line);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = headingMatch[2].trim();
      blocks.push(
        <h3
          key={`h-${index}`}
          className={`m-0 pt-2 font-display font-bold text-(--text-primary) ${
            level === 1 ? "text-xl" : level === 2 ? "text-lg" : "text-base"
          }`}
        >
          {renderInline(content)}
        </h3>,
      );
      return;
    }

    blocks.push(
      <p
        key={`p-${index}`}
        className="m-0 text-sm leading-[1.65] text-(--text-secondary)"
      >
        {renderInline(line)}
      </p>,
    );
  });

  flushList("list-end");
  return blocks;
}

export default function PatchNotesModal({
  projectTitle,
  release,
  onClose,
}: PatchNotesModalProps) {
  useEffect(() => {
    if (!release) return;

    const { body, documentElement } = document;
    const prevBody = body.style.overflow;
    const prevHtml = documentElement.style.overflow;
    body.style.overflow = "hidden";
    documentElement.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      body.style.overflow = prevBody;
      documentElement.style.overflow = prevHtml;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [release, onClose]);

  if (!release) return null;

  const publishedDate = formatDate(release.publishedAt);
  const contentBlocks = release.body.trim()
    ? renderMarkdown(release.body)
    : [];

  return (
    <div
      className="overlay-backdrop-in fixed inset-0 z-2000 flex items-end justify-center overflow-hidden bg-black/65 backdrop-blur-xs sm:items-center sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <section
        className="overlay-sheet-in flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[28px] border border-(--border-subtle) bg-(--bg-surface) text-(--text-primary) shadow-2xl sm:max-h-[85dvh] sm:rounded-[28px]"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="patch-notes-title"
      >
        <div className="border-b border-(--border-subtle) px-6 pt-3.5 pb-5 sm:p-7 sm:pb-5">
          <div
            aria-hidden="true"
            className="mx-auto mb-3.5 h-1 w-11 rounded-full bg-(--border-strong) sm:hidden"
          />

          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-(--text-secondary) uppercase">
                  Patch notes · {projectTitle}
                </span>
                <span className="inline-flex items-center rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-500 dark:text-emerald-400">
                  {release.tagName}
                </span>
                {publishedDate && (
                  <span className="font-mono text-[11px] text-(--text-secondary)">
                    {publishedDate}
                  </span>
                )}
              </div>
              <h2
                id="patch-notes-title"
                className="m-0 mt-1.5 font-display text-xl font-extrabold tracking-tight text-(--text-primary) sm:text-2xl"
              >
                {release.name || release.tagName}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar patch notes"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--border-subtle) bg-(--bg-elevated) text-xl leading-none text-(--text-primary) transition hover:border-(--border-strong) active:scale-95"
            >
              &times;
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-3.5 overflow-y-auto overscroll-contain px-6 py-5 sm:px-7">
          {contentBlocks.length > 0 ? (
            contentBlocks
          ) : (
            <p className="m-0 text-sm text-(--text-secondary)">
              Nenhuma nota de lançamento informada nesta release.
            </p>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-(--border-subtle) px-6 py-4 sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full border border-(--border-subtle) bg-(--bg-canvas) px-5 text-sm font-semibold text-(--text-primary) transition hover:border-(--border-strong)"
          >
            Fechar
          </button>
          <a
            href={release.htmlUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center rounded-full bg-(--cta-nav-bg) px-5 text-sm font-bold text-(--cta-nav-text) no-underline transition hover:opacity-90"
          >
            Abrir no GitHub ↗
          </a>
        </div>
      </section>
    </div>
  );
}
