"use strict";

const assert = require("node:assert/strict");
const mod = require("./engine.js");
const Frist = mod && mod.Frist ? mod.Frist : mod;

assert.ok(Frist && typeof Frist === "object", "engine.js must export Frist");
assert.ok(Array.isArray(Frist.training), "Frist.training must be an array");
assert.strictEqual(typeof Frist.predict, "function", "Frist.predict must be a function");
assert.strictEqual(typeof Frist.analyze, "function", "Frist.analyze must be a function");
assert.strictEqual(typeof Frist.baseline, "function", "Frist.baseline must be a function");

const LABELS = Object.freeze(["due", "appointment", "issued", "action", "other"]);
const THRESHOLDS = Object.freeze([0.5, 0.6, 0.68, 0.75, 0.85]);
const DEFAULT_T = 0.68;

const deepFreeze = (obj) => {
  Object.freeze(obj);
  for (const v of Object.values(obj)) {
    if (v && typeof v === "object" && !Object.isFrozen(v)) deepFreeze(v);
  }
  return obj;
};

const EVAL_SET = deepFreeze([
  // due (11: 8 dated, 3 undated)
  {
    id: "D01",
    label: "due",
    iso: "2026-07-15",
    text: "Die Rückmeldung für das Wintersemester muss spätestens bis zum 15.07.2026 erfolgen.",
  },
  {
    id: "D02",
    label: "due",
    iso: "2026-08-31",
    text: "Ihre Masterarbeit ist verbindlich bis zum 31.08.2026 im Prüfungsamt einzureichen.",
  },
  {
    id: "D03",
    label: "due",
    iso: "2026-09-10",
    text: "Der Semesterbeitrag ist fristgerecht bis zum 10.09.2026 auf das Hochschulkonto zu überweisen.",
  },
  {
    id: "D04",
    label: "due",
    iso: "2026-10-05",
    text: "Anträge auf Nachteilsausgleich müssen bis zum 05.10.2026 schriftlich vorliegen.",
  },
  {
    id: "D05",
    label: "due",
    iso: "2026-11-20",
    text: "Die Nachreichung beglaubigter Zeugniskopien ist letztmalig bis zum 20.11.2026 möglich.",
  },
  {
    id: "D06",
    label: "due",
    iso: "2026-06-30",
    text: "Ein Widerspruch gegen diesen Prüfungsbescheid kann bis zum 30.06.2026 eingelegt werden.",
  },
  {
    id: "D07",
    label: "due",
    iso: "2026-12-01",
    text: "Bitte beachten Sie die Ausschlussfrist am 01.12.2026 für die Bewerbung um das Deutschlandstipendium.",
  },
  {
    id: "D08",
    label: "due",
    iso: "2027-01-15",
    text: "Die Beurlaubung für das kommende Semester muss bis spätestens 15. Januar 2027 beantragt werden.",
  },
  {
    id: "D09",
    label: "due",
    iso: null,
    text: "Die verbindliche Abgabefrist für den Praktikumsbericht darf nicht überschritten werden.",
  },
  {
    id: "D10",
    label: "due",
    iso: null,
    text: "Eine verspätete Einreichung der Unterlagen führt zum Ausschluss vom Vergabeverfahren.",
  },
  {
    id: "D11",
    label: "due",
    iso: null,
    text: "Die gesetzliche Rückmeldefrist gilt für alle eingeschriebenen Studierenden ohne Ausnahme.",
  },

  // appointment (11: 8 dated, 3 undated)
  {
    id: "P01",
    label: "appointment",
    iso: "2026-07-22",
    text: "Ihr persönlicher Einschreibungstermin im Studierendensekretariat findet am 22.07.2026 um 10:30 Uhr statt.",
  },
  {
    id: "P02",
    label: "appointment",
    iso: "2026-08-14",
    text: "Die mündliche Abschlussprüfung im Modul Strafrecht ist für den 14.08.2026 angesetzt.",
  },
  {
    id: "P03",
    label: "appointment",
    iso: "2026-09-03",
    text: "Wir laden Sie am 03.09.2026 um 14:00 Uhr zum Auswahlgespräch im Dekanat ein.",
  },
  {
    id: "P04",
    label: "appointment",
    iso: "2026-10-12",
    text: "Die obligatorische Sicherheitsunterweisung im Chemielabor erfolgt am 12.10.2026 in Hörsaal B.",
  },
  {
    id: "P05",
    label: "appointment",
    iso: "2026-11-06",
    text: "Ihr Beratungstermin bei der Zentralen Studienberatung wurde für den 06.11.2026 reserviert.",
  },
  {
    id: "P06",
    label: "appointment",
    iso: "2026-06-19",
    text: "Die Klausureinsicht für Analysis II findet am 19.06.2026 im Raum 204 statt.",
  },
  {
    id: "P07",
    label: "appointment",
    iso: "2026-12-08",
    text: "Ihre Verteidigung der Dissertation ist auf den 08.12.2026 um 11:00 Uhr terminiert.",
  },
  {
    id: "P08",
    label: "appointment",
    iso: "2027-02-04",
    text: "Die feierliche Zeugnisvergabe im Audimax ist für den 4. Februar 2027 geplant.",
  },
  {
    id: "P09",
    label: "appointment",
    iso: null,
    text: "Die persönliche Vorsprache im Prüfungsamt erfolgt ausschließlich nach vorheriger Terminvergabe.",
  },
  {
    id: "P10",
    label: "appointment",
    iso: null,
    text: "Der Prüfungstermin wird rechtzeitig durch den Vorsitzenden des Prüfungsausschusses bekannt gegeben.",
  },
  {
    id: "P11",
    label: "appointment",
    iso: null,
    text: "Ihr Gesprächstermin mit dem Fachstudienberater findet in Präsenz im Hauptgebäude statt.",
  },

  // issued (11: 8 dated, 3 undated)
  {
    id: "I01",
    label: "issued",
    iso: "2026-05-11",
    text: "Dieser Zulassungsbescheid wurde am 11.05.2026 vom Immatrikulationsamt ausgestellt.",
  },
  {
    id: "I02",
    label: "issued",
    iso: "2026-06-02",
    text: "Bezugnehmend auf unseren Gebührenbescheid vom 02.06.2026 teilen wir Ihnen den neuen Stand mit.",
  },
  {
    id: "I03",
    label: "issued",
    iso: "2026-07-01",
    text: "Die Immatrikulationsbescheinigung trägt das Ausstellungsdatum 01.07.2026.",
  },
  {
    id: "I04",
    label: "issued",
    iso: "2026-08-05",
    text: "Das vorliegende Zeugnis über den Bachelorabschluss wurde am 05.08.2026 ausgefertigt.",
  },
  {
    id: "I05",
    label: "issued",
    iso: "2026-09-18",
    text: "Mit Schreiben vom 18.09.2026 hat der Prüfungsausschuss Ihren Antrag genehmigt.",
  },
  {
    id: "I06",
    label: "issued",
    iso: "2026-10-21",
    text: "Diese Bescheinigung nach Paragraph 48 BAföG wurde am 21.10.2026 erstellt.",
  },
  {
    id: "I07",
    label: "issued",
    iso: "2026-11-03",
    text: "Der Leistungsnachweis wurde vom Zentralen Prüfungsamt am 03.11.2026 offiziell besiegelt.",
  },
  {
    id: "I08",
    label: "issued",
    iso: "2026-04-27",
    text: "Die Exmatrikulationsurkunde datiert vom 27. April 2026.",
  },
  {
    id: "I09",
    label: "issued",
    iso: null,
    text: "Dieser Bescheid wurde maschinell erstellt und ist ohne eigenhändige Unterschrift gültig.",
  },
  {
    id: "I10",
    label: "issued",
    iso: null,
    text: "Die amtliche Bescheinigung wurde durch das Studierendensekretariat ordnungsgemäß ausgefertigt.",
  },
  {
    id: "I11",
    label: "issued",
    iso: null,
    text: "Das vorliegende Schreiben dokumentiert den offiziellen Beschluss des Fakultätsrats.",
  },

  // action (11)
  {
    id: "A01",
    label: "action",
    iso: null,
    text: "Bitte laden Sie Ihren aktuellen Krankenversicherungsnachweis im Campusportal hoch.",
  },
  {
    id: "A02",
    label: "action",
    iso: null,
    text: "Aktualisieren Sie umgehend Ihre Postanschrift in den persönlichen Stammdaten.",
  },
  {
    id: "A03",
    label: "action",
    iso: null,
    text: "Reichen Sie das unterschriebene Formblatt im Original beim Prüfungsamt ein.",
  },
  {
    id: "A04",
    label: "action",
    iso: null,
    text: "Aktivieren Sie Ihr universitäres E-Mail-Postfach über das Identitätsmanagement.",
  },
  {
    id: "A05",
    label: "action",
    iso: null,
    text: "Bestätigen Sie die Annahme Ihres Studienplatzes verbindlich im Bewerbungsportal.",
  },
  {
    id: "A06",
    label: "action",
    iso: null,
    text: "Holen Sie Ihren neuen Studierendenausweis an der Ausgabestelle der Bibliothek ab.",
  },
  {
    id: "A07",
    label: "action",
    iso: null,
    text: "Überprüfen Sie Ihre verbuchten Prüfungsleistungen sorgfältig auf Vollständigkeit.",
  },
  {
    id: "A08",
    label: "action",
    iso: null,
    text: "Melden Sie sich eigenständig über das Online-System für die gewünschten Übungsgruppen an.",
  },
  {
    id: "A09",
    label: "action",
    iso: null,
    text: "Fügen Sie Ihrem Antrag eine beglaubigte Übersetzung der Hochschulzugangsberechtigung bei.",
  },
  {
    id: "A10",
    label: "action",
    iso: null,
    text: "Senden Sie die unterzeichnete Datenschutzvereinbarung per Hauspost an das Dekanat.",
  },
  {
    id: "A11",
    label: "action",
    iso: null,
    text: "Beantragen Sie bei Verlust Ihrer Campuscard unverzüglich eine Sperrung im Rechenzentrum.",
  },

  // other (11)
  {
    id: "O01",
    label: "other",
    iso: null,
    text: "Wir begrüßen Sie herzlich an der Philosophischen Fakultät und wünschen einen erfolgreichen Studienstart.",
  },
  {
    id: "O02",
    label: "other",
    iso: null,
    text: "Das Studierendensekretariat befindet sich im Erdgeschoss des Verwaltungsgebäudes am Campus Nord.",
  },
  {
    id: "O03",
    label: "other",
    iso: null,
    text: "Bei allgemeinen Rückfragen steht Ihnen unsere telefonische Hotline montags bis donnerstags zur Verfügung.",
  },
  {
    id: "O04",
    label: "other",
    iso: null,
    text: "Die Universitätsbibliothek bietet kostenfreie Arbeitsplätze sowie umfangreiche digitale Datenbanken.",
  },
  {
    id: "O05",
    label: "other",
    iso: null,
    text: "Für die Richtigkeit der Angaben im Vorlesungsverzeichnis sind die jeweiligen Fachbereiche verantwortlich.",
  },
  {
    id: "O06",
    label: "other",
    iso: null,
    text: "Der Semesterbeitrag setzt sich aus dem Sozialbeitrag und dem Beitrag für das Semesterticket zusammen.",
  },
  {
    id: "O07",
    label: "other",
    iso: null,
    text: "Mit freundlichen Grüßen verbleibt das Team des Akademischen Auslandsamts.",
  },
  {
    id: "O08",
    label: "other",
    iso: null,
    text: "Die Rechtsbehelfsbelehrung finden Sie vollständig abgedruckt auf der Rückseite dieses Schreibens.",
  },
  {
    id: "O09",
    label: "other",
    iso: null,
    text: "Alle Angaben in diesem Merkblatt dienen ausschließlich der unverbindlichen Vorabinformation.",
  },
  {
    id: "O10",
    label: "other",
    iso: null,
    text: "Das Studierendenwerk betreibt mehrere Mensen und Wohnheime im gesamten Stadtgebiet.",
  },
  {
    id: "O11",
    label: "other",
    iso: null,
    text: "Die Verarbeitung Ihrer personenbezogenen Daten erfolgt gemäß der geltenden Datenschutzgrundverordnung.",
  },
]);

