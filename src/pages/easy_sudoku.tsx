// React
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

// icons
import { FaSmile } from "react-icons/fa";

// components
import Grid from "../components/grid";
import NumberPad from "../components/numbers_pad";
import BackButton from "../components/back_button";
import ConfirmExitModal from "../components/confirm_exit_modal";
import ErrorsBadge from "../components/errors_badge";
import TimerBadge from "../components/timer_badge";

// import mock
import { grid_resp, grid_show } from "../data/grid_mock";

// Logic
import {
  MAX_ERRORS,
  checkCellInput,
  createUserGrid,
  isGridComplete,
  setUserGridCell,
  type CellCoord,
  type UserGrid,
} from "../utils/sudokuLogic";

export default function EasySudoku() {
  const navigate = useNavigate();
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);

  const [userGrid, setUserGrid] = useState<UserGrid>(() =>
    createUserGrid(grid_resp, grid_show)
  );
  const [selectedCell, setSelectedCell] = useState<CellCoord | null>(null);
  const [errors, setErrors] = useState(0);

  const isGameOver = errors >= MAX_ERRORS;

  const handleSelectNumber = (value: number) => {
    if (!selectedCell || isGameOver) return;

    const { row, col } = selectedCell;
    if (grid_show[row]?.[col] === 1 || userGrid[row]?.[col] !== null) return;

    const check = checkCellInput(grid_resp, row, col, value, errors);

    if (!check.isCorrect) {
      setErrors(check.errors);
      if (check.isGameOver) {
        alert("Você atingiu o limite de 3 erros!");
      }
      return;
    }

    const nextGrid = setUserGridCell(userGrid, grid_show, row, col, value);
    setUserGrid(nextGrid);
    setSelectedCell(null);

    if (isGridComplete(nextGrid, grid_resp)) {
      alert("Parabéns! Você completou o Sudoku!");
    }
  };

  const padRef = useRef<HTMLDivElement | null>(null);

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center gap-4 bg-slate-100 px-4 py-8 text-slate-900 sm:gap-6 sm:py-12">
      <BackButton onClick={() => setIsExitModalOpen(true)} />

      <ErrorsBadge errors={errors} maxErrors={MAX_ERRORS} />

      <TimerBadge isRunning={!isGameOver && !isExitModalOpen} />

      <h1 className="flex items-center justify-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
        <span>Modo Fácil</span>
        <FaSmile aria-hidden="true" className="text-emerald-600" />
      </h1>

      <Grid
        number={grid_resp}
        show={grid_show}
        userGrid={userGrid}
        selectedCell={selectedCell}
        onSelectCell={setSelectedCell}
        ignoreOutsideRef={padRef}
      />

      <NumberPad
        padRef={padRef}
        onSelectNumber={handleSelectNumber}
        disabled={!selectedCell || isGameOver}
      />

      <ConfirmExitModal
        isOpen={isExitModalOpen}
        onCancel={() => setIsExitModalOpen(false)}
        onConfirm={() => navigate("/")}
      />
    </main>
  );
}