import { useState, type CSSProperties, type PointerEvent } from "react";
import ScrollReveal from "../../components/ScrollReveal";

type SpotStyle = CSSProperties & { "--spot-color"?: string };

function handleSpotMove(event: PointerEvent<HTMLButtonElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  event.currentTarget.style.setProperty("--spot-opacity", "1");
}

function handleSpotLeave(event: PointerEvent<HTMLButtonElement>) {
  event.currentTarget.style.setProperty("--spot-opacity", "0");
}

type SkillId = "back" | "dados" | "front" | "infra";

type Skill = {
  id: SkillId;
  title: string;
  shortTitle: string;
  summary: string;
  paragraphs: [string, string];
  glow: string;
};

const SKILLS: Skill[] = [
  {
    id: "back",
    title: "Back-end",
    shortTitle: "Back-end",
    summary:
      "Desenvolvimento de APIs, autenticação e regras de negócio com foco em segurança, desempenho e manutenibilidade.",
    paragraphs: [
      "Atuo na construção de APIs e regras de negócio priorizando segurança, desempenho e clareza arquitetural, evitando acoplamento excessivo conforme a aplicação cresce.",
      "Trabalho principalmente com .NET e Entity Framework no ciclo completo da API: autenticação e autorização (JWT e cookies), validação e proteção dos dados trafegados, integração com serviços externos e otimização de consultas e respostas.",
    ],
    glow: "rgba(244, 63, 94, 0.28)",
  },
  {
    id: "dados",
    title: "Dados e Consistência",
    shortTitle: "Dados e Consistência",
    summary:
      "Modelagem relacional, otimização de consultas e automações voltadas à integridade dos dados.",
    paragraphs: [
      "Atuo na definição e manutenção de bancos relacionais com atenção à integridade referencial, concorrência e tempo de resposta, reduzindo inconsistências diretamente na base de dados.",
      "Trabalho principalmente com SQL Server — tanto modelando a partir do banco (DB First) quanto integrando via ORM —, aplicando transações para garantir operações seguras, rotinas no próprio banco (procedures e triggers) para automatizar regras críticas e otimização de consultas pesadas.",
    ],
    glow: "rgba(16, 185, 129, 0.28)",
  },
  {
    id: "front",
    title: "Front-end",
    shortTitle: "Front-end",
    summary:
      "Construção de interfaces acessíveis e bem estruturadas, priorizando usabilidade e manutenção.",
    paragraphs: [
      "Atuo na construção de interfaces web buscando equilíbrio entre experiência de uso, desempenho de renderização e organização arquitetural, reduzindo retrabalho com componentes reutilizáveis e tipagem forte.",
      "Utilizo principalmente React, Next.js e TypeScript, estruturando estado da aplicação, consumo e cache de APIs, estilização consistente (como Tailwind CSS) e validação rigorosa nos fluxos de formulário.",
    ],
    glow: "rgba(59, 130, 246, 0.28)",
  },
  {
    id: "infra",
    title: "Infra e DevOps",
    shortTitle: "Infra e DevOps",
    summary:
      "Configuração de servidores, orquestração de containers e práticas de CI/CD para operação contínua.",
    paragraphs: [
      "Responsável pela padronização de ambientes, proxy reverso e automação de entregas, aplicando práticas de CI/CD para aumentar a confiabilidade e a rastreabilidade de cada publicação.",
      "Minha experiência envolve containers (Docker, Docker Swarm, Dockerfile e Docker Compose), proxy reverso (Traefik e Nginx), servidores Linux/Windows (IIS), pipelines em GitLab CI/CD, GitHub Actions e Jenkins, além de estudos aplicados em AWS (EC2, S3 e SQS).",
    ],
    glow: "rgba(168, 85, 247, 0.28)",
  },
];

function SkillIcon({ id, className = "h-4 w-4" }: { id: SkillId; className?: string }) {
  switch (id) {
    case "back":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2" y="3" width="20" height="7" rx="2" />
          <rect x="2" y="14" width="20" height="7" rx="2" />
          <line x1="6" y1="6.5" x2="6.01" y2="6.5" />
          <line x1="6" y1="17.5" x2="6.01" y2="17.5" />
        </svg>
      );
    case "dados":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      );
    case "front":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="9" y1="9" x2="9" y2="20" />
        </svg>
      );
    case "infra":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      );
  }
}

