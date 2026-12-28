import { MAX_ERRORS } from "../utils/sudokuLogic";

type ErrorsBadgeProps = {
  errors: number;
  maxErrors?: number;
};

export default function ErrorsBadge({
  errors,
  maxErrors = MAX_ERRORS,
}: ErrorsBadgeProps) {
  const hasError = errors > 0;
  const isLimitReached = errors >= maxErrors;

  const badgeStyle = isLimitReached
    ? "border-rose-300 bg-rose-50 text-rose-700"
    : hasError
      ? "border-amber-300 bg-amber-50 text-amber-800"
      : "border-slate-300 bg-white text-slate-800";

  return (
    <div
      aria-label={`Erros: ${errors} de ${maxErrors}`}
      className={`fixed top-4 right-4 z-20 flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-semibold shadow-sm select-none ${badgeStyle}`}
    >
      <span className="text-xs font-medium text-slate-500">Erros</span>
      <span className="tabular-nums">
        {errors}/{maxErrors}
      </span>
    </div>
  );
}