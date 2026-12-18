import { useCallback, useEffect, useRef, useState } from "react";
import rodapeComandos from "../../constants/commands";

type TerminalChipProps = {
  initialCommand: string;
  className?: string;
};

const GLYPHS = "abcdefghijklmnopqrstuvwxyz0123456789-_./";

function cleanCommand(cmd: string): string {
  return cmd.trim().replace(/^\$\s*/, "") || "docker-compose up -d";
}

export default function TerminalChip({
  initialCommand,
  className = "",
}: TerminalChipProps) {
  const [command, setCommand] = useState(() => cleanCommand(initialCommand));
  const [display, setDisplay] = useState(() => cleanCommand(initialCommand));
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const cycleCommand = useCallback(() => {
    const pool = rodapeComandos
      .map(cleanCommand)
      .filter((item) => item && item !== command);

    if (pool.length === 0) return;

    const next = pool[Math.floor(Math.random() * pool.length)];
    setCommand(next);

    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(next);
      return;
    }

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

    const start = performance.now();
    const duration = 260;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(progress * next.length);

      let out = "";
      for (let i = 0; i < next.length; i += 1) {
        if (i < revealed || next[i] === " ") {
          out += next[i];
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }

      setDisplay(out);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(next);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [command]);

  return (
    <button
      type="button"
      onClick={cycleCommand}
      title="Clique para trocar o comando"
      aria-label={`Comando de terminal: ${command}. Clique para alternar.`}
      className={`inline-flex cursor-pointer items-center rounded-full border border-(--border-subtle) bg-(--bg-surface) font-mono font-medium text-(--accent-link) transition duration-150 hover:border-(--border-strong) hover:bg-(--bg-elevated) active:scale-[0.97] ${className}`}
    >
      <span className="mr-1.5 opacity-65">$</span>
      <span>{display}</span>
      <span aria-hidden="true" className="cursor-blink ml-0.5 inline-block">
        _
      </span>
    </button>
  );
}