const TRICKY_SET = deepFreeze([
  {
    id: "T01",
    kind: "relative",
    text: "Bitte reichen Sie den Antrag innerhalb von zwei Wochen nach Erhalt dieses Schreibens ein.",
  },
  {
    id: "T02",
    kind: "relative",
    text: "Ihr Beratungstermin findet am kommenden Freitag im Raum 108 statt.",
  },
  {
    id: "T03",
    kind: "invalid",
    text: "Die Nachfrist für die Einreichung der Unterlagen endet am 31.02.2026.",
  },
  {
    id: "T04",
    kind: "invalid",
    text: "Ihr Prüfungsbescheid wurde am 30.02.2026 durch das Dekanat ausgestellt.",
  },
  {
    id: "T05",
    kind: "multi",
    text: "Gemäß Bescheid vom 04.05.2026 ist der Beitrag bis zum 18.06.2026 zu begleichen.",
  },
  {
    id: "T06",
    kind: "multi",
    text: "Die Prüfungen finden am 12.07.2026 sowie alternativ am 26.07.2026 im Hörsaalzentrum statt.",
  },
  {
    id: "T07",
    kind: "negation",
    text: "Eine Rückmeldung bis zum 15.08.2026 ist für beurlaubte Studierende nicht erforderlich.",
  },
  {
    id: "T08",
    kind: "negation",
    text: "Der ursprünglich für den 09.09.2026 geplante Termin wurde ersatzlos abgesagt.",
  },
  {
    id: "T09",
    kind: "no_year",
    text: "Bitte reichen Sie die fehlenden Nachweise spätestens bis zum 15.07. ein.",
  },
  {
    id: "T10",
    kind: "no_year",
    text: "Die Einführungsveranstaltung findet am 12. Oktober im Audimax statt.",
  },
  {
    id: "T11",
    kind: "historical",
    text: "Die Universität wurde am 18.10.1818 gegründet und blickt auf eine lange Tradition zurück.",
  },
  {
    id: "T12",
    kind: "historical",
    text: "Die ursprüngliche Prüfungsordnung trat am 01.10.1998 in Kraft und gilt nicht mehr.",
  },
  {
    id: "T13",
    kind: "unsupported",
    text: "Der Abgabetermin für den Projektbericht liegt in KW 42/2026.",
  },
  {
    id: "T14",
    kind: "unsupported",
    text: "Die Frist für das Austauschprogramm endet laut Partnerhochschule am 08/15/2026.",
  },
]);

