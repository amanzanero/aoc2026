import { lines } from "../utils/index.ts";

const DISTANCES = new Map<string, number>([
  ["r", 0],
  ["o", 1],
  ["y", 2],
  ["g", 3],
  ["b", 4],
  ["v", 5],
]);

const size = [...DISTANCES.values()].length;

function distance(from: number, to: number) {
  if (from < to) {
    return to - from;
  } else {
    const remainder = size - from;
    return remainder + to;
  }
}

export function part1(input: string) {
  const instructions = input.trim().split("");

  let totalDistance = 0;
  let prevValue = 0;

  for (const color of instructions) {
    const next = DISTANCES.get(color) ?? 0;
    totalDistance += distance(prevValue, next);
    prevValue = next;
  }

  return totalDistance;
}

export function part2(input: string) {
  const instructions = input.trim().split("");

  const counts = instructions.reduce((acc, curr) => {
    const currCount = acc.get(curr) ?? 0;
    acc.set(curr, currCount + 1);
    return acc;
  }, new Map<string, number>());

  let rearranged = "";
  let prev = 0;
  while (counts.size != 0) {
    const sortedCountEntries = [...counts.entries()].sort((left, right) => {
      const leftDistance = distance(prev, DISTANCES.get(left[0]) ?? 0);
      const rightDistance = distance(prev, DISTANCES.get(right[0]) ?? 0);
      return rightDistance - leftDistance;
    });

    const [furthestColor, count] = sortedCountEntries[0];
    rearranged += furthestColor.repeat(count);

    prev = DISTANCES.get(furthestColor) ?? 0;
    counts.delete(furthestColor);
  }

  return part1(rearranged);
}
