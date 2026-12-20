import { test } from "node:test";
import assert from "node:assert/strict";
import { part1, part2 } from "./index.ts";

const example = `roygbvroygbvroygbv`.trim();

test.skip("day 2 part 1", () => {
  assert.equal(part1(example), 35);
});

test("day 2 part 2", () => {
  assert.equal(part2(example), 103);
});
