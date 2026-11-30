import type { DataTable } from "@/lib/storymap/types";
import { InlineText } from "./InlineText";

/**
 * A compact table. Cells are always left-aligned, even inside right-aligned
 * sections, so the columns stay readable. Scrolls sideways on narrow screens
 * instead of squeezing the columns.
 */
export function Table({ table, className = "" }: { table: DataTable; className?: string }) {
  return (
    <div className={`mt-[1.2rem] max-w-[34rem] overflow-x-auto ${className}`}>
      <table className="w-full border-collapse text-left text-[0.88rem]">
        <thead>
          <tr className="border-b border-accent/50">
            {table.columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="py-[0.45rem] pr-4 font-label text-[0.7rem] font-bold uppercase tracking-[0.14em] text-accent last:pr-0"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-panel-brd last:border-b-0">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="py-[0.45rem] pr-4 align-top text-ink last:pr-0">
                  <InlineText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
