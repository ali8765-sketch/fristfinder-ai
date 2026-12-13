// Second, independently authored synthetic test set, scored once after development.
const assert = require("node:assert/strict");
const F = require("./engine.js");
const cases = require("./holdout.json");
const stats = { dated: 0, returned: 0, exact: 0, flags: 0, quiet: 0, falseDates: 0 };
for (const [text, label, iso] of cases) {
  assert(!F.training.some(([x]) => x.toLowerCase() === text.toLowerCase()));
  const rows = F.analyze(text);
  const dated = rows.filter((r) => r.date);
  for (const r of rows) {
    assert.equal(text.slice(r.start, r.start + r.quote.length), r.quote);
    if (r.date) assert(r.raw && r.quote.includes(r.raw));
  }
  if (iso) {
    stats.dated++;
    if (dated.length) stats.returned++;
    if (dated.length === 1 && dated[0].role === label && dated[0].date === iso) {
      stats.exact++;
      continue;
    }
  } else if (label === "review" && rows.length && rows.every((r) => r.role === "review")) {
    stats.flags++;
    continue;
  } else if (label === "other" && rows.length === 0) {
    stats.quiet++;
    continue;
  }
  if (dated.length) stats.falseDates++;
  console.log(
    text,
    "Expected",
    label,
    iso,
    "got",
    rows.map((r) => [r.role, r.date]),
  );
}
console.log(cases.length, "examples", stats);
