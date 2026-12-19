import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const YEAR = 2026;
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

export const pad = (day: number) => String(day).padStart(2, "0");

/** Returns your puzzle input, downloading and caching it in inputs/ on first use. */
export async function getInput(day: number): Promise<string> {
  const file = join(ROOT, "inputs", `${pad(day)}.txt`);
  if (existsSync(file)) return readFileSync(file, "utf8");

  const unlock = Date.UTC(YEAR, 11, day, 5); // midnight US Eastern
  if (Date.now() < unlock) throw new Error(`Day ${day} isn't unlocked yet.`);

  const session = process.env.AOC_SESSION;
  if (!session)
    throw new Error("Set AOC_SESSION in .env (see .env.example), or paste your input into " + file);

  const res = await fetch(`https://adventofcode.com/${YEAR}/day/${day}/input`, {
    headers: {
      Cookie: `session=${session}`,
      "User-Agent": process.env.AOC_USER_AGENT || "aoc2026 typescript template",
    },
  });
  if (!res.ok)
    throw new Error(`Failed to fetch input (${res.status}): ${(await res.text()).trim()}`);

  const text = await res.text();
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
  return text;
}
