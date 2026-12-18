import { FormEvent, useEffect, useRef, useState } from "react";

type ContactStatus =
  | { type: "idle"; message: string }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
};

type TurnstileWindow = Window & {
  turnstile?: TurnstileApi;
};

type ContactProposalModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const proposalTypes = [
  "Oportunidade profissional",
  "Projeto freelance",
  "Parceria técnica",
] as const;

export default function ContactProposalModal({
  isOpen,
  onClose,
}: ContactProposalModalProps) {
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [status, setStatus] = useState<ContactStatus>({
    type: "idle",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const turnstileConfigMessage = turnstileSiteKey
    ? ""
    : "Turnstile não configurado. Defina NEXT_PUBLIC_TURNSTILE_SITE_KEY.";

  useEffect(() => {
    if (!isOpen) return;

    const { body, documentElement } = document;
    const previousBodyOverflow = body.style.overflow;
    const previousHtmlOverflow = documentElement.style.overflow;

    body.classList.add("modal-open");
    documentElement.classList.add("modal-open");
    body.style.overflow = "hidden";
    documentElement.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      body.classList.remove("modal-open");
      documentElement.classList.remove("modal-open");
      body.style.overflow = previousBodyOverflow;
      documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !turnstileSiteKey) return;

    const renderTurnstile = () => {
      const turnstile = (window as TurnstileWindow).turnstile;

      if (!turnstile || !turnstileRef.current || widgetIdRef.current) return;

      widgetIdRef.current = turnstile.render(turnstileRef.current, {
        sitekey: turnstileSiteKey,
        callback: setTurnstileToken,
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      });
    };

    if (!(window as TurnstileWindow).turnstile) {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"]',
      );

      if (existingScript) {
        existingScript.addEventListener("load", renderTurnstile);
      } else {
        const script = document.createElement("script");
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        script.addEventListener("load", renderTurnstile);
        document.head.appendChild(script);
      }
    } else {
      renderTurnstile();
    }

    return () => {
      const turnstile = (window as TurnstileWindow).turnstile;

      if (turnstile && widgetIdRef.current) {
        turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [isOpen, turnstileSiteKey]);

  if (!isOpen) return null;

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const proposalType = String(formData.get("proposalType") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !proposalType || message.length < 20) {
      setStatus({
        type: "error",
        message: "Preencha os campos obrigatórios e detalhe melhor o contato.",
      });
      return;
    }

    if (!turnstileToken) {
      setStatus({
        type: "error",
        message: "Confirme a verificação anti-spam antes de enviar.",
      });
      return;
    }

    setIsSending(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          proposalType,
          message,
          website: String(formData.get("website") ?? ""),
          turnstileToken,
        }),
      });

      const result: { message?: string } = await response
        .json()
        .catch(() => ({}));

      if (!response.ok) {
        setStatus({
          type: "error",
          message: result.message ?? "Não foi possível enviar agora.",
        });
        (window as TurnstileWindow).turnstile?.reset(widgetIdRef.current ?? "");
        setTurnstileToken("");
        return;
      }

      form.reset();
      setTurnstileToken("");
      (window as TurnstileWindow).turnstile?.reset(widgetIdRef.current ?? "");
      setStatus({
        type: "success",
        message: "Contato enviado. Obrigado pela mensagem!",
      });
    } catch {
      setStatus({
        type: "error",
        message: "Erro de conexão ao enviar. Tente novamente em instantes.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div
      className="overlay-backdrop-in fixed inset-0 z-2000 flex items-end justify-center overflow-hidden bg-black/65 backdrop-blur-xs sm:items-center sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <section
        className="overlay-sheet-in max-h-[92dvh] w-full max-w-[560px] overflow-y-auto overscroll-contain rounded-t-[28px] border border-(--border-subtle) bg-(--bg-surface) px-6 pt-3.5 pb-8 text-(--text-primary) shadow-2xl sm:max-h-[88dvh] sm:rounded-[28px] sm:p-8"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="proposal-modal-title"
      >
        {/* Mobile grab handle */}
        <div
          aria-hidden="true"
          className="mx-auto mb-3.5 h-1 w-11 rounded-full bg-(--border-strong) sm:hidden"
        />

        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="proposal-modal-title"
              className="m-0 font-display text-[22px] font-extrabold tracking-tight text-(--text-primary) sm:text-[26px]"
            >
              Enviar contato
            </h2>
            <p className="m-0 mt-1.5 text-[13px] leading-relaxed text-(--text-secondary) sm:text-sm">
              Use este espaço para oportunidades profissionais, projetos
              freelance ou parcerias técnicas. A mensagem chega direto no meu
              email.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar formulário"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--border-subtle) bg-(--bg-elevated) text-xl leading-none text-(--text-primary) transition hover:border-(--border-strong) active:scale-95"
          >
            &times;
          </button>
        </div>

        <form className="mt-5 grid gap-4" onSubmit={onSubmit}>
          <input
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            name="website"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-xs font-bold text-(--text-primary) sm:text-[13px]">
              Nome
              <input
                name="name"
                required
                placeholder="Seu nome completo"
                className="h-11 rounded-xl border border-(--border-subtle) bg-(--bg-canvas) px-3.5 text-sm font-normal text-(--text-primary) outline-none transition placeholder:text-(--text-secondary)/60 focus:border-(--accent-primary)"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-bold text-(--text-primary) sm:text-[13px]">
              Email
              <input
                name="email"
                type="email"
                required
                placeholder="voce@empresa.com"
                className="h-11 rounded-xl border border-(--border-subtle) bg-(--bg-canvas) px-3.5 text-sm font-normal text-(--text-primary) outline-none transition placeholder:text-(--text-secondary)/60 focus:border-(--accent-primary)"
              />
            </label>
          </div>

          <label className="grid gap-1.5 text-xs font-bold text-(--text-primary) sm:text-[13px]">
            Assunto
            <select
              name="proposalType"
              required
              defaultValue={proposalTypes[0]}
              className="h-11 rounded-xl border border-(--border-subtle) bg-(--bg-canvas) px-3.5 text-sm font-normal text-(--text-primary) outline-none transition focus:border-(--accent-primary)"
            >
              {proposalTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>

          <label className="grid gap-1.5 text-xs font-bold text-(--text-primary) sm:text-[13px]">
            Mensagem
            <textarea
              name="message"
              required
              minLength={20}
              rows={4}
              placeholder="Conte um pouco sobre a vaga, projeto ou prazo..."
              className="resize-y rounded-xl border border-(--border-subtle) bg-(--bg-canvas) px-3.5 py-3 text-sm font-normal text-(--text-primary) outline-none transition placeholder:text-(--text-secondary)/60 focus:border-(--accent-primary)"
            />
          </label>

          {turnstileSiteKey ? (
            <div ref={turnstileRef} className="min-h-[65px]" />
          ) : null}

          {(status.message || turnstileConfigMessage) && (
            <p
              className={`m-0 rounded-xl border px-3.5 py-2.5 text-xs font-medium sm:text-sm ${
                status.type === "success"
                  ? "border-emerald-500/30 bg-emerald-500/12 text-emerald-600 dark:text-emerald-300"
                  : "border-rose-500/30 bg-rose-500/12 text-rose-600 dark:text-rose-300"
              }`}
            >
              {status.message || turnstileConfigMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isSending}
            className="mt-1 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-(--accent-primary) text-[15px] font-bold text-(--text-on-accent) transition hover:bg-(--accent-primary-hover) active:scale-[0.98] disabled:cursor-wait disabled:opacity-60"
          >
            {isSending ? "Enviando..." : "Enviar contato"}
          </button>
        </form>
      </section>
    </div>
  );
}
