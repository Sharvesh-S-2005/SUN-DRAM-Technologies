type DataTableProps = {
  columns: string[];
  rows: string[][];
  /** Text of a last, greyed row such as "53 more students in the full list". */
  more?: string | null;
  caption?: string;
};

/** A small, legible table for sample records and sample results. Scrolls sideways on narrow screens. */
export function DataTable({ columns, rows, more, caption }: DataTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm tabular-nums">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-white/15">
            {columns.map((column) => (
              <th key={column} scope="col" className="whitespace-nowrap py-2 pr-4 font-medium text-zinc-400">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-white/5">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="whitespace-nowrap py-2 pr-4 text-zinc-200">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
          {more && (
            <tr>
              <td colSpan={columns.length} className="py-2 pr-4 text-zinc-500">
                {more}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
