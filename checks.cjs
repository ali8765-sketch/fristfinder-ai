// External acceptance checks, separate from the benchmark.
const { strict: assert } = require("node:assert");
const { analyze } = require("./engine.js");
const fixtures = [
  ["Ausgestellt am 03.12.2026, gültig bis auf Widerruf.", "review", ""],
  ["Bitte überweisen Sie den Beitrag bis zum 2027-01-15T10:00.", "review", ""],
  ["Ausgestellt am 03.12.2026", "issued", "2026-12-03"],
  ["Bitte überweisen Sie den Semesterbeitrag bis zum 15.01.2027.", "due", "2027-01-15"],
  ["Ihr Beratungstermin findet am 22. Januar 2027 statt.", "appointment", "2027-01-22"],
  ["Reichen Sie den Versicherungsnachweis innerhalb von zwei Wochen nach Erhalt ein.", "review", ""],
  ["Der Termin am 03.02.2027 fällt aus.", "review", ""],
  ["Bitte überweisen Sie den Beitrag bis 28.02.2027 oder 01/03/2027.", "review", ""],
  ["Die Bewerbungsfrist endet am 29.02.2028.", "due", "2028-02-29"],
  ["Die Bewerbungsfrist endet am 29.02.2027.", "review", ""],
  ["Bitte überweisen Sie den Beitrag bis 28.02.2027 oder 01.03.2027.", "review", ""],
  ["Ihr Termin am 03.05.2027 entfällt.", "review", ""],
  ["Bitte überweisen Sie den Semesterbeitrag bis zum 15.01.", "review", ""],
  ["Frist bis zum Semesterende", "review", ""],
];
for (const [s, role, date] of fixtures) {
  const rows = analyze(s);
  assert.deepEqual(
    rows.map((r) => [r.role, r.date]),
    [[role, date]],
    s,
  );
}
const repeat = fixtures[1][0];
const input = "📅\r\n" + repeat + "\n" + repeat;
assert.deepEqual(
  analyze(input).map((r) => r.start),
  [input.indexOf(repeat), input.lastIndexOf(repeat)],
);
assert.deepEqual(analyze(""), []);
console.log("Passed", fixtures.length, "letter checks plus repeated offsets and empty input.");
