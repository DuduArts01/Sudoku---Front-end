// React
import { useState, useEffect, useRef } from "react";

// Props
import type { gridProps } from "../data/grid_mock"

type CellCoord = { row: number; col: number };

const CELLS = Array.from({ length: 81 }, (_, i) => i); // [ 0, 1, 2, 3, ..., 80]

// Styles
const SELECTED_CLASS = "cursor-pointer bg-sky-200 text-slate-950 shadow-[inset_0_5px_12px_rgba(15,23,42,0.48)] ring-2 ring-inset ring-sky-700"
const RELATED_CLASS = "bg-sky-100 text-slate-900";

export default function Grid( { number, show } : gridProps){
  const [selectedCell, setSelectedCell] = useState<CellCoord | null>(null); // allow row and column or NULL 

  const gridRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!selectedCell) return;

    // Clear selection when clicking outside the grid container.
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (gridRef.current && target && !gridRef.current.contains(target)) {
        setSelectedCell(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [selectedCell]);

  // function
  const handleSelected = (row: number, col: number, isFixed: boolean) => {
    if (isFixed) return;
    setSelectedCell({ row, col });
  }

  return (
    <section className="flex w-full items-center justify-center p-3 sm:p-6"> 
      <section 
        className="grid aspect-square w-full max-w-[500px] grid-cols-9 grid-rows-9 overflow-hidden rounded-xl border-2 border-slate-900 bg-white shadow-sm"
        ref={gridRef}  
      >
        {CELLS.map((index) => {
          const row = Math.floor(index / 9) // divide in 9 rows (0 to 8)
          const col = index % 9 // divide in 9 columns (0 to 8, 9 to 17) ex: 10 % 9 = 1
          const isFixed = show[row]?.[col] === 1; // check exit a number
          
          // border
          const CellsBorderRight = (col === 2 || col === 5) 
            ? "border-r-2 border-r-slate-900" // border right Block
            : "border-r border-r-slate-300"; // border right Cells

          const CellsBorderBottom = (row === 2 || row === 5) 
            ? "border-b-2 border-b-slate-900" // border bottom Block
            : "border-b border-b-slate-300"; // border bottom Cells

          // isSelected (it doesn't allow selecting all cells)
          const isSelected =
            !isFixed &&
            selectedCell?.row === row &&
            selectedCell?.col === col;
          
          const isRelated =
            selectedCell !== null &&
            !isSelected &&
            (selectedCell.row === row ||
              selectedCell.col === col ||
              (Math.floor(row / 3) === Math.floor(selectedCell.row / 3) &&
                Math.floor(col / 3) === Math.floor(selectedCell.col / 3)));
          
          // Priority style order
          const highlightClass = isSelected
            ? SELECTED_CLASS
            : isRelated
              ? RELATED_CLASS
              : isFixed
                ? "bg-slate-50 text-slate-900"
                : "bg-white text-slate-700";

          return(
            <button 
              key={index}
              type="button"
              className={`flex items-center justify-center text-lg font-semibold select-none ${CellsBorderRight} ${CellsBorderBottom} ${highlightClass}`}
              disabled={isFixed}
              onClick={() => handleSelected(row, col, isFixed)}
            >
              { isFixed ? number[row]?.[col] : "" }
            </button>
          )
        })}
      </section>
    </section>
  )
}