import { lines } from "../utils/index.ts";

export function part1(input: string) {
  const rows = lines(input);
  const rowInts = rows.map((row) => parseInt(row, 10));

  const occurrences = rowInts.reduce((acc, row) => {
    const existingCount = acc.get(row) ?? 0;
    acc.set(row, existingCount + 1);
    return acc;
  }, new Map<number, number | undefined>());

  const sortedOccurrences = [...occurrences.entries()].sort(
    (left, right) => (right[1] ?? 0) - (left[1] ?? 0),
  );
  return sortedOccurrences.slice(0, 3).reduce((acc, [num]) => acc * num, 1);
}

export function part2(input: string) {
  const rows = lines(input);
  const rowInts = rows.map((row) => parseInt(row, 10));

  const occurrences = rowInts.reduce((acc, row) => {
    const existingCount = acc.get(row) ?? 0;
    acc.set(row, existingCount + 1);
    return acc;
  }, new Map<number, number | undefined>());

  const sortedOccurrences = [...occurrences.entries()].sort(
    (left, right) => (left[1] ?? 0) - (right[1] ?? 0),
  );
  return sortedOccurrences.slice(0, 3).reduce((acc, [num]) => acc * num, 1);
}
