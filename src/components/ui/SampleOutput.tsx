import { DataTable } from "@/components/ui/DataTable";
import type { Sample } from "@/content/samples";

type SampleOutputProps = {
  sample: Sample;
  /** Show which records the question needs, above the result. */
  showNeeds?: boolean;
  className?: string;
};

/** One FLINT result as a visitor would read it: the question, how it was read, the first rows, and what was checked. */
export function SampleOutput({ sample, showNeeds = false, className = "" }: SampleOutputProps) {
  return (
    <div className={`rounded-[2rem] border border-white/10 bg-white/5 p-6 text-left backdrop-blur-xl sm:p-8 ${className}`.trim()}>
      <div className="flex items-start justify-between gap-4">
        <p className="text-lg leading-7 text-cyan-100">&ldquo;{sample.question}&rdquo;</p>
        <span className="shrink-0 rounded-full border border-white/15 px-3 py-1 text-xs text-zinc-400">Sample data</span>
      </div>

      {showNeeds && (
        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="text-sm text-zinc-500">Records it needs</p>
          <ul className="mt-2 flex flex-col gap-2">
            {sample.needs.map((need) => (
              <li key={need.table} className="text-sm leading-6 text-zinc-300">
                <span className="text-white">{need.table}:</span> {need.columns.join(", ")}
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-6 text-zinc-300">
        <span className="text-zinc-500">Read as:</span> {sample.readAs}
      </p>

      <div className="mt-4">
        <DataTable columns={sample.columns} rows={sample.rows} more={sample.more} caption={sample.question} />
      </div>

      {sample.check && <p className="mt-4 text-sm leading-6 text-cyan-100/90">{sample.check}</p>}
      {sample.note && <p className="mt-2 text-sm leading-6 text-zinc-400">{sample.note}</p>}
    </div>
  );
}
