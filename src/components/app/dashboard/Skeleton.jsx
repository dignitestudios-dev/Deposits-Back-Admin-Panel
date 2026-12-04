// Loading placeholder for tables. `columns` matches the table that is loading.
export default function Skeleton({ columns = 8, rows = 5 }) {
    const grid = { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` };
    return (
      <div className="overflow-x-auto">
        <div className="min-w-[760px]">
          <div className="grid gap-3 rounded-xl bg-ink-50 px-4 py-3.5" style={grid}>
            {[...Array(columns)].map((_, i) => (
              <div key={i} className="h-3 w-16 animate-pulse rounded bg-ink-200"></div>
            ))}
          </div>
          {[...Array(rows)].map((_, idx) => (
            <div
              key={idx}
              className="grid animate-pulse items-center gap-3 border-b border-ink-100 px-4 py-4 last:border-0"
              style={grid}
            >
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-ink-100"></div>
                <div className="h-4 w-20 rounded bg-ink-100"></div>
              </div>
              {[...Array(columns - 1)].map((__, cell) => (
                <div key={cell} className="h-4 w-16 rounded bg-ink-100"></div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
}
