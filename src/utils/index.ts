export const lines = (input: string) => input.trimEnd().split("\n");
export const blocks = (input: string) => input.trimEnd().split("\n\n");
export const ints = (s: string) => (s.match(/-?\d+/g) ?? []).map(Number);
export const grid = (input: string) => lines(input).map((l) => l.split(""));
export const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
export const product = (xs: number[]) => xs.reduce((a, b) => a * b, 1);

export const DIRS4 = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
] as const;
export const DIRS8 = [...DIRS4, [1, 1], [1, -1], [-1, 1], [-1, -1]] as const;
