import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { getInput, pad } from "../src/utils/input.ts";

const day = Number(process.argv[2]);
if (!day) {
  console.error("Usage: npm run new -- <day>");
  process.exit(1);
}

const dir = join(import.meta.dirname, "..", "src", `day${pad(day)}`);
if (existsSync(dir)) {
  console.log(`${dir} already exists`);
} else {
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, "index.ts"),
    `import { lines } from "../utils/index.ts";

export function part1(input: string) {
  const rows = lines(input);
  return 0;
}

export function part2(input: string) {
  return 0;
}
`,
  );
  writeFileSync(
    join(dir, "index.test.ts"),
    `import { test } from "node:test";
import assert from "node:assert/strict";
import { part1, part2 } from "./index.ts";

const example = \`
\`.trim();

test("day ${day} part 1", () => {
  assert.equal(part1(example), 0);
});

test.skip("day ${day} part 2", () => {
  assert.equal(part2(example), 0);
});
`,
  );
  console.log(`Created src/day${pad(day)}/`);
}

try {
  await getInput(day);
  console.log(`Input saved to inputs/${pad(day)}.txt`);
} catch (e) {
  console.log(`Input not fetched: ${(e as Error).message}`);
}
