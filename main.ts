import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "By December 2027, AI agents will outbuy every Bitcoin ETF combined, drive Bitcoin past $500,000, and leave Wall Street begging software for liquidity.";
const characterCount = Array.from(line).length;
assert(characterCount >= 1 && characterCount <= 180, "Entry must contain 1–180 characters.");
assert(line.trim().length > 0, "Entry must not be only whitespace.");
assert.equal(line, line.trim(), "Entry must not contain leading or trailing whitespace.");
assert(!/[\r\n]/u.test(line), "Entry must stay on one line.");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
