import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import type { PublicLinks } from "../../data/publicLinks";
import type { ThemeName } from "../../styles/theme";
import Logo from "../Logo";
import { SocialIcon, type SocialKey } from "../SocialIcons";
import ThemeToggle from "../ThemeToggle";

type NavbarProps = {
  theme: ThemeName;
  onChangeTheme: (next?: ThemeName, event?: MouseEvent<HTMLElement>) => void;
  onOpenContact: () => void;
  publicLinks?: PublicLinks;
};

const navItems = [
  { index: "01", label: "Sobre", href: "/#Section-A" },
  { index: "02", label: "Projetos", href: "/#Section-D" },
  { index: "03", label: "Skills", href: "/#Section-C" },
  { index: "04", label: "Currículo", href: "/curriculo" },
] as const;

export default function Navbar({
  theme,
  onChangeTheme,
  onOpenContact,
  publicLinks,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const socialItems: Array<{ key: SocialKey; label: string; href: string }> = [
    { key: "github" as const, label: "GitHub", href: publicLinks?.github },
    { key: "linkedin" as const, label: "LinkedIn", href: publicLinks?.linkedin },
    { key: "instagram" as const, label: "Instagram", href: publicLinks?.instagram },
  ].filter((item): item is { key: SocialKey; label: string; href: string } =>
    Boolean(item.href),
  );

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-1000 flex justify-center px-5 sm:top-6 sm:px-6">
        <nav
          aria-label="Navegação principal"
          className="pointer-events-auto flex h-[54px] w-full max-w-[920px] items-center justify-between rounded-full border border-(--border-subtle) bg-(--bg-nav) pr-2.5 pl-3.5 shadow-(--shadow-nav) backdrop-blur-md sm:h-[60px] sm:pr-3 sm:pl-4"
        >
          <Logo size="sm" />

          {/* Desktop links */}
          <ul className="m-0 hidden list-none items-center gap-7 p-0 text-sm font-semibold text-(--text-secondary) md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="no-underline transition-colors duration-150 hover:text-(--text-primary)"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2.5 md:flex">
            <ThemeToggle
              theme={theme}
              onToggle={(event) => onChangeTheme(undefined, event)}
            />
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-(--cta-nav-bg) px-5 text-sm font-bold text-(--cta-nav-text) transition duration-150 hover:opacity-90 active:scale-[0.97]"
            >
              Vamos falar →
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full border border-(--border-subtle) bg-(--bg-surface) transition duration-150 hover:border-(--border-strong) active:scale-95 md:hidden"
          >
            <span className="h-[1.8px] w-4 rounded-full bg-(--text-primary)" />
            <span className="h-[1.8px] w-3 rounded-full bg-(--text-primary)" />
          </button>
        </nav>
      </header>

      {/* Mobile full-screen menu overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="overlay-menu-in fixed inset-0 z-1500 flex flex-col justify-between overflow-y-auto bg-(--bg-canvas) px-5 pt-4 pb-8 md:hidden"
        >
          <div
            aria-hidden="true"
            className="ambient-drift-corner pointer-events-none fixed -top-28 -right-24 h-80 w-80 rounded-full"
            style={{
              background:
                "radial-gradient(circle, var(--ambient-glow) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10">
            <div className="flex h-[54px] items-center justify-between rounded-full border border-(--border-subtle) bg-(--bg-nav) pr-2.5 pl-3.5 backdrop-blur-md">
              <Logo size="sm" onClick={() => setMenuOpen(false)} />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Fechar menu"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-(--border-subtle) bg-(--bg-surface) text-xl leading-none text-(--text-primary) transition active:scale-95"
              >
                ×
              </button>
            </div>

            <nav aria-label="Menu mobile" className="mt-8 flex flex-col">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex h-16 items-center justify-between border-b border-(--border-subtle) no-underline transition-colors hover:text-(--accent-link)"
                >
                  <span className="flex items-baseline gap-3.5">
                    <span className="font-mono text-xs font-medium text-(--accent-link)">
                      {item.index}
                    </span>
                    <span className="font-display text-[28px] font-bold tracking-tight text-(--text-primary)">
                      {item.label}
                    </span>
                  </span>
                  <span className="text-lg text-(--text-secondary)">→</span>
                </Link>
              ))}
            </nav>

            {/* 2-theme switcher: Dark / Light */}
            <div className="mt-8">
              <p className="m-0 font-mono text-[11px] font-semibold tracking-[0.06em] text-(--text-secondary) uppercase">
                Aparência
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={(event) => onChangeTheme("dark", event)}
                  aria-pressed={theme === "dark"}
                  className={`inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border text-sm font-semibold transition ${
                    theme === "dark"
                      ? "border-(--accent-primary) bg-(--bg-surface) text-(--text-primary)"
                      : "border-(--border-subtle) bg-(--bg-surface) text-(--text-secondary)"
                  }`}
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D4008F]" />
                  Escuro
                </button>
                <button
                  type="button"
                  onClick={(event) => onChangeTheme("light", event)}
                  aria-pressed={theme === "light"}
                  className={`inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border text-sm font-semibold transition ${
                    theme === "light"
                      ? "border-(--accent-primary) bg-(--bg-surface) text-(--text-primary)"
                      : "border-(--border-subtle) bg-(--bg-surface) text-(--text-secondary)"
                  }`}
                >
                  <span className="h-2.5 w-2.5 rounded-full border border-slate-400 bg-white" />
                  Claro
                </button>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-10 flex flex-col gap-5">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenContact();
              }}
              className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-(--accent-primary) text-[15px] font-bold text-(--text-on-accent) transition hover:bg-(--accent-primary-hover) active:scale-[0.98]"
            >
              Enviar contato →
            </button>

            {socialItems.length > 0 && (
              <div className="flex items-center justify-center gap-5 text-[13px] font-semibold text-(--text-secondary)">
                {socialItems.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 no-underline transition-colors hover:text-(--text-primary)"
                  >
                    <SocialIcon name={item.key} className="h-4 w-4" />
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
