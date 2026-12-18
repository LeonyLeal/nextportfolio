import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { NextPage } from "next";
import type { AppProps } from "next/app";
import Head from "next/head";
import {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import { flushSync } from "react-dom";
import ContactProposalModal from "../components/ContactProposalModal";
import Navbar from "../components/Navbar";
import type { PublicLinks } from "../data/publicLinks";
import "../styles/globals.css";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  isThemeName,
  type ThemeName,
} from "../styles/theme";

export type SharedPageProps = {
  theme: ThemeName;
  onChangeTheme: (
    next?: ThemeName,
    event?: MouseEvent<HTMLElement>,
  ) => void;
  onOpenContact: () => void;
};

type PortfolioPage = NextPage<SharedPageProps & Record<string, unknown>> & {
  hideNavbar?: boolean;
};

type PortfolioAppProps = AppProps & {
  Component: PortfolioPage;
  pageProps: Record<string, unknown> & { publicLinks?: PublicLinks };
};

const THEME_EVENT = "portfolio-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): ThemeName {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeName(stored) ? stored : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

function getServerThemeSnapshot(): ThemeName {
  return DEFAULT_THEME;
}

export default function MyApp({ Component, pageProps }: PortfolioAppProps) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.body.dataset.theme = theme;
  }, [theme]);

  const handleChangeTheme = useCallback(
    (next?: ThemeName, event?: MouseEvent<HTMLElement>) => {
      const current = getThemeSnapshot();
      const resolved = next ?? (current === "dark" ? "light" : "dark");
      if (resolved === current) return;

      const applyTheme = () => {
        try {
          window.localStorage.setItem(THEME_STORAGE_KEY, resolved);
        } catch {
          // Ignore storage errors.
        }
        document.documentElement.dataset.theme = resolved;
        document.body.dataset.theme = resolved;
        window.dispatchEvent(new Event(THEME_EVENT));
      };

      const docWithTransition = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (!docWithTransition.startViewTransition || prefersReducedMotion) {
        applyTheme();
        return;
      }

      const x = event?.clientX ?? window.innerWidth / 2;
      const y = event?.clientY ?? window.innerHeight / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const transition = docWithTransition.startViewTransition(() => {
        flushSync(applyTheme);
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 460,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {
          // Ignore interrupted transitions.
        });
    },
    [],
  );

  const handleOpenContact = useCallback(() => setIsContactOpen(true), []);
  const handleCloseContact = useCallback(() => setIsContactOpen(false), []);

  return (
    <div
      data-theme={theme}
      suppressHydrationWarning
      className="min-h-screen bg-(--bg-canvas) text-(--text-primary)"
    >
      <Head>
        <title>Leony.dev — Desenvolvedor Fullstack &amp; DevOps</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favico.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favico.png" />
        <link rel="apple-touch-icon" href="/logo192.png" />
        <meta
          name="description"
          content="Portfólio de Leony Leal, Desenvolvedor Fullstack & DevOps."
        />
      </Head>

      {!Component.hideNavbar && (
        <Navbar
          theme={theme}
          onChangeTheme={handleChangeTheme}
          onOpenContact={handleOpenContact}
          publicLinks={pageProps.publicLinks}
        />
      )}

      <Component
        {...pageProps}
        theme={theme}
        onChangeTheme={handleChangeTheme}
        onOpenContact={handleOpenContact}
      />

      <ContactProposalModal
        isOpen={isContactOpen}
        onClose={handleCloseContact}
      />

      <Analytics />
      <SpeedInsights />
    </div>
  );
}
