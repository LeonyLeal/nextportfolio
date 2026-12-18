import type { GetServerSideProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { SocialIcon } from "../components/SocialIcons";
import ThemeToggle from "../components/ThemeToggle";
import { getPublicLinks, type PublicLinks } from "../data/publicLinks";
import { resume } from "../data/resume";
import type { SharedPageProps } from "./_app";

type CurriculoProps = SharedPageProps & {
  publicLinks: PublicLinks;
};

function Curriculo({
  publicLinks,
  theme,
  onChangeTheme,
  onOpenContact,
}: CurriculoProps) {
  const resumeLinks = resume.links
    .map((link) => ({
      key: link.key,
      label: link.label,
      href: publicLinks[link.key],
    }))
    .filter((link) => Boolean(link.href));

  return (
    <>
      <Head>
        <title>Currículo — {resume.name}</title>
        <meta
          name="description"
          content={`Currículo de ${resume.name}, ${resume.role}.`}
        />
      </Head>

      <main className="relative min-h-screen overflow-hidden px-5 pt-6 pb-20 sm:px-6 sm:pt-10">
        <div
          aria-hidden="true"
          className="ambient-drift-corner pointer-events-none absolute -top-44 right-0 h-[480px] w-[620px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, var(--ambient-glow) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1040px]">
          {/* Top action bar */}
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-full border border-(--border-subtle) bg-(--bg-surface) px-4 text-sm font-semibold text-(--text-primary) no-underline transition hover:border-(--border-strong) hover:bg-(--bg-elevated)"
            >
              <span className="sm:hidden">← Voltar</span>
              <span className="hidden sm:inline">← Voltar ao portfólio</span>
            </Link>

            <div className="flex items-center gap-2.5">
              <ThemeToggle
                theme={theme}
                onToggle={(event) => onChangeTheme(undefined, event)}
              />
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-(--cta-nav-bg) px-4 text-sm font-bold text-(--cta-nav-text) transition hover:opacity-90 active:scale-[0.98] sm:px-5"
              >
                Entrar em contato
              </button>
            </div>
          </div>

          {/* Header */}
          <header className="mt-10 flex flex-col justify-between gap-4 sm:mt-14 sm:flex-row sm:items-end">
            <div>
              <p className="m-0 font-mono text-[11px] font-semibold tracking-[0.06em] text-(--accent-link) uppercase sm:text-xs">
                Currículo · {resume.location}
              </p>
              <h1 className="m-0 mt-1.5 font-display text-[36px] leading-none font-extrabold tracking-[-0.025em] text-(--text-primary) sm:text-[52px]">
                {resume.name}
              </h1>
              <p className="m-0 mt-2 text-base font-semibold text-(--text-secondary) sm:text-xl">
                {resume.role}
              </p>
            </div>

            {resumeLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-2.5 text-sm font-semibold">
                {resumeLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-full border border-(--border-subtle) bg-(--bg-surface) px-3.5 text-(--accent-link) no-underline transition hover:border-(--border-strong) hover:bg-(--bg-elevated)"
                  >
                    <SocialIcon name={link.key} className="h-4 w-4" />
                    <span>{link.label}</span>
                    <span aria-hidden="true" className="text-xs opacity-70">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            )}
          </header>

          {/* 2-column Bento grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 lg:grid-cols-[1.85fr_1fr] lg:items-start lg:gap-6">
            {/* Left column */}
            <div className="flex flex-col gap-5">
              <section className="rounded-[24px] border border-(--border-subtle) bg-(--bg-surface) p-6 sm:p-8">
                <h2 className="m-0 font-display text-lg font-bold text-(--text-primary) sm:text-[22px]">
                  Resumo profissional
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-[1.65] text-(--text-secondary) sm:text-[15px]">
                  {resume.summary.map((paragraph) => (
                    <p key={paragraph} className="m-0">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>

              <section className="rounded-[24px] border border-(--border-subtle) bg-(--bg-surface) p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="m-0 font-display text-lg font-bold text-(--text-primary) sm:text-[22px]">
                    Experiência profissional
                  </h2>
                  <span className="inline-flex rounded-full border border-(--border-subtle) bg-(--bg-canvas) px-3 py-1 font-mono text-[11px] font-semibold text-(--accent-link)">
                    {resume.experience.period}
                  </span>
                </div>
                <p className="m-0 mt-2 text-sm font-bold text-(--text-primary) sm:text-base">
                  {resume.experience.title}, {resume.experience.company}
                </p>

                <div className="mt-5 space-y-5">
                  {resume.experience.groups.map((group) => (
                    <div key={group.title}>
                      <h3 className="m-0 font-mono text-xs font-semibold tracking-wide text-(--accent-link) uppercase">
                        {group.title}
                      </h3>
                      <ul className="m-0 mt-2 space-y-2 pl-4 text-sm leading-[1.6] text-(--text-secondary)">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section
                id="projetos"
                className="scroll-mt-24 rounded-[24px] border border-(--border-subtle) bg-(--bg-surface) p-6 sm:p-8"
              >
                <h2 className="m-0 font-display text-lg font-bold text-(--text-primary) sm:text-[22px]">
                  Projetos autorais &amp; P&amp;D
                </h2>

                <div className="mt-5 divide-y divide-(--border-subtle)">
                  {resume.projects.map((project, index) => (
                    <article
                      key={project.id}
                      id={project.id}
                      className={`scroll-mt-24 ${
                        index === 0
                          ? "pb-6"
                          : index === resume.projects.length - 1
                            ? "pt-6"
                            : "py-6"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="m-0 text-sm font-bold text-(--text-primary) sm:text-base">
                          {project.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3">
                          {project.links.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center text-xs font-semibold text-(--accent-link) no-underline transition-opacity hover:opacity-80"
                            >
                              {link.label} ↗
                            </a>
                          ))}
                          {project.context && (
                            <span className="inline-flex rounded-full border border-(--border-subtle) bg-(--bg-canvas) px-3 py-0.5 font-mono text-[11px] font-medium text-(--text-secondary)">
                              {project.context}
                            </span>
                          )}
                          {project.period && (
                            <span className="inline-flex rounded-full border border-(--border-subtle) bg-(--bg-canvas) px-3 py-0.5 font-mono text-[11px] font-semibold text-(--accent-link)">
                              {project.period}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="m-0 mt-2 text-sm leading-[1.6] text-(--text-secondary)">
                        {project.description}
                      </p>

                      {project.highlights.length > 0 && (
                        <ul className="m-0 mt-3.5 space-y-2.5 pl-4 text-sm leading-[1.6] text-(--text-secondary)">
                          {project.highlights.map((item) => (
                            <li key={item.label}>
                              <strong className="font-semibold text-(--text-primary)">
                                {item.label}:
                              </strong>{" "}
                              {item.text}
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            </div>

            {/* Right column */}
            <aside className="flex flex-col gap-5">
              <section className="rounded-[24px] border border-(--border-subtle) bg-(--bg-surface) p-6">
                <h2 className="m-0 font-display text-lg font-bold text-(--text-primary) sm:text-xl">
                  Competências
                </h2>
                <div className="mt-4 space-y-4">
                  {resume.skillGroups.map((group) => (
                    <div key={group.title}>
                      <h3 className="m-0 font-mono text-[11px] font-semibold tracking-wide text-(--accent-link) uppercase">
                        {group.title}
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex rounded-full border border-(--border-subtle) bg-(--bg-canvas) px-2.5 py-1 text-xs font-medium text-(--text-secondary)"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-[24px] border border-(--border-subtle) bg-(--bg-surface) p-6">
                <h2 className="m-0 font-display text-lg font-bold text-(--text-primary) sm:text-xl">
                  Formação
                </h2>
                <p className="m-0 mt-2.5 text-sm font-bold text-(--text-primary) sm:text-[15px]">
                  {resume.education.course}
                </p>
                <p className="m-0 mt-0.5 text-xs text-(--text-secondary) sm:text-[13px]">
                  {resume.education.institution}
                </p>
                <p className="m-0 mt-1 font-mono text-xs text-(--accent-link)">
                  {resume.education.period}
                </p>
              </section>

              <section className="rounded-[24px] border border-(--border-subtle) bg-(--bg-surface) p-6">
                <h2 className="m-0 font-display text-lg font-bold text-(--text-primary) sm:text-xl">
                  Cursos &amp; Treinamentos
                </h2>
                <div className="mt-3.5 space-y-4">
                  {resume.courses.map((course) =>
                    course.featured ? (
                      <div
                        key={course.title}
                        className="rounded-2xl border border-(--border-strong) bg-(--bg-canvas) p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold tracking-[0.06em] text-(--accent-link) uppercase">
                            {course.institution}
                          </span>
                          {course.status && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-(--border-subtle) bg-(--bg-surface) px-2.5 py-0.5 font-mono text-[10px] font-semibold text-(--text-primary)">
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-(--accent-link)"
                              />
                              {course.status}
                            </span>
                          )}
                        </div>
                        <p className="m-0 mt-1.5 text-sm font-bold text-(--text-primary) sm:text-[15px]">
                          {course.title}
                        </p>
                        <p className="m-0 mt-0.5 font-mono text-[11px] text-(--text-secondary)">
                          {[course.meta, course.period]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                        {course.description && (
                          <p className="m-0 mt-2.5 text-xs leading-[1.55] text-(--text-secondary) sm:text-[13px]">
                            {course.description}
                          </p>
                        )}
                        {course.currentFocus && (
                          <p className="m-0 mt-2 text-xs leading-[1.5] text-(--text-secondary)">
                            <strong className="font-semibold text-(--text-primary)">
                              Foco atual:
                            </strong>{" "}
                            {course.currentFocus}
                          </p>
                        )}
                        {course.syllabus && course.syllabus.length > 0 && (
                          <details className="mt-3 border-t border-(--border-subtle) pt-2.5">
                            <summary className="cursor-pointer font-mono text-[11px] font-semibold text-(--accent-link) select-none hover:opacity-80">
                              Ver ementa prevista
                            </summary>
                            <ul className="m-0 mt-2 space-y-1.5 pl-4 text-xs leading-[1.45] text-(--text-secondary)">
                              {course.syllabus.map((topic) => (
                                <li key={topic}>{topic}</li>
                              ))}
                            </ul>
                          </details>
                        )}
                      </div>
                    ) : (
                      <div key={course.title} className="px-1">
                        <p className="m-0 text-sm font-bold text-(--text-primary) sm:text-[15px]">
                          {course.title}
                        </p>
                        <p className="m-0 mt-0.5 text-xs text-(--text-secondary) sm:text-[13px]">
                          {course.institution} · {course.period}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </section>

              <section className="rounded-[24px] border border-(--border-subtle) bg-(--bg-surface) p-6">
                <h2 className="m-0 font-display text-lg font-bold text-(--text-primary) sm:text-xl">
                  Idiomas
                </h2>
                <p className="m-0 mt-2 text-sm text-(--text-secondary)">
                  {resume.languages.join(" · ")}
                </p>
              </section>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}

Curriculo.hideNavbar = true;

export default Curriculo;

export const getServerSideProps: GetServerSideProps<
  Omit<CurriculoProps, keyof SharedPageProps>
> = async () => ({
  props: {
    publicLinks: getPublicLinks(),
  },
});
