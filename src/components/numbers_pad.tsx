const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export default function NumberPad() {
  return (
    <section
      aria-label="Números de 1 a 9"
      className="w-full max-w-[500px]"
    >
      <div className="grid grid-cols-9 gap-1.5 sm:gap-2">
        {NUMBERS.map((num) => (
          <button
            key={num}
            type="button"
            className="flex aspect-square items-center justify-center rounded-xl bg-white text-base font-semibold text-slate-900 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:bg-slate-50 hover:ring-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900 active:scale-95 sm:text-lg"
          >
            {num}
          </button>
        ))}
      </div>
    </section>
  );
}