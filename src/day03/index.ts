import { grid } from "../utils/index.ts";

export function part1(input: string) {
  const squareGrid = grid(input);

  const cornerMap = new Map<number, Set<number>>();
  let x = 0;
  for (const row of squareGrid) {
    let y = 0;
    for (const col of row) {
      if (col === "#") {
        const currentList = cornerMap.get(x) ?? new Set();
        currentList.add(y);
        cornerMap.set(x, currentList);
      }
      y++;
    }
    x++;
  }

  let totalSquares = 0;

  for (const [row, columns] of cornerMap.entries()) {
    let currColumns = [...columns];

    while (currColumns.length >= 2) {
      const left = currColumns[0];

      for (const right of currColumns.slice(1)) {
        const dist = right - left;
        const rowToCheck = cornerMap.get(row + dist);
        if (rowToCheck?.has(left) && rowToCheck?.has(right)) {
          totalSquares += 1;
        }
      }

      currColumns = currColumns.slice(1);
    }
  }

  return totalSquares;
}

export function part2(input: string) {
  return 0;
}
