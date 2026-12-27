// icons
import { 
  FaSmile, 
  FaMeh, 
  FaFire 
} from "react-icons/fa";

import DifficultOptions from "../components/difficult_options";

const DIFFICULTIES = [
  {
    difficulty: "easy",
    label: "Fácil",
    Icon: FaSmile,
  },
  {
    difficulty: "medium",
    label: "Médio",
    Icon: FaMeh,
  },
  {
    difficulty: "hard",
    label: "Difícil",
    Icon: FaFire,
  },
];

export default function Home() {
  return (
    <main className="min-h-dvh bg-slate-100 px-4 py-8 text-slate-900 sm:flex sm:items-center sm:justify-center sm:py-12">
      <section className="mx-auto w-full max-w-3xl">
        <header className="mb-6 text-center sm:mb-8">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Sudoku
          </h1>
          <p className="mt-1 text-sm text-slate-600 sm:text-base">
            Escolha o nível de dificuldade para começar
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {DIFFICULTIES.map((item) => (
            <DifficultOptions
              key={item.difficulty}
              Icon={item.Icon}
              difficulty={item.difficulty}
              label={item.label}
            />
          ))}
        </div>
      </section>
    </main>
  );
}