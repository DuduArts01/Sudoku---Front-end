import { useNavigate } from "react-router-dom";
import type { IconType } from "react-icons";

interface DifficultProps {
  Icon: IconType;
  difficulty: "easy" | "medium" | "hard" | string;
  label: string;
}

export default function DifficultOptions({
    Icon,
    difficulty,
    label,
}: DifficultProps) {
  
    const navigate = useNavigate();

    return (
        <button
            type="button"
            onClick={() => navigate(`/${difficulty}-sudoku`)}
            className="group flex w-full flex-col items-center justify-center gap-3 rounded-2xl bg-white p-5 text-slate-900 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900 active:scale-[0.99] sm:gap-4 sm:p-6"
        >
            <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-slate-50 p-2 sm:h-24 sm:w-24">
                <Icon
                aria-hidden="true"
                className="h-11 w-11 text-slate-700 transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12"
                />
            </div>

            <span className="text-base font-semibold tracking-tight sm:text-lg">
                {label}
            </span>
        </button>
  );
}