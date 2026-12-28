export type CellValue = number | null;
export type UserGrid = CellValue[][];
export type CellCoord = { row: number; col: number };

export const MAX_ERRORS = 3;

export function createUserGrid(answerGrid: number[][], showGrid: number[][]): UserGrid {
  return answerGrid.map((row, r) =>
    row.map((val, c) => (showGrid[r]?.[c] === 1 ? val : null))
  );
}

export function checkCellInput(
  answerGrid: number[][],
  row: number,
  col: number,
  value: number,
  currentErrors: number
) {
  if (value === answerGrid[row]?.[col]) {
    return { isCorrect: true, errors: currentErrors, isGameOver: false };
  }

  const errors = currentErrors + 1;
  return { isCorrect: false, errors, isGameOver: errors >= MAX_ERRORS };
}

export function setUserGridCell(
  userGrid: UserGrid,
  showGrid: number[][],
  row: number,
  col: number,
  value: CellValue
): UserGrid {
  if (showGrid[row]?.[col] === 1 || userGrid[row]?.[col] === value) {
    return userGrid;
  }

  const nextGrid = userGrid.slice();
  const nextRow = userGrid[row].slice();
  nextRow[col] = value;
  nextGrid[row] = nextRow;
  return nextGrid;
}

export function isGridComplete(userGrid: UserGrid, answerGrid: number[][]): boolean {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (userGrid[r][c] !== answerGrid[r][c]) return false;
    }
  }
  return true;
}