import type { ReactNode } from "react";
import { Eyebrow } from "./ui";

// Destaca um trecho existente do título, sem alterar o texto.
export function Accent({ text, accent }: { text: string; accent: string }) {
  const start = text.indexOf(accent);
  if (start < 0) return <>{text}</>;
  return <>{text.slice(0, start)}<em>{accent}</em>{text.slice(start + accent.length)}</>;
}

export function SectionHead({ id, eyebrow, title, accent, align = "center", className = "", children }: {
  id: string;
  eyebrow: string;
  title: string;
  accent: string;
  align?: "center" | "start";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <header className={`section-head section-head--${align} ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="title-section" id={id}><Accent text={title} accent={accent} /></h2>
      {children}
    </header>
  );
}
