import { useEffect, useState } from "react";

type TimerBadgeProps = {
  isRunning?: boolean;
};

function formatElapsedTime(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");

  if (hours > 0) {
    const hh = String(hours).padStart(2, "0");
    return `${hh}:${mm}:${ss}`;
  }

  return `${mm}:${ss}`;
}

export default function TimerBadge({ isRunning = true }: TimerBadgeProps) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isRunning]);

  const formatted = formatElapsedTime(elapsedSeconds);

  return (
    <div
      aria-label={`Tempo decorrido: ${formatted}`}
      className="fixed top-16 right-4 z-20 flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-semibold text-slate-800 shadow-sm select-none"
    >
      <span className="text-xs font-medium text-slate-500">Tempo</span>
      <span className="tabular-nums">{formatted}</span>
    </div>
  );
}