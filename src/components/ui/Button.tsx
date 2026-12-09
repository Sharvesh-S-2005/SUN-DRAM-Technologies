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
    "rounded-full bg-[linear-gradient(135deg,#f3e0ad_0%,#cfa95f_52%,#e9cf90_100%)] px-7 py-3 text-sm font-semibold text-[#000] shadow-[0_8px_30px_rgba(201,164,92,0.28)] transition hover:scale-105",
  secondary:
    "rounded-full border-2 border-cyan-400 bg-transparent px-7 py-3 text-sm font-medium text-cyan-100 shadow-[0_0_35px_rgba(34,211,238,0.14)] transition hover:scale-105",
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
