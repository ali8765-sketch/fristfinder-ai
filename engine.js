(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Frist = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var L = ["due", "appointment", "issued", "action", "other"];
  var T = {
    due: [
      "Überweisen Sie den Beitrag bis zum 28.02.2027.",
      "Die Frist für die Rückmeldung endet am 31. März 2027.",
      "Reichen Sie die Unterlagen spätestens bis 10.02.2027 ein.",
      "Anmeldeschluss ist der 1. Februar 2027.",
      "Bewerbungsfrist: 15. Juli 2027",
      "Der Antrag muss bis zum 30.04.2027 vorliegen.",
      "Die Zahlung ist bis spätestens 05.03.2027 fällig.",
      "Senden Sie das Formular nicht später als 20.01.2027 zurück.",
      "Abgabe der Bachelorarbeit bis 15. Juni 2027.",
      "Bitte melden Sie sich bis spätestens zum Semesterbeginn an.",
      "Die Einschreibefrist läuft am 15.09.2027 ab.",
      "Spätestens am 3. Mai 2027 muss die Gebühr bezahlt sein.",
      "Rückmeldefrist bis 15.02.2027",
      "Wir benötigen den Nachweis bis zum 14.03.2027.",
      "Die Anmeldung muss fristgerecht erfolgen.",
      "Der Abgabetermin ist der 12.12.2027.",
    ],
    appointment: [
      "Die Prüfung findet am 10.02.2027 um 9 Uhr statt.",
      "Wir laden Sie zum Gespräch am 04.03.2027 ein.",
      "Die Sprechstunde ist am 12. Januar 2027.",
      "Die Einführungsveranstaltung beginnt am 11.10.2027 im Hörsaal 3.",
      "Ihr Termin im Studierendensekretariat ist am 17.02.2027 um 10:30 Uhr.",
      "Das Beratungsgespräch findet am 8. April 2027 statt.",
      "Die Klausur wird am 25.03.2027 geschrieben.",
      "Bitte erscheinen Sie zum Termin am 02.02.2027 im Raum B12.",
      "Das Vorstellungsgespräch ist am 19.05.2027.",
      "Der Infotag findet am 6. Juni 2027 statt.",
      "Termin zur Immatrikulation: 14.09.2027, 11 Uhr",
      "Wir treffen uns am 9.11.2027 im Büro des Auslandsamts.",
      "Ihr Visumtermin findet am 3. August 2027 statt.",
      "Die Sprechstunde findet statt.",
    ],
    issued: [
      "Ausgestellt am 05.11.2026",
      "Datum: 20.10.2026",
      "Bonn, den 12.09.2026",
      "Dieses Schreiben wurde am 01.12.2026 erstellt.",
      "Bescheid vom 14. Mai 2026",
      "Ihr Antrag vom 03.08.2026 wurde bearbeitet.",
      "Erstellt am 30.06.2026",
      "Ausstellungsdatum 17.02.2026",
      "Schreiben vom 25. Oktober 2026",
      "Versendet am 08.01.2026",
      "Ihr Schreiben vom 11.11.2026 haben wir erhalten.",
      "Aachen, 02.02.2026",
      "Ausgestellt am 9. September 2026 in Köln",
    ],
    action: [
      "Bitte bringen Sie Ihren Reisepass mit.",
      "Laden Sie das Foto im Portal hoch.",
      "Füllen Sie das beigefügte Formular aus.",
      "Reichen Sie den Versicherungsnachweis ein.",
      "Bitte melden Sie sich im Studierendensekretariat.",
      "Legen Sie die beglaubigte Übersetzung vor.",
      "Senden Sie uns eine Kopie Ihres Visums.",
      "Bitte unterschreiben Sie den Antrag.",
      "Beantragen Sie Ihre Studienbescheinigung online.",
      "Aktualisieren Sie Ihre Adresse im Campus-Portal.",
      "Sie müssen eine Krankenversicherung nachweisen.",
      "Bitte antworten Sie auf diese E-Mail.",
      "Zahlen Sie die Gebühr innerhalb von 14 Tagen.",
      "Bitte kontaktieren Sie uns umgehend.",
      "Schicken Sie die Unterlagen innerhalb von zwei Wochen ein.",
    ],
    other: [
      "Mit freundlichen Grüßen",
      "Sehr geehrte Frau Müller,",
      "Hochschule Lindenstadt",
      "Betreff: Rückmeldung zum Sommersemester",
      "Das Studierendensekretariat ist montags geöffnet.",
      "Wir freuen uns auf Ihr Studium bei uns.",
      "Bei Fragen stehen wir Ihnen gern zur Verfügung.",
      "Der Termin am 05.02.2027 entfällt.",
      "Eine Rückmeldung ist nicht erforderlich.",
      "Die Mensa bietet täglich Mittagessen an.",
      "Weitere Informationen finden Sie auf unserer Webseite.",
      "Das Wintersemester beginnt im Oktober.",
      "Die Prüfung fand am 10.02.2026 statt.",
      "Sie haben den Beitrag bereits bezahlt.",
      "Ihre Studiengebühren betragen 350 Euro.",
      "Vielen Dank für Ihr Verständnis.",
      "Die Hochschule liegt in der Innenstadt.",
    ],
  };
  // Independently generated examples with longer university correspondence.
  var extra = {
    due: [
      "Die Rückmeldung zum Sommersemester muss spätestens bis zum 14.06.2026 im Studierendensekretariat eingegangen sein.",
      "Bitte reichen Sie Ihre Bachelorarbeit in zweifacher Ausfertigung bis zum 12. April 2027 beim Prüfungsamt ein.",
      "Der Semesterbeitrag ist bis 2027-02-28 auf das angegebene Konto zu überweisen.",
      "Anmeldungen zur Modulprüfung Organische Chemie werden nur bis einschließlich 30.01.2027 berücksichtigt.",
      "Fehlende Unterlagen für die Immatrikulation sind innerhalb von zwei Wochen, spätestens jedoch am 15. September 2026, nachzureichen.",
      "Ihr Antrag auf BAföG-Weiterförderung muss bis zum 31.03.2027 vollständig beim Studierendenwerk vorliegen.",
      "Die Abgabefrist für die Hausarbeit im Seminar Medizinethik endet am 2027-01-15 um 23:59 Uhr.",
      "Spätestens am 01. Oktober 2026 müssen Sie die Krankenversicherungsbescheinigung hochladen, sonst droht die Exmatrikulation.",
      "Die Bewerbung um einen Platz im Studierendenwohnheim ist bis zum 20.07.2026 online abzuschließen.",
      "Wir bitten um Einreichung des Praktikumsberichts bis spätestens Freitag, den 05.03.2027.",
    ],
    issued: [
      "Der Bescheid über die Zulassung zum Masterstudiengang wurde am 03.05.2026 ausgestellt.",
      "Dieses Schreiben vom 18. November 2026 ersetzt alle früheren Mitteilungen zu Ihrer Studienfinanzierung.",
      "Das Zeugnis über die bestandene Zwischenprüfung wurde Ihnen am 2026-07-22 durch das Prüfungsamt ausgehändigt.",
      "Jülich, den 09.12.2026 – Prüfungsausschuss der Fakultät für Maschinenbau, gez. Prof. Dr. Weber.",
      "Die Exmatrikulationsbescheinigung wurde am 28. Februar 2027 elektronisch erstellt und versendet.",
      "Mit Datum vom 11.01.2027 bestätigen wir Ihnen den Eingang Ihrer Widerspruchsbegründung.",
      "Ihre Studienbescheinigung für das Wintersemester ist am 2026-10-01 automatisch generiert worden.",
      "Die neue Prüfungsordnung wurde am 15. Juni 2026 vom Senat beschlossen und veröffentlicht.",
      "Hiermit teilen wir Ihnen mit Schreiben vom 07.03.2027 das Ergebnis der Anerkennungsprüfung mit.",
      "Der Förderbescheid des Deutschen Akademischen Austauschdienstes datiert vom 22. August 2026.",
    ],
    appointment: [
      "Die mündliche Prüfung in Pharmakologie findet am 25.02.2027 um 10:30 Uhr im Raum B 2.14 statt.",
      "Wir laden Sie herzlich zum Beratungsgespräch am 8. Dezember 2026 um 14 Uhr in das Studierendenbüro ein.",
      "Die Klausur Statistik für Mediziner wird am 2027-03-09 von 9:00 bis 11:00 Uhr im Hörsaal 3 geschrieben.",
      "Ihre Immatrikulationsfeier ist für den 12.10.2026 im Audimax angesetzt.",
      "Das Einführungsseminar zur Masterarbeit beginnt am 19. April 2027 und findet wöchentlich montags statt.",
      "Der Termin zur Verteidigung Ihrer Dissertation wurde auf den 30.06.2027 um 15:00 Uhr festgelegt.",
      "Bitte erscheinen Sie zur Laborsicherheitsunterweisung am 2026-10-14 pünktlich um 8:15 Uhr vor dem Gebäude 4.",
      "Die Sprechstunde der Studienfachberatung wird am Mittwoch, dem 20.01.2027, ab 13 Uhr per Videokonferenz angeboten.",
      "Die Nachschreibeklausur ist für den 5. Februar 2027 vorgesehen, Beginn ist um 16 Uhr.",
      "Am 17.11.2026 werden die Studierenden der Erstsemester zur Campusführung um 11 Uhr am Haupteingang erwartet.",
    ],
    other: [
      "Die Frist zur Rückmeldung ist am 15.02.2026 leider bereits abgelaufen.",
      "Die für den 03.12.2026 geplante Vorlesung fällt wegen Krankheit der Dozentin ersatzlos aus.",
      "Eine Verlängerung der Abgabefrist wird nicht gewährt, auch nicht für den 2027-01-31.",
      "Wir freuen uns, Ihnen mitteilen zu können, dass die Bibliothek ihre Öffnungszeiten erweitert hat.",
      "Die Prüfung am 12. Mai 2026 hat nicht stattgefunden, weil der Prüfer erkrankt war.",
      "Das Semesterticket gilt im gesamten Verkehrsverbund Rhein-Ruhr und berechtigt zur kostenlosen Mitnahme eines Fahrrads.",
      "Ihr Antrag auf Beurlaubung wurde am 04.04.2026 abgelehnt, da die Voraussetzungen nicht erfüllt waren.",
      "Es besteht keine Anwesenheitspflicht in der Vorlesung Anatomie, die Teilnahme wird jedoch dringend empfohlen.",
      "Vielen Dank für Ihre Nachricht; wir melden uns bei Ihnen, sobald uns weitere Informationen vorliegen.",
      "Der Workshop zur Studienfinanzierung vom 21.10.2026 wurde abgesagt und wird nicht nachgeholt.",
    ],
    action: [
      "Bitte laden Sie Ihr unterschriebenes Learning Agreement im Online-Portal hoch.",
      "Sie müssen Ihre Matrikelnummer auf jedem eingereichten Dokument deutlich vermerken.",
      "Wenden Sie sich bei Fragen zur Anrechnung von Studienleistungen umgehend an Ihre Studiengangskoordination.",
      "Zur Freischaltung Ihres Hochschulaccounts ist das Initialpasswort unverzüglich zu ändern.",
      "Melden Sie sich bitte im Prüfungsverwaltungssystem für die gewünschten Module an.",
      "Es wird gebeten, den ausgefüllten Antrag auf Nachteilsausgleich persönlich im Prüfungsamt abzugeben.",
      "Bringen Sie zur Prüfung einen gültigen Lichtbildausweis und Ihren Studierendenausweis mit.",
      "Bitte überprüfen Sie Ihre hinterlegte Postanschrift und aktualisieren Sie diese bei Änderungen.",
      "Die Gebührenbefreiung ist formlos unter Beifügung eines Nachweises schriftlich zu beantragen.",
      "Klicken Sie auf den Bestätigungslink in der E-Mail, um Ihre Registrierung abzuschließen.",
    ],
  };
  L.forEach(function (l) {
    T[l] = T[l].concat(extra[l]);
  });
  var training = [];
  L.forEach(function (l) {
    T[l].forEach(function (t) {
      training.push([t, l]);
    });
  });

  var MON =
    "januar|jan|februar|feb|märz|maerz|mär|mrz|april|apr|mai|juni|jun|juli|jul|august|aug|september|sept|sep|oktober|okt|november|nov|dezember|dez";
  var MNUM = {
    jan: 1,
    feb: 2,
    mär: 3,
    mae: 3,
    mrz: 3,
    apr: 4,
    mai: 5,
    jun: 6,
    jul: 7,
    aug: 8,
    sep: 9,
    okt: 10,
    nov: 11,
    dez: 12,
  };
  var DATE_RX = new RegExp(
    "(?<![\\d.])(?:(\\d{4})-(\\d{2})-(\\d{2})|(\\d{1,4})/(\\d{1,2})/(\\d{2,4})|(\\d{1,2})\\.\\s?(\\d{1,2})\\.(?:(\\d{2,4}))?|(\\d{1,2})\\.?\\s?(" +
      MON +
      ")(?![a-zäöüß])\\.?(?:\\s(\\d{4}))?)(?!\\d)",
    "gi",
  );
  var MON_START = new RegExp("^(" + MON + ")(?![a-zäöüß])", "i");
  var ABBR =
    /(?:^|[^a-zäöüß])(z\.\s?b|d\.\s?h|u\.\s?a|bzw|ggf|ca|nr|dr|prof|evtl|inkl|usw|etc|vgl|str|tel)$/i;

  function rx(p) {
    return new RegExp("(?<![a-zäöüß])(?:" + p + ")(?![a-zäöüß])", "i");
  }
  var DL = new RegExp(
    rx("bis|spätestens|fristgerecht|vor ablauf|fällig").source +
      "|frist|(?:abgabe|anmelde|einreichungs|rückmelde|bewerbungs|zahlungs)termin|(?:anmelde|bewerbungs|einschreibe|rückmelde|abgabe)schluss",
    "i",
  );
  var AP =
    /(?<!abgabe|anmelde|einreichungs|rückmelde|bewerbungs|zahlungs)termin|sprechstunde|beratung|gespräch|prüfung(?!s)|klausur|veranstaltung|seminar|vorlesung|verteidigung|unterweisung|feier|führung|erscheinen|einführung|treffen|findet[^.]*statt/i;
  var AC = rx(
    "bitte|reich\\w*|send\\w*|schick\\w*|überweis\\w*|zahl\\w*|bezahl\\w*|meld\\w*|vorleg\\w*|bring\\w*|hochlad\\w*|beantrag\\w*|einreich\\w*|ausfüll\\w*|füllen|unterschreib\\w*|legen|müssen|erforderlich|nachweis\\w*|kontaktier\\w*|antwort\\w*",
  );
  var REL = rx(
    "innerhalb|binnen|umgehend|unverzüglich|sofort|heute|morgen|übermorgen|nächste\\w*|kommende\\w*|nach erhalt|(?:ein|einen|zwei|drei|vier|fünf|sechs|sieben|acht|vierzehn|\\d+)\\s+(?:tage?n?|wochen?|monate?n?)",
  );
  var ISS = new RegExp(
    rx(
      "ausgestellt|ausstellungsdatum|erstellt|versendet|datum|briefdatum|datiert|ausgefertigt|ausgehändigt|generiert|(?:\\w*bescheid|schreiben|antrag|brief|mitteilung) vom",
    ).source + "|,\\s*den(?=\\s+\\d)",
    "i",
  );
  var NEG = rx(
    "nicht|kein\\w*|entfällt|entfallen|ohne|abgesagt|storniert|aufgehoben|verschoben|verlegt|ausgefallen|fällt.{0,80}aus|fallen.{0,80}aus",
  );
  var HEDGE = rx(
    "voraussichtlich|ca|circa|etwa|ungefähr|eventuell|möglicherweise|ggf|gegebenenfalls|vermutlich|vorbehaltlich|falls|sofern|wenn|ursprünglich|frühestens|alternativ|oder",
  );
  var PAST = rx(
    "fand|stattfand|wurde|wurden|war|waren|hatte|hatten|erhielt|erhielten|endete|bereits|stattgefunden|lief|abgelaufen|erfolgte|ist eingegangen",
  );
  var RANGE =
    /(?:(?<!\d)\d{1,2}\.(?:\d{1,2}\.)?\s*(?:bis|[-–—])\s*\d{1,2}\.|(?:vom|von)\s+\d{1,2}\.[^.]{0,25}\bbis\b)/i;

  function dim(y, m) {
    return m === 2
      ? (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0
        ? 29
        : 28
      : [4, 6, 9, 11].indexOf(m) >= 0
        ? 30
        : 31;
  }
  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function dates(s) {
    var out = [];
    Array.from(s.matchAll(DATE_RX)).forEach(function (g) {
      if (g[4] !== undefined) {
        out.push({ raw: g[0], index: g.index, status: "slash", date: "" });
        return;
      }
      var d, mo, y;
      if (g[1]) {
        y = g[1];
        mo = g[2];
        d = g[3];
      } else if (g[7]) {
        d = g[7];
        mo = g[8];
        y = g[9];
      } else {
        d = g[10];
        mo = MNUM[g[11].slice(0, 3).toLowerCase()];
        y = g[12];
      }
      d = +d;
      mo = +mo;
      var st = "ok";
      if (y === undefined) st = "noyear";
      else if (String(y).length === 2) st = "ambiguous";
      else {
        y = +y;
        if (
          String(y).length !== 4 ||
          y < 2000 ||
          y > 2100 ||
          mo < 1 ||
          mo > 12 ||
          d < 1 ||
          d > dim(y, mo)
        )
          st = "invalid";
      }
      out.push({
        raw: g[0],
        index: g.index,
        status: st,
        date: st === "ok" ? y + "-" + pad(mo) + "-" + pad(d) : "",
      });
    });
    return out;
  }

  function tokens(s) {
    return (
      s
        .replace(DATE_RX, " xdate ")
        .toLowerCase()
        .replace(/\d+/g, " xnum ")
        .match(/[a-zäöüß]+/g) || []
    );
  }
  function features(t) {
    var f = [];
    t.forEach(function (w, i) {
      f.push(w);
      if (i) f.push("b:" + t[i - 1] + "_" + w);
      if (w.length > 5) f.push("p:" + w.slice(0, 5));
      if (w.length > 7) f.push("x:" + w.slice(-5));
    });
    return f;
  }

  var M = (function () {
    var cnt = {},
      tot = {},
      docs = {},
      vocab = new Set();
    L.forEach(function (l) {
      cnt[l] = new Map();
      tot[l] = 0;
      docs[l] = 0;
    });
    training.forEach(function (p) {
      docs[p[1]]++;
      features(tokens(p[0])).forEach(function (f) {
        vocab.add(f);
        cnt[p[1]].set(f, (cnt[p[1]].get(f) || 0) + 1);
        tot[p[1]]++;
      });
    });
    return { cnt: cnt, tot: tot, docs: docs, vocab: vocab };
  })();

  function predict(sentence) {
    var t = tokens(String(sentence)),
      known = features(t).filter(function (f) {
        return M.vocab.has(f);
      });
    if (!known.length) return { label: "other", score: 0 };
    var V = M.vocab.size,
      lp = L.map(function (l) {
        var s = Math.log(M.docs[l] / training.length);
        known.forEach(function (f) {
          s += Math.log(((M.cnt[l].get(f) || 0) + 1) / (M.tot[l] + V));
        });
        return s;
      });
    var mx = Math.max.apply(null, lp),
      ex = lp.map(function (v) {
        return Math.exp(v - mx);
      });
    var sum = ex.reduce(function (a, b) {
        return a + b;
      }, 0),
      bi = ex.indexOf(Math.max.apply(null, ex));
    var cov =
      t.filter(function (w) {
        return M.vocab.has(w);
      }).length / t.length;
    return { label: L[bi], score: (ex[bi] / sum) * (0.5 + 0.5 * cov) };
  }

  function baseline(s) {
    s = String(s);
    var hasD = dates(s).length > 0;
    if (hasD && ISS.test(s) && !DL.test(s)) return "issued";
    if (DL.test(s)) return "due";
    if (AP.test(s)) return "appointment";
    if (AC.test(s)) return "action";
    return "other";
  }

  function segments(text) {
    var out = [],
      start = 0,
      re = /[.!?;]+(?=\s)|\n+/g,
      m;
    function push(a, b) {
      while (a < b && /\s/.test(text[a])) a++;
      while (b > a && /\s/.test(text[b - 1])) b--;
      if (b > a) out.push({ start: a, quote: text.slice(a, b) });
    }
    while ((m = re.exec(text))) {
      var end = m.index + m[0].length;
      if (m[0][0] === "\n") {
        push(start, m.index);
        start = end;
        continue;
      }
      if (m[0] === ".") {
        var before = text.slice(Math.max(0, m.index - 12), m.index),
          nxt = (text.slice(end).match(/^\s+(\S+)/) || [])[1] || "";
        if (ABBR.test(before)) continue;
        if (/(^|\D)\d{1,2}$/.test(before) && (MON_START.test(nxt) || /^[\da-zäöü]/.test(nxt))) continue;
      }
      push(start, end);
      start = end;
    }
    push(start, text.length);
    return out;
  }

  var HINT = {
    due: "Finish this by the date shown. Check the letter for the exact time and how to submit.",
    appointment: "Check the time and location in the letter.",
    issued: "Check which document this date refers to.",
    action: "A task is requested but no date was found. Check the letter for when it must be done.",
  };
  var BAD = {
    invalid: [
      "Date is invalid or outside the supported years (2000–2100).",
      "Check this date in the original letter. It may be a typo.",
    ],
    noyear: [
      "Date has no year, so it was not converted.",
      "Find the year in the letter before relying on this date.",
    ],
    ambiguous: [
      "Two-digit year is ambiguous, so it was not converted.",
      "Check the full year in the letter.",
    ],
    slash: [
      "Slash-formatted date is ambiguous, so it was not converted.",
      "Check the day and month order in the original letter.",
    ],
  };
  var PAY = rx("überweis\\w*|zahl\\w*|bezahl\\w*|gebühr\\w*|beitrag\\w*");
  var SUB = rx(
    "einreich\\w*|reich\\w*|abgab\\w*|send\\w*|schick\\w*|hochlad\\w*|vorleg\\w*|unterlagen|nachweis\\w*|formular\\w*",
  );
  function taskHint(role, q) {
    if (role === "due") {
      if (PAY.test(q))
        return "Possible payment deadline. Verify the amount and instructions with the university.";
      if (SUB.test(q)) return "Possible submission deadline. Check what to send and where.";
    } else if (role === "action") {
      if (PAY.test(q))
        return "A payment is requested but no date was found. Check the letter for the amount, bank details, and deadline.";
      if (SUB.test(q))
        return "A document submission is requested but no date was found. Check the letter for where and when to send it.";
    }
    return HINT[role];
  }

  function judge(q, th) {
    var ds = dates(q),
      ok = ds.filter(function (x) {
        return x.date;
      }),
      bad = ds.filter(function (x) {
        return !x.date;
      })[0];
    var t = q.replace(/nicht\s+später\s+als|nicht\s+nach/gi, " bis ");
    var c = {
      dl: DL.test(t),
      ap: AP.test(t),
      ac: AC.test(t),
      rel: REL.test(t),
      iss: ISS.test(t),
      neg: NEG.test(t),
      hedge: HEDGE.test(t),
      past: PAST.test(t),
    };
    if (!(ds.length || c.dl || c.ap || c.ac || c.rel || c.iss)) return null;
    var m = predict(q),
      score = Math.round(m.score * 1000) / 1000;
    function row(role, date, raw, reason, hint) {
      return { quote: q, role: role, date: date, raw: raw, reason: reason, hint: hint, score: score };
    }
    function rv(reason, hint) {
      return row("review", "", ds[0] ? ds[0].raw : "", reason, hint);
    }
    var read = "Read the sentence yourself before acting on it.";
    if (bad) return rv(BAD[bad.status][0], BAD[bad.status][1]);
    if (
      ds.some(function (d) {
        return /^[a-zäöüß0-9]|^[.\/-]\d/i.test(q.slice(d.index + d.raw.length));
      })
    )
      return rv("A date has an unsupported suffix. Check the full text.", read);
    if (c.iss && (c.dl || c.ap)) return rv("The issue date may be confused with another date.", read);
    if (RANGE.test(q))
      return rv(
        "Date range in one sentence.",
        "Check the letter to see whether the start or end date applies.",
      );
    if (
      new Set(
        ok.map(function (x) {
          return x.date;
        }),
      ).size > 1
    )
      return rv(
        "Several different dates in one sentence.",
        "Decide from the letter which date is the deadline or appointment.",
      );
    if (c.neg) return rv("Check for a cancellation or an exception.", read);
    if (c.hedge) return rv('Uncertain wording (for example "approximately" or "possibly").', read);
    if (c.rel)
      return rv(
        "Relative period. Check when the clock starts.",
        "Find the starting point in the letter (for example the date you received it) and work out the date yourself.",
      );
    if (c.dl && c.ap) return rv("Mixed deadline and appointment wording.", read);
    if (c.past && (!c.iss || c.dl || c.ap))
      return rv("This may describe an earlier event. Check the context.", read);
    var one = ok.length > 0,
      role = null;
    if (one) role = c.dl ? "due" : c.ap ? "appointment" : c.iss ? "issued" : null;
    else if (c.dl)
      return rv(
        "Deadline wording but no calendar date.",
        "This sounds like a deadline but gives no date. Find the date or event it refers to in the letter.",
      );
    else role = c.ac ? "action" : null;
    if (!role) return rv("No clear deadline, appointment or issue-date wording.", read);
    if (m.label !== role) return rv("Wording cues and the model disagree.", read);
    if (m.score < th) return rv("Model confidence is below the threshold.", read);
    var why = {
      due: "Deadline wording with one valid date.",
      appointment: "Appointment wording with one valid date.",
      issued: "Issue wording with one valid date.",
      action: "Requests an action; no date found.",
    };
    return row(role, one ? ok[0].date : "", one ? ok[0].raw : "", why[role], taskHint(role, q));
  }

  function analyze(text, threshold) {
    text = text == null ? "" : String(text);
    var th = typeof threshold === "number" ? threshold : 0.68,
      rows = [];
    segments(text).forEach(function (s) {
      var r = judge(s.quote, th);
      if (r) {
        r.start = s.start;
        rows.push(r);
      }
    });
    return rows;
  }

  return { training: training, predict: predict, baseline: baseline, analyze: analyze };
});