const normText = (s) => String(s).trim().toLowerCase().replace(/\s+/g, " ");
const trainSet = new Set(Frist.training.map(([t]) => normText(t)));

assert.ok(EVAL_SET.length >= 50, "EVAL_SET must have at least 50 sentences");
assert.ok(TRICKY_SET.length >= 12, "TRICKY_SET must have at least 12 cases");
for (const lbl of LABELS) {
  const n = EVAL_SET.filter((x) => x.label === lbl).length;
  assert.strictEqual(n, EVAL_SET.length / LABELS.length, `Class ${lbl} must be balanced`);
}
for (const x of [...EVAL_SET, ...TRICKY_SET]) {
  assert.ok(!trainSet.has(normText(x.text)), `Eval item ${x.id} overlaps Frist.training`);
}

const MONTHS = {
  januar: 1,
  jan: 1,
  februar: 2,
  feb: 2,
  märz: 3,
  maerz: 3,
  mär: 3,
  april: 4,
  apr: 4,
  mai: 5,
  juni: 6,
  jun: 6,
  juli: 7,
  jul: 7,
  august: 8,
  aug: 8,
  september: 9,
  sept: 9,
  sep: 9,
  oktober: 10,
  okt: 10,
  november: 11,
  nov: 11,
  dezember: 12,
  dez: 12,
};

