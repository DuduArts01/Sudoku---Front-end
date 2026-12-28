// React
import { useEffect, useRef } from "react";

// Props & types
import type { gridProps } from "../data/grid_mock";
import type { CellCoord } from "../utils/sudokuLogic";

const CELLS = Array.from({ length: 81 }, (_, i) => i);

const SELECTED_CLASS =
  "cursor-pointer bg-sky-200 text-slate-950 shadow-[inset_0_5px_12px_rgba(15,23,42,0.48)] ring-2 ring-inset ring-sky-700";
const RELATED_CLASS = "bg-sky-100 text-slate-900";

type GridComponentProps = gridProps & {
  selectedCell: CellCoord | null;
  onSelectCell: (coord: CellCoord | null) => void;
  ignoreOutsideRef?: React.RefObject<HTMLElement | null>;
};

export default function Grid({
  number,
  userGrid,
  show,
  selectedCell,
  onSelectCell,
  ignoreOutsideRef,
}: GridComponentProps) {
  const gridRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!selectedCell) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;

      const insideGrid = gridRef.current?.contains(target);
      const insideIgnored = ignoreOutsideRef?.current?.contains(target);

      if (!insideGrid && !insideIgnored) {
        onSelectCell(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [selectedCell, onSelectCell, ignoreOutsideRef]);

  const handleSelected = (row: number, col: number, isLocked: boolean) => {
    if (isLocked) return;
    onSelectCell({ row, col });
  };

  return (
    <section className="flex w-full items-center justify-center p-3 sm:p-6">
      <section
        ref={gridRef}
        className="grid aspect-square w-full max-w-[500px] grid-cols-9 grid-rows-9 overflow-hidden rounded-xl border-2 border-slate-900 bg-white shadow-sm"
      >
        {CELLS.map((index) => {
          const row = Math.floor(index / 9);
          const col = index % 9;
          const isFixed = show[row]?.[col] === 1;
          const value = userGrid[row]?.[col] ?? null;
          const isCorrect = value !== null && value === number[row]?.[col];
          const isLocked = isFixed || isCorrect;

          const CellsBorderRight =
            col === 2 || col === 5
              ? "border-r-2 border-r-slate-900"
              : "border-r border-r-slate-300";

          const CellsBorderBottom =
            row === 2 || row === 5
              ? "border-b-2 border-b-slate-900"
              : "border-b border-b-slate-300";

          const isSelected =
            !isLocked &&
            selectedCell?.row === row &&
            selectedCell?.col === col;

          const isRelated =
            selectedCell !== null &&
            !isSelected &&
            (selectedCell.row === row ||
              selectedCell.col === col ||
              (Math.floor(row / 3) === Math.floor(selectedCell.row / 3) &&
                Math.floor(col / 3) === Math.floor(selectedCell.col / 3)));

          const highlightClass = isSelected
            ? SELECTED_CLASS
            : isRelated
              ? RELATED_CLASS
              : isFixed
                ? "bg-slate-50 text-slate-900"
                : "bg-white text-black";

          const numberStyle = isFixed
            ? "font-bold"
            : value !== null
              ? "font-normal"
              : "font-semibold";

          return (
            <button
              key={index}
              type="button"
              className={`flex items-center justify-center text-lg select-none ${CellsBorderRight} ${CellsBorderBottom} ${highlightClass} ${numberStyle}`}
              disabled={isLocked}
              onClick={() => handleSelected(row, col, isLocked)}
            >
              {value ?? ""}
            </button>
          );
        })}
      </section>
    </section>
  );
}