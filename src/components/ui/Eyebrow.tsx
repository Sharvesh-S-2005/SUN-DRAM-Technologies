import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  tone?: "accent" | "muted";
  className?: string;
  as?: "p" | "span";
};

const TONE_CLASSES = {
  accent: "font-semibold text-cyan-300",
  muted: "text-zinc-500",
};

export function Eyebrow({ children, tone = "accent", className = "", as = "p" }: EyebrowProps) {
  const Tag = as;
  return (
    <Tag className={`flex items-center gap-4 text-sm uppercase tracking-[0.45em] ${TONE_CLASSES[tone]} ${className}`.trim()}>
      {tone === "accent" && <span aria-hidden="true" className="h-px w-8 shrink-0 bg-gold" />}
      {children}
    </Tag>
  );
}
