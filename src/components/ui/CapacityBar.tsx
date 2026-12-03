type CapacityBarProps = {
  label: string;
  used: number;
  limit: number;
  unit: string;
};

/** How full one room or van is, as a bar with the figures written beside it. */
export function CapacityBar({ label, used, limit, unit }: CapacityBarProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span className="text-white">{label}</span>
        <span className="tabular-nums text-zinc-300">
          {used}/{limit} {unit}
        </span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-white/10" aria-hidden="true">
        <div className="h-full rounded-full bg-cyan-400/70" style={{ width: `${Math.min(100, (used / limit) * 100)}%` }} />
      </div>
    </div>
  );
}
