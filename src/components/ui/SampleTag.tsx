/** Marks a panel whose records are invented for demonstration. */
export function SampleTag({ children = "Sample data" }: { children?: string }) {
  return <span className="shrink-0 rounded-full border border-gold/80 px-3 py-1 text-xs text-white">{children}</span>;
}
