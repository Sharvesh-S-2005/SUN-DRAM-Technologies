import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  /** "strong" is reserved for the credential cards — the heaviest glow in the system. */
  variant?: "default" | "strong";
};

const VARIANT_CLASSES = {
  default: "border-gold/45 bg-white/5",
  strong:
    "border-cyan-400/50 bg-white/[0.04]",
};

export function Card({ children, className = "", variant = "default" }: CardProps) {
  return (
    <div className={`rounded-[2rem] border p-8 ${VARIANT_CLASSES[variant]} ${className}`.trim()}>
      {children}
    </div>
  );
}
