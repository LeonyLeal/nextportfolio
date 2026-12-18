import type { PointerEvent } from "react";
import packageJson from "../../package.json";
import ScrollReveal from "../../components/ScrollReveal";

const currentYear = new Date().getFullYear();
const appVersion = packageJson.version;

type FooterProps = {
  onOpenContact: () => void;
};

function handleSpotlightMove(event: PointerEvent<HTMLDivElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  event.currentTarget.style.setProperty("--spot-opacity", "1");
}

function handleSpotlightLeave(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.setProperty("--spot-opacity", "0");
}

export default function Footer({ onOpenContact }: FooterProps) {
  return (
    <footer className="relative mt-24 px-5 pb-12 sm:mt-28 sm:px-6">
      <div className="mx-auto max-w-[1180px]">
        <ScrollReveal>
          <div
            onPointerMove={handleSpotlightMove}
            onPointerLeave={handleSpotlightLeave}
            className="spotlight-card flex flex-col justify-between gap-6 overflow-hidden rounded-[28px] border border-(--border-subtle) bg-(--bg-surface) p-7 shadow-(--shadow-card) transition-colors hover:border-(--border-strong) sm:flex-row sm:items-center sm:rounded-[32px] sm:px-12 sm:py-12"
          >
            <div className="relative z-10 max-w-xl">
              <h2 className="m-0 font-display text-[26px] leading-[1.15] font-extrabold tracking-tight text-(--text-primary) sm:text-[38px]">
                Entre em contato
              </h2>
              <p className="m-0 mt-2.5 text-sm leading-relaxed text-(--text-secondary) sm:text-base">
                Aberto a oportunidades profissionais, projetos freelance e
                conversas técnicas.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenContact}
              className="relative z-10 inline-flex h-12 w-full shrink-0 cursor-pointer items-center justify-center rounded-full bg-(--cta-nav-bg) px-7 text-[15px] font-bold text-(--cta-nav-text) transition duration-150 hover:opacity-90 active:scale-[0.98] sm:h-[52px] sm:w-auto"
            >
              Enviar contato →
            </button>
          </div>
        </ScrollReveal>

        <p className="m-0 mt-10 text-center font-mono text-xs text-(--text-secondary) opacity-80">
          Leony Leal · Desenvolvedor Fullstack &amp; DevOps | v{appVersion} ·{" "}
          {currentYear}
        </p>
      </div>
    </footer>
  );
}
