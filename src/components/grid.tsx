const BLOCKS = Array.from({ length: 9 }, (_, i) => i);
const CELLS = Array.from({ length: 9 }, (_, i) => i);

export default function Grid() {
  return (
    <section className="flex w-full items-center justify-center p-3 sm:p-6">
      <div className="grid aspect-square w-full max-w-[500px] grid-cols-3 grid-rows-3 overflow-hidden rounded-xl border-2 border-slate-900 bg-white shadow-sm">
        {BLOCKS.map((blockIndex) => {
          const isRightEdge = (blockIndex + 1) % 3 === 0;
          const isBottomEdge = blockIndex >= 6;

          return (
            <div
              key={blockIndex}
              className={[
                "grid grid-cols-3 grid-rows-3",
                !isRightEdge && "border-r-2 border-slate-900",
                !isBottomEdge && "border-b-2 border-slate-900",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {CELLS.map((cellIndex) => {
                const isCellRightEdge = (cellIndex + 1) % 3 === 0;
                const isCellBottomEdge = cellIndex >= 6;

                return (
                  <div
                    key={cellIndex}
                    className={[
                      "flex aspect-square items-center justify-center select-none",
                      !isCellRightEdge && "border-r border-slate-300",
                      !isCellBottomEdge && "border-b border-slate-300",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  />
                );
              })}
            </div>
          );
        })}
      </div>
    </section>
  );
}