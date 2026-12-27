interface ConfirmExitModalProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ConfirmExitModal({
  isOpen,
  onCancel,
  onConfirm,
}: ConfirmExitModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 backdrop-blur-[1px]"
    >
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-slate-900 shadow-xl ring-1 ring-slate-200">
        <h2 id="exit-modal-title" className="text-lg font-bold tracking-tight">
          Sair do jogo?
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Se você voltar para a tela inicial agora, o progresso desta partida
          poderá ser perdido.
        </p>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-400 active:scale-[0.98]"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 active:scale-[0.98]"
          >
            Sair
          </button>
        </div>
      </div>
    </div>
  );
}