import type { RefObject } from "react";

type NumberPadProps = {
  onSelectNumber: (value: number) => void;
  disabled?: boolean;
  padRef?: RefObject<HTMLDivElement | null>;
};

const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export default function NumberPad({
  onSelectNumber,
  disabled = false,
  padRef,
}: NumberPadProps) {
  return (
    <div ref={padRef} className="flex flex-wrap items-center justify-center gap-2">
      {NUMBERS.map((num) => (
        <button
          key={num}
          type="button"
          disabled={disabled}
          onClick={() => onSelectNumber(num)}
          className="h-11 w-11 rounded-lg border border-slate-300 bg-white text-lg font-semibold text-slate-900 shadow-sm transition hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {num}
        </button>
      ))}
    </div>
  );
}