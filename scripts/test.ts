import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { pad } from "../src/utils/input.ts";

// npm test            -> all days
// npm test -- 3       -> only src/day03
// npm test -- 3 5     -> days 3 and 5
const days = process.argv.slice(2).map(Number);
if (days.some((d) => !Number.isInteger(d) || d < 1)) {
  console.error("Usage: npm test -- [day ...]");
  process.exit(1);
}

const root = join(import.meta.dirname, "..");
const patterns = days.length
  ? days.map((d) => {
      const dir = `src/day${pad(d)}`;
      if (!existsSync(join(root, dir))) {
        console.error(`${dir} doesn't exist. Create it with: npm run new -- ${d}`);
        process.exit(1);
      }
      return `${dir}/**/*.test.ts`;
    })
  : ["src/**/*.test.ts"];

const { status } = spawnSync(process.execPath, ["--import", "tsx", "--test", ...patterns], {
  cwd: root,
  stdio: "inherit",
});
process.exit(status ?? 1);
