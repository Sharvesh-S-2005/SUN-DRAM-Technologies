/** Marks a panel whose records are invented for demonstration. */
export function SampleTag({ children = "Sample data" }: { children?: string }) {
  return <span className="shrink-0 rounded-full border border-white/15 px-3 py-1 text-xs text-zinc-400">{children}</span>;
}
