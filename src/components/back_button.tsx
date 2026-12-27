import { FaArrowLeft } from "react-icons/fa";

interface BackButtonProps {
  onClick: () => void;
}

export default function BackButton({ onClick }: BackButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Voltar para a tela inicial"
      className="fixed top-4 left-4 z-10 inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-sm font-medium text-slate-800 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50 hover:ring-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900 active:scale-95 sm:top-6 sm:left-6"
    >
      <FaArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
      <span>Voltar</span>
    </button>
  );
}