function toValidIso(y, m, d) {
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
  return `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function extractIsoDates(str) {
  const found = new Set();
  const s = String(str);
  for (const m of s.matchAll(/\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b/g)) {
    const iso = toValidIso(+m[3], +m[2], +m[1]);
    if (iso) found.add(iso);
  }
  for (const m of s.matchAll(/\b(\d{4})-(\d{2})-(\d{2})\b/g)) {
    const iso = toValidIso(+m[1], +m[2], +m[3]);
    if (iso) found.add(iso);
  }
  for (const m of s.matchAll(/\b(\d{1,2})\.\s*([A-Za-zÄÖÜäöü]+)\.?\s+(\d{4})\b/g)) {
    const mo = MONTHS[m[2].toLowerCase()];
    if (mo) {
      const iso = toValidIso(+m[3], mo, +m[1]);
      if (iso) found.add(iso);
    }
  }
  return [...found];
}

function normalizeAnalyze(rows) {
  return rows.map(({ role, date, quote, raw, score }) => ({
    label: role,
    iso: date || null,
    quote,
    rawDate: raw || null,
    score,
  }));
}

function checkProvenance(text, rec, id, t, violations) {
  if (typeof rec.quote !== "string" || rec.quote.length === 0 || !text.includes(rec.quote)) {
    violations.push(`${id}@${t}: quote not exact substring of input`);
  }
  if (rec.rawDate != null) {
    if (
      typeof rec.rawDate !== "string" ||
      !text.includes(rec.rawDate) ||
      (rec.quote && !rec.quote.includes(rec.rawDate))
    ) {
      violations.push(`${id}@${t}: rawDate "${rec.rawDate}" missing from quote/text`);
    }
  }
  if (rec.iso != null) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(rec.iso));
    const valid = m ? toValidIso(+m[1], +m[2], +m[3]) : null;
    if (!valid) {
      violations.push(`${id}@${t}: invalid ISO "${rec.iso}"`);
    } else {
      const quoteDates = rec.quote ? extractIsoDates(rec.quote) : [];
      if (!quoteDates.includes(valid)) {
        violations.push(`${id}@${t}: ISO ${valid} not grounded in quote`);
      }
    }
  }
}

function assertMetric(val, name) {
  assert.strictEqual(typeof val, "number", `${name} must be number`);
  assert.ok(Number.isFinite(val) && val >= 0 && val <= 1, `${name} out of [0,1]: ${val}`);
}

function evalClassifier(predictFn) {
  const cm = Object.fromEntries(LABELS.map((r) => [r, Object.fromEntries(LABELS.map((c) => [c, 0]))]));
  let correct = 0;
  const failures = [];
  for (const row of EVAL_SET) {
    const pred = predictFn(row.text);
    assert.ok(LABELS.includes(pred), `Invalid predicted label: ${pred}`);
    cm[row.label][pred] += 1;
    if (pred === row.label) correct += 1;
    else failures.push({ id: row.id, gold: row.label, pred, text: row.text });
  }
  const accuracy = correct / EVAL_SET.length;
  const perClass = {};
  let f1Sum = 0;
  for (const lbl of LABELS) {
    const tp = cm[lbl][lbl];
    const fp = LABELS.reduce((s, r) => s + (r === lbl ? 0 : cm[r][lbl]), 0);
    const fn = LABELS.reduce((s, c) => s + (c === lbl ? 0 : cm[lbl][c]), 0);
    const p = tp + fp ? tp / (tp + fp) : 0;
    const r = tp + fn ? tp / (tp + fn) : 0;
    const f1 = p + r ? (2 * p * r) / (p + r) : 0;
    perClass[lbl] = { p, r, f1 };
    f1Sum += f1;
  }
  const macroF1 = f1Sum / LABELS.length;
  assertMetric(accuracy, "accuracy");
  assertMetric(macroF1, "macroF1");
  return { accuracy, macroF1, perClass, cm, failures };
}

const baseRes = evalClassifier((s) => {
  const r = Frist.baseline(s);
  return typeof r === "string" ? r : r.label;
});

const rawRes = evalClassifier((s) => {
  const r = Frist.predict(s);
  assert.ok(r && typeof r === "object", "predict must return object");
  assert.ok(
    typeof r.score === "number" && Number.isFinite(r.score),
    "predict.score must be finite number",
  );
  return r.label;
});

const datedGold = EVAL_SET.filter(
  (x) => x.iso !== null && ["due", "appointment", "issued"].includes(x.label),
);
const provViolations = [];
const e2eRows = [];
let defaultDatedFails = [];
let defaultFalseConfident = [];

for (const t of THRESHOLDS) {
  let answered = 0,
    exact = 0,
    abstained = 0;
  const datedFails = [];
  for (const x of datedGold) {
    const recs = normalizeAnalyze(Frist.analyze(x.text, t));
    for (const r of recs) checkProvenance(x.text, r, x.id, t, provViolations);
    const dated = recs.filter((r) => r.iso != null);
    if (dated.length === 0) {
      abstained += 1;
      datedFails.push(`${x.id} gold=${x.label}/${x.iso} got=ABSTAIN`);
    } else {
      answered += 1;
      const hit = dated.length === 1 && dated[0].label === x.label && dated[0].iso === x.iso;
      if (hit) exact += 1;
      else {
        const desc = dated.map((r) => `${r.label}/${r.iso}`).join(",");
        datedFails.push(`${x.id} gold=${x.label}/${x.iso} got=${desc}`);
      }
    }
  }

  let trickyFalse = 0;
  const falseList = [];
  for (const x of TRICKY_SET) {
    const recs = normalizeAnalyze(Frist.analyze(x.text, t));
    for (const r of recs) checkProvenance(x.text, r, x.id, t, provViolations);
    const dated = recs.filter((r) => r.iso != null);
    if (dated.length > 0) {
      trickyFalse += 1;
      falseList.push(
        `${x.id}[${x.kind}] got=${dated.map((r) => `${r.label}/${r.iso}`).join(",")} | ${x.text}`,
      );
    }
  }

  const coverage = answered / datedGold.length;
  const selAcc = answered ? exact / answered : 1;
  const overallAcc = exact / datedGold.length;
  const trickySafe = (TRICKY_SET.length - trickyFalse) / TRICKY_SET.length;
  assertMetric(coverage, "coverage");
  assertMetric(selAcc, "selectiveAccuracy");
  assertMetric(overallAcc, "overallAccuracy");
  assertMetric(trickySafe, "trickySafeRate");

  e2eRows.push({ t, coverage, selAcc, overallAcc, abstained, trickyFalse, trickySafe });
  if (t === DEFAULT_T) {
    defaultDatedFails = datedFails;
    defaultFalseConfident = falseList;
  }
}

const pct = (n) => `${(n * 100).toFixed(1)}%`;
const fmtCM = (cm) => {
  const hdr = "gold\\pred   " + LABELS.map((l) => l.slice(0, 5).padStart(6)).join("");
  const lines = [hdr];
  for (const r of LABELS) {
    lines.push(r.padEnd(11) + LABELS.map((c) => String(cm[r][c]).padStart(6)).join(""));
  }
  return lines.join("\n");
};

console.log(
  `=== LOCKED EVAL (${EVAL_SET.length} balanced, ${datedGold.length} dated gold, ${TRICKY_SET.length} tricky, train=${Frist.training.length}) ===`,
);
console.log(
  `Keyword baseline : Acc=${pct(baseRes.accuracy)} MacroF1=${pct(baseRes.macroF1)} (errors=${baseRes.failures.length})`,
);
console.log(
  `Raw classifier   : Acc=${pct(rawRes.accuracy)} MacroF1=${pct(rawRes.macroF1)} (errors=${rawRes.failures.length})`,
);
console.log("\nPer-class F1 (baseline vs raw):");
for (const l of LABELS) {
  console.log(
    `  ${l.padEnd(11)} base=${pct(baseRes.perClass[l].f1)}  raw=${pct(rawRes.perClass[l].f1)}`,
  );
}
console.log("\nConfusion Matrix - Keyword Baseline:\n" + fmtCM(baseRes.cm));
console.log("\nConfusion Matrix - Raw Classifier:\n" + fmtCM(rawRes.cm));

if (rawRes.failures.length) {
  console.log("\nRaw Classifier Failed Examples (up to 10):");
  for (const f of rawRes.failures.slice(0, 10)) {
    console.log(`  ${f.id} gold=${f.gold} pred=${f.pred} | ${f.text}`);
  }
}

console.log("\n=== END-TO-END analyze(text, t) ===");
console.log("thresh | cov    | selAcc | allAcc | abstain | trickyFalse | trickySafe");
for (const r of e2eRows) {
  console.log(
    `${r.t.toFixed(2).padEnd(6)} | ${pct(r.coverage).padEnd(6)} | ${pct(r.selAcc).padEnd(6)} | ${pct(r.overallAcc).padEnd(6)} | ${String(r.abstained).padEnd(7)} | ${String(r.trickyFalse).padEnd(11)} | ${pct(r.trickySafe)}`,
  );
}

console.log(`\nDated Gold Failures @ t=${DEFAULT_T} (${defaultDatedFails.length}):`);
for (const s of defaultDatedFails) console.log("  " + s);

console.log(
  `\nFalse Confident Dates on Tricky Cases @ t=${DEFAULT_T} (${defaultFalseConfident.length}):`,
);
for (const s of defaultFalseConfident) console.log("  " + s);

console.log(`\nProvenance Violations: ${provViolations.length}`);
for (const v of provViolations.slice(0, 15)) console.log("  " + v);

assert.strictEqual(
  provViolations.length,
  0,
  `Exact quote/date provenance failed (${provViolations.length} violations)`,
);
