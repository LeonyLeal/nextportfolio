import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type LogoProps = {
  size?: "sm" | "md";
  className?: string;
  onClick?: () => void;
};

const CHARS = "L>/#$";

export default function Logo({ size = "md", className = "", onClick }: LogoProps) {
  const isSmall = size === "sm";
  const [glyph, setGlyph] = useState("L");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    if (timerRef.current !== null) window.clearInterval(timerRef.current);

    let step = 0;
    timerRef.current = window.setInterval(() => {
      step += 1;
      if (step >= 3) {
        setGlyph("L");
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        timerRef.current = null;
        return;
      }
      setGlyph(CHARS[Math.floor(Math.random() * CHARS.length)]);
    }, 55);
  }, []);

  return (
    <Link
      href="/"
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      aria-label="Leony.dev — Página inicial"
      className={`group inline-flex items-center gap-2 no-underline ${className}`}
    >
      <span
        className={`inline-flex items-center justify-center rounded-full border border-(--border-subtle) bg-(--bg-surface) font-mono font-bold text-(--accent-link) transition-transform duration-150 group-hover:scale-105 group-hover:border-(--border-strong) group-active:scale-95 ${
          isSmall ? "h-7 w-7 text-[11px]" : "h-8 w-8 text-xs"
        }`}
      >
        <span>{glyph}</span>
        <span aria-hidden="true" className="cursor-blink">
          _
        </span>
      </span>
      <span className="inline-flex items-baseline gap-0.5">
        <span
          className={`font-display font-extrabold tracking-tight text-(--text-primary) ${
            isSmall ? "text-base" : "text-[17px]"
          }`}
        >
          Leony
        </span>
        <span
          className={`font-mono font-medium text-(--text-secondary) ${
            isSmall ? "text-xs" : "text-[13px]"
          }`}
        >
          .dev
        </span>
      </span>
    </Link>
  );
}
