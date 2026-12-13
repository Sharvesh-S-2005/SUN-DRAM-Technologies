import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "rounded-full bg-gold px-7 py-3 text-sm font-semibold text-[#000] transition hover:scale-105",
  secondary:
    "rounded-full border-2 border-cyan-400 bg-transparent px-7 py-3 text-sm font-medium text-cyan-100 transition hover:scale-105",
};

export function Button({ href, children, variant = "primary", className = "", ...rest }: ButtonProps) {
  const classes = `${VARIANT_CLASSES[variant]} ${className}`.trim();
  // Files in /public (the sample report) are plain downloads, not pages for the router.
  const isInternal = href.startsWith("/") && !href.endsWith(".pdf");

  if (isInternal) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...rest}>
      {children}
    </a>
  );
}
