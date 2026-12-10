/** The FLINT logo: a gold bolt on its own black tile, the same in both themes. */
export function FlintLogo({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/flint-logo.webp"
      alt="FLINT"
      width={size}
      height={size}
      className={`shrink-0 rounded-[28%] border border-gold/60 bg-[#000] object-cover shadow-[0_0_22px_rgba(220,188,115,0.25)] ${className}`}
      loading="lazy"
      decoding="async"
    />
  );
}
