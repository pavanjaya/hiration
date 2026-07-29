export type MatrixRow = {
  category: string;
  items: string[];
};

export function CapabilityMatrix({ rows }: { rows: MatrixRow[] }) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] border border-line">
      <table className="w-full border-collapse text-left text-sm">
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.category}
              className={i % 2 === 0 ? "bg-cream" : "bg-cream-100"}
            >
              <th
                scope="row"
                className="w-1/4 border-b border-line px-5 py-4 align-top text-xs font-bold uppercase tracking-wide text-ink/50"
              >
                {row.category}
              </th>
              <td className="border-b border-line px-5 py-4">
                <div className="flex flex-wrap gap-2">
                  {row.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line bg-cream px-3 py-1 text-xs font-medium text-ink/75"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
