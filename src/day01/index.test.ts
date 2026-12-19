import { test } from "node:test";
import assert from "node:assert/strict";
import { part1, part2 } from "./index.ts";

const example = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`.trim();

test("day 1 part 1", () => {
  assert.equal(part1(example), 186276);
});

test.skip("day 1 part 2", () => {
  assert.equal(part2(example), 0);
});
