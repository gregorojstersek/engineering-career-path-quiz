// Run with node score.test.mjs. Use the same scoring code as the offline page.
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("./docs/index.html", import.meta.url), "utf8");
const rules = html.match(/<script id="rules">([\s\S]*?)<\/script>/)[1];
const { statements, score } = runInNewContext(rules + "\n({ statements, score })");

// One-based positions from the supplied scoring key.
const positions = {
  IC: [3, 5, 9, 10, 13, 16, 18],
  M: [1, 2, 6, 8, 12, 17, 19],
  A: [4, 7, 11, 14, 15, 20, 21]
};
const keys = Object.keys(positions);
assert.equal(statements.length, 21);
assert.equal(new Set(statements.map(([, text]) => text)).size, 21);
for (const key of keys) {
  for (const index of positions[key]) assert.equal(statements[index - 1][0], key);
}

const combinations = 2 ** statements.length;
for (let mask = 0; mask < combinations; mask++) {
  const selected = statements.filter((_, i) => mask & (1 << i));
  const { totals, winners } = score(selected);
  let highest = 0;
  for (const key of keys) {
    const expected = positions[key].filter(index => mask & (1 << (index - 1))).length;
    assert.equal(totals[key], expected);
    highest = Math.max(highest, expected);
  }
  const expectedWinners = keys.filter(key => highest !== 0 && totals[key] === highest);
  assert.equal(winners.join(), expectedWinners.join());
}
console.log("Passed all " + combinations + " answer combinations.");
