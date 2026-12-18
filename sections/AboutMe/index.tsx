import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import TerminalChip from "../../components/TerminalChip";
import { SocialIcon, type SocialKey } from "../../components/SocialIcons";
import type { PublicLinks } from "../../data/publicLinks";
import type { GithubProfile } from "../../service/github";

type DelayStyle = CSSProperties & { "--delay"?: string };

type AboutMeProps = {
  yearsExperience: number;
  command: string;
  profile: GithubProfile;
  publicLinks: PublicLinks;
};

export default function AboutMe({
  yearsExperience,
  command,
  profile,
  publicLinks,
}: AboutMeProps) {
  const years = Math.max(1, yearsExperience);
  const avatarSrc = profile.avatar_url || "/logo512.png";

  const socialItems: Array<{ key: SocialKey; label: string; href: string }> = [
    { key: "github" as const, label: "GitHub", href: publicLinks.github },
    { key: "linkedin" as const, label: "LinkedIn", href: publicLinks.linkedin },
    { key: "instagram" as const, label: "Instagram", href: publicLinks.instagram },
  ].filter((item): item is { key: SocialKey; label: string; href: string } =>
    Boolean(item.href),
  );

  return (
    <section
      id="Section-A"
      className="relative overflow-hidden px-5 pt-28 pb-10 sm:px-6 md:pt-40 md:pb-16"
    >
      {/* Single subtle ambient radial glow */}
      <div
        aria-hidden="true"
        className="ambient-drift pointer-events-none absolute -top-72 left-1/2 h-[680px] w-[960px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--ambient-glow) 0%, transparent 68%)",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        {/* Left / Main copy */}
        <div className="flex flex-col items-start gap-5">
          {/* Mobile compact profile strip */}
          <div
            style={{ "--delay": "40ms" } as DelayStyle}
            className="hero-reveal-fade flex items-center gap-3 lg:hidden"
          >
            <div className="relative h-[50px] w-[50px] shrink-0 overflow-hidden rounded-2xl border border-(--border-strong) bg-(--bg-surface)">
              <Image
                src={avatarSrc}
                alt="Foto de perfil de Leony Leal"
                fill
                sizes="50px"
                unoptimized
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-(--text-primary)">
                <span className="h-[7px] w-[7px] rounded-full bg-emerald-500" />
                Desenvolvedor Fullstack &amp; DevOps
              </span>
              <span className="text-xs font-medium text-(--text-secondary)">
                Brasília, BR · Disponível para projetos
              </span>
            </div>
          </div>

          {/* Desktop status pill */}
          <div
            style={{ "--delay": "40ms" } as DelayStyle}
            className="hero-reveal-fade hidden items-center gap-2 rounded-full border border-(--border-subtle) bg-(--bg-surface) px-3.5 py-1.5 text-xs font-semibold text-(--text-primary) lg:inline-flex"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Desenvolvedor Fullstack &amp; DevOps · Brasília, BR
          </div>

          <h1
            style={{ "--delay": "100ms" } as DelayStyle}
            className="hero-reveal-line m-0 font-display text-[42px] leading-[1.04] font-extrabold tracking-[-0.025em] text-(--text-primary) sm:text-[58px] lg:text-[72px]"
          >
            Leony Leal
          </h1>

          <p
            style={{ "--delay": "180ms" } as DelayStyle}
            className="hero-reveal-fade m-0 max-w-[610px] text-sm leading-[1.6] text-(--text-secondary) sm:text-base sm:leading-[1.65]"
          >
            Desenvolvo e mantenho sistemas web em produção há {years} anos,
            atuando entre back-end, front-end, banco de dados e infraestrutura.
            Utilizo tecnologias como .NET, React, Next.js, TypeScript, SQL
            Server e Docker, além de práticas de CI/CD, adaptando-me a
            diferentes linguagens e ferramentas a partir de uma base técnica
            sólida.
          </p>

          {/* Mobile inline terminal chip */}
          <div
            style={{ "--delay": "240ms" } as DelayStyle}
            className="hero-reveal-fade lg:hidden"
          >
            <TerminalChip
              initialCommand={command}
              className="px-3 py-1.5 text-[11px]"
            />
          </div>

          {/* CTAs */}
          <div
            style={{ "--delay": "260ms" } as DelayStyle}
            className="hero-reveal-fade mt-1 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:gap-3.5"
          >
            <a
              href="#Section-D"
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-(--accent-primary) px-6 text-[15px] font-bold text-(--text-on-accent) no-underline transition duration-150 hover:bg-(--accent-primary-hover) active:scale-[0.98] sm:h-[50px] sm:w-auto"
            >
              Explorar projetos ↓
            </a>
            <Link
              href="/curriculo"
              className="inline-flex h-[46px] w-full items-center justify-center rounded-full border border-(--border-subtle) bg-(--bg-surface) px-6 text-[15px] font-semibold text-(--text-primary) no-underline transition duration-150 hover:border-(--border-strong) hover:bg-(--bg-elevated) active:scale-[0.98] sm:h-[50px] sm:w-auto"
            >
              Ver currículo
            </Link>
          </div>

          {/* Social links */}
          {socialItems.length > 0 && (
            <div
              style={{ "--delay": "320ms" } as DelayStyle}
              className="hero-reveal-fade mt-1 flex flex-wrap items-center gap-2.5 sm:gap-3"
            >
              {socialItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-(--border-subtle) bg-(--bg-surface) px-3.5 text-[13px] font-semibold text-(--text-secondary) no-underline transition duration-150 hover:border-(--border-strong) hover:bg-(--bg-elevated) hover:text-(--text-primary) active:scale-[0.97]"
                >
                  <SocialIcon name={item.key} className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-[11px] opacity-65">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Desktop right avatar squircle + terminal chip */}
        <div
          style={{ "--delay": "200ms" } as DelayStyle}
          className="hero-reveal-fade hidden flex-col items-center justify-center gap-5 lg:flex"
        >
          <div className="relative h-[280px] w-[280px] overflow-hidden rounded-[48px] border border-(--border-strong) bg-(--bg-surface) shadow-(--shadow-card) transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]">
            <Image
              src={avatarSrc}
              alt="Foto de perfil de Leony Leal"
              fill
              sizes="280px"
              unoptimized
              className="object-cover"
              priority
            />
          </div>
          <TerminalChip
            initialCommand={command}
            className="px-4 py-1.5 text-xs"
          />
        </div>
      </div>
    </section>
  );
}
