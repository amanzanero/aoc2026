import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { getInput, pad } from "../src/utils/input.ts";

const day = Number(process.argv[2]);
if (!day) {
  console.error("Usage: npm run day -- <day>");
  process.exit(1);
}

const mod = await import(
  pathToFileURL(join(import.meta.dirname, "..", "src", `day${pad(day)}`, "index.ts")).href
);
const input = await getInput(day);

for (const part of ["part1", "part2"] as const) {
  const t = performance.now();
  const answer = mod[part](input);
  console.log(`${part}: ${answer}  (${(performance.now() - t).toFixed(1)}ms)`);
}
