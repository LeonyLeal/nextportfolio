import Head from "next/head";
import Link from "next/link";

function NotFound() {
  return (
    <>
      <Head>
        <title>404 — Página não encontrada</title>
      </Head>
      <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-(--bg-canvas) px-6 py-12 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, var(--ambient-glow) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 flex w-full max-w-2xl flex-col items-center">
          <p className="m-0 font-display text-[clamp(5rem,22vw,10rem)] leading-none font-extrabold text-(--text-primary)/12 select-none">
            404
          </p>
          <h1 className="m-0 -mt-3 font-display text-3xl leading-tight font-extrabold tracking-tight text-(--text-primary) sm:text-5xl">
            Essa página saiu do mapa.
          </h1>
          <p className="m-0 mt-4 max-w-xl text-sm leading-relaxed text-(--text-secondary) sm:text-base">
            O link pode ter mudado ou a rota não existe mais. Você pode voltar
            para o início e continuar navegando pelo portfólio.
          </p>
          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/"
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-(--accent-primary) px-6 text-[15px] font-bold text-(--text-on-accent) no-underline transition hover:bg-(--accent-primary-hover) sm:w-auto"
            >
              Voltar ao início
            </Link>
            <Link
              href="/#Section-D"
              className="inline-flex h-12 w-full items-center justify-center rounded-full border border-(--border-subtle) bg-(--bg-surface) px-6 text-[15px] font-semibold text-(--text-primary) no-underline transition hover:border-(--border-strong) hover:bg-(--bg-elevated) sm:w-auto"
            >
              Ver projetos
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}

NotFound.hideNavbar = true;

export default NotFound;
