import { test } from "node:test";
import assert from "node:assert/strict";
import { part1, part2 } from "./index.ts";

const example = `#####
#####
#####
#####
#####
`.trim();

test("day 3 part 1", () => {
  assert.equal(part1(example), 30);
});

test.skip("day 3 part 2", () => {
  assert.equal(part2(example), 0);
});