export default function Skills() {
  const [activeId, setActiveId] = useState<SkillId | null>(null);

  const toggleSkill = (id: SkillId) => {
    setActiveId((current) => (current === id ? null : id));
  };

  return (
    <section id="Section-C" className="mt-20 px-5 sm:mt-28 sm:px-6">
      <ScrollReveal className="mx-auto max-w-[1180px]">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="m-0 font-display text-[28px] font-extrabold tracking-tight text-(--text-primary) sm:text-[38px]">
            Skills
          </h2>
          <span className="text-xs font-medium text-(--text-secondary) sm:text-[13px]">
            {activeId ? "Clique novamente para fechar" : "Clique para expandir"}
          </span>
        </div>

        {/* Desktop: Hyprland-style horizontal tiling */}
        <div className="mt-7 hidden h-[304px] gap-4 lg:flex">
          {SKILLS.map((skill) => {
            const isActive = activeId === skill.id;
            const hasAnyActive = activeId !== null;
            const isCollapsedStrip = hasAnyActive && !isActive;

            return (
              <button
                key={skill.id}
                type="button"
                aria-expanded={isActive}
                onClick={() => toggleSkill(skill.id)}
                onPointerMove={handleSpotMove}
                onPointerLeave={handleSpotLeave}
                style={{ "--spot-color": skill.glow } as SpotStyle}
                className={`spotlight-card group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] border p-7 text-left transition-[flex,border-color,background-color] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "flex-[3.4] border-(--accent-primary) bg-(--bg-surface) shadow-(--shadow-card)"
                    : isCollapsedStrip
                      ? "flex-[0.65] items-center justify-center border-(--border-subtle) bg-(--bg-surface) px-4 text-center hover:border-(--border-strong) hover:bg-(--bg-elevated)"
                      : "flex-1 border-(--border-subtle) bg-(--bg-surface) hover:border-(--border-strong) hover:bg-(--bg-elevated)"
                }`}
              >
                {/* Subtle corner glow */}
                {!isCollapsedStrip && (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-12 -bottom-12 h-48 w-48 rounded-full transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-65 group-hover:opacity-100"
                    }`}
                    style={{
                      background: `radial-gradient(circle, ${skill.glow} 0%, transparent 70%)`,
                    }}
                  />
                )}

                {isCollapsedStrip ? (
                  <span className="font-display text-sm leading-snug font-bold text-(--text-primary)">
                    {skill.shortTitle}
                  </span>
                ) : (
                  <>
                    <div className="relative z-10 w-full">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-(--border-subtle) bg-(--bg-canvas) text-(--accent-link)">
                            <SkillIcon id={skill.id} />
                          </span>
                          <h3 className="m-0 font-display text-[22px] leading-tight font-extrabold text-(--text-primary)">
                            {skill.title}
                          </h3>
                        </div>
                        {isActive && (
                          <span className="shrink-0 text-xs font-semibold text-(--accent-link)">
                            Fechar ×
                          </span>
                        )}
                      </div>

                      {isActive ? (
                        <div className="mt-4 max-w-[660px] space-y-3 text-[15px] leading-[1.6] text-(--text-secondary)">
                          <p className="m-0">{skill.paragraphs[0]}</p>
                          <p className="m-0">{skill.paragraphs[1]}</p>
                        </div>
                      ) : (
                        <p className="m-0 mt-3 text-sm leading-relaxed text-(--text-secondary)">
                          {skill.summary}
                        </p>
                      )}
                    </div>

                    {!isActive && (
                      <span className="relative z-10 text-xs font-semibold text-(--accent-link)">
                        Expandir →
                      </span>
                    )}
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile / Tablet: vertical accordion */}
        <div className="mt-5 flex flex-col gap-3 lg:hidden">
          {SKILLS.map((skill) => {
            const isActive = activeId === skill.id;

            return (
              <div
                key={skill.id}
                className={`overflow-hidden rounded-[20px] border bg-(--bg-surface) transition-colors duration-200 ${
                  isActive
                    ? "border-(--accent-primary)"
                    : "border-(--border-subtle)"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => toggleSkill(skill.id)}
                  className="flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="inline-flex items-center gap-3 font-display text-[17px] font-bold text-(--text-primary)">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-(--border-subtle) bg-(--bg-canvas) text-(--accent-link)">
                      <SkillIcon id={skill.id} className="h-3.5 w-3.5" />
                    </span>
                    {skill.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-xl leading-none font-medium text-(--accent-link)"
                  >
                    {isActive ? "×" : "+"}
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-3 px-5 pb-5 text-sm leading-[1.6] text-(--text-secondary)">
                      <p className="m-0">{skill.paragraphs[0]}</p>
                      <p className="m-0">{skill.paragraphs[1]}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
