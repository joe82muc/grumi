/* Lehrerseite einer Probe (z. B. unit1/test/lehrer.html in Englisch): korrigierte Abgaben an die Kinder zurückgeben
 * und als Elternansicht drucken – wie bei Deutsch 7 und in der Verwaltung (Reiter „Noten“).
 *
 *   ProbeRueckgabeLehrer.start({ api, modul, passwort: () => PW, wer: r => "Name (Code 123)", namen: { "123": "Name" },
 *                                neuLaden: loadResults, fach: "Englisch", wurzel: "../../../../" })
 *   ProbeRueckgabeLehrer.zelle(td, abgabe)      beim Zeichnen jeder Zeile der Ergebnisliste
 *
 * - Zurückgeben: /api/proben/rueckgabe/freigeben (proben-rueckgabe.js auf dem Server). Das Kind sieht die Probe dann
 *   auf seiner Startseite unter „Zurückbekommen“ (korrektur.html) und kann sie für die Eltern drucken.
 * - Elternansicht: Die Lehrkraft druckt dieselbe Ansicht selbst – einzeln oder für alle angezeigten Abgaben. Dazu
 *   öffnet sich korrektur.html#druck; die Abgaben werden über window.GrumiDruck übergeben (nichts steht in der Adresse).
 * - Notenschutz LRS (Vokabeltest): je Abgabe an- oder ausschalten – der Server wertet die Antworten neu, die
 *   Rechtschreibung zählt dann nicht. Für künftige Proben steht LRS in der Verwaltung beim Code.
 * - Punkte ändern (Vokabeltest): jede Antwort selbst als richtig oder falsch werten – vor und nach der Rückgabe.
 *   Nachwerten: Der Server prüft die gespeicherten Antworten nach den aktuellen Regeln und wertet nur auf.
 * - Testregeln (Vokabeltest seit 16.10.2026, alle Proben seit 17.10.2026): Eine Probe, die nach dem 2. Kopierversuch,
 *   nach mehr als 1 Minute weg oder (nur Vokabeltest) nach 5× Verlassen beendet wurde, steht mit „⛔ Probe beendet …
 *   – Note 6“ da; die Lehrkraft kann die Note 6 aufheben und wieder setzen. Automatisch abgegeben (5 Minuten nichts
 *   eingegeben, Bildschirm gesperrt, Seite nicht mehr offen) steht als Hinweis ohne Folgen für die Note da.
 *   Englisch seit 21.10.2026: Verlassen gibt keine Note 6 mehr (nur Warnung und Vermerk), schon der 1. Kopierversuch beendet.
 *   Deutsch und Englisch seit 24.11.2026: keine automatische Note 6, kein automatisches Abgeben mehr – ältere Abgaben mit Note 6
 *   behalten ihren Vermerk und „Note 6 aufheben“. Kopierversuche stehen als rotes „⚠️ 2 Kopierversuche“ bei der Abgabe, ein Klick
 *   zeigt die Liste mit Uhrzeit, Art, Aufgabe und dem Text (js/probe-protokoll.js) – das gilt für alle Fächer, die den Text schicken.
 * - Weiterschreiben erlauben (seit 13.11.2026): je Abgabe ein Knopf – das Kind öffnet die Probe noch einmal, seine Antworten
 *   sind wieder da (/api/probe-weiter/erlauben, wie in der Verwaltung). Zurücknehmen geht ebenso.
 * - Notenschlüssel (seit 17.12.2026, Wunsch der Lehrkraft: „mit wie vielen Punkten welche Note“): Der Stand der Rückgaben
 *   bringt je Abgabe den Schlüssel in Punkten mit (Server rechnet ihn wie die Note der Probe, auch mit weniger gewerteten
 *   Punkten bei Notenschutz). Er steht oben in der Leiste je Probe (mit „50 % = Note …“), bei jeder Abgabe (fett die Stufe
 *   ihrer Punkte) und in der Elternansicht.
 * - ProbeRueckgabeLehrer.mitNamen(blob): trägt in die Export-Datei des Servers (CSV, Excel) die Namen aus der
 *   Namensliste dieses Browsers ein (js/export-namen.js) – der Server kennt nur Codes.
 * - Speicher-Hinweis: Die Abgaben liegen dauerhaft in der Datenbank der Proben (proben-speicher.js). Nur wenn der
 *   Server meldet, dass sie nicht verbunden ist, erscheint die Warnung, die CSV-Datei zu sichern.
 * - Klassenfilter (seit 12.11.2026, Wunsch der Lehrkraft: „nur von der jeweiligen Klasse die Ergebnisse“): Die Seite
 *   zeigt nur die Abgaben einer Klasse – Liste, Zählung (#stats), Notenliste (Excel), Drucken, Zurückgeben und der
 *   Export des Servers (CSV/Excel über mitNamen). Welche Klasse: ?klasse=7aM in der Adresse (Links aus der Verwaltung,
 *   „alle“ = alle Klassen), sonst die in der Verwaltung gewählte Klasse (localStorage „lf-klasse“), wenn sie hier
 *   Abgaben hat, sonst alle. Die Auswahl „Klasse“ in der Leiste wechselt sie und schreibt sie in die Adresse.
 */
(function (global) {
  "use strict";
  var doc = global.document, EIGENES = doc.currentScript ? doc.currentScript.src : "";
  var C = null, STAND = null, ZELLEN = [], geplant = false;
  // Module, bei denen die Rechtschreibung zählt und sich der Notenschutz LRS je Abgabe nachträglich schalten lässt
  var LRS_ROUTE = { vokabeltest: "/api/vokabeltest/lrs" };
  // Module, bei denen die Lehrkraft hier jede Antwort selbst wertet (richtig = 1 Punkt, falsch = 0) – vor und nach der Rückgabe
  var WERTEN_ROUTE = { vokabeltest: "/api/vokabeltest/override" };
  // Module, deren gespeicherte Abgaben der Server nach den aktuellen Regeln nachwertet (ohne KI, nur aufwerten)
  var NACHWERTEN_ROUTE = { vokabeltest: "/api/vokabeltest/nachwerten" };
  // Module mit der Auswertung „Fehlerwörter“ (jede Aufgabe ist ein Wort: richtig oder falsch)
  var FEHLERWOERTER = { vokabeltest: true };
  // Testregeln (Probe beendet = Note 6): Die Lehrkraft hebt die Note 6 auf – Vokabeltest über seine eigene Route, alle
  // anderen Proben über /api/probe-regel/aufheben (mit dem Namen des Moduls)
  var ABBRUCH_ROUTE = { vokabeltest: "/api/vokabeltest/abbruch" };
  function abbruchRoute(modul) { return ABBRUCH_ROUTE[modul] || "/api/probe-regel/aufheben"; }
  function abbruchGrund(ab) {
    if (ab.grund === "kopieren") return ab.kopierversuche + ". Kopierversuch";
    if (ab.grund === "weg") return "insgesamt " + (ab.sekunden ? ab.sekunden + " Sekunden" : "länger als 1 Minute") + " weg";
    return ab.verlassen + "× verlassen";
  }
  var AUTOMATISCH = { ruhe: "5 Minuten nichts eingegeben", gesperrt: "länger als 1 Minute weg, nachdem 2 Minuten nichts mehr eingegeben wurde (Bildschirm gesperrt?)",
    server: "Seite war nicht mehr offen – der Server hat den letzten Stand abgegeben",
    zeit: "Bearbeitungszeit abgelaufen – die Seite hat abgegeben" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }
  function datum(iso) { var d = new Date(iso); return isNaN(d) ? "" : d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" }); }
  function post(route, body) {
    body = body || {}; body.password = C.passwort();
    return global.fetch(C.api + "/api/proben/rueckgabe/" + route, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok || !d.ok) throw new Error(d.error || (r.status === 404 ? "Der Server kennt das Zurückgeben noch nicht (alter Stand)." : "HTTP " + r.status));
        return d;
      }); });
  }
  // Route eines Proben-Moduls (Werten, Nachwerten) – mit dem Passwort der Lehrkraft
  function modulPost(pfad, body) {
    body = body || {}; body.password = C.passwort();
    return global.fetch(C.api + pfad, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (a) { return a.json().catch(function () { return {}; }).then(function (d) {
        if (!a.ok || d.ok === false) throw new Error(d.message || (a.status === 404 && !d.error ? "Der Server kennt das noch nicht (alter Stand)." : d.error || "HTTP " + a.status));
        return d;
      }); });
  }
  function stil() {
    if (doc.getElementById("prl-stil")) return;
    var s = doc.createElement("style"); s.id = "prl-stil";
    s.textContent = ".prl{display:flex;flex-wrap:wrap;gap:.3rem;align-items:center;margin-top:.35rem}" +
      ".prl button{border:1.5px solid #cbd5e1;border-radius:999px;background:#fff;color:#1e293b;font:700 .76rem inherit;font-family:inherit;padding:.25rem .6rem;cursor:pointer;white-space:nowrap}" +
      ".prl button.haupt{background:#15803d;border-color:#15803d;color:#fff}.prl button[disabled]{opacity:.55;cursor:default}" +
      ".prl .stand{flex-basis:100%;font-size:.76rem;font-weight:800;color:#17633a}" +
      ".prl .ns{flex-basis:100%;font-size:.74rem;color:#475569}.prl .ns b{color:#17633a;background:#dcfce7;border-radius:4px;padding:0 3px}" +
      ".prl-leiste .prl-ns{flex-basis:100%;padding:.45rem .65rem;border:1px solid #cfe8d6;border-radius:10px;background:#fff;font-size:.8rem;color:#334155}" +
      ".prl-leiste .prl-ns > div{margin-top:.25rem}.prl-leiste .prl-ns .neben{color:#64748b}" +
      ".prl-leiste{display:flex;flex-wrap:wrap;gap:.5rem .8rem;align-items:center;margin:.9rem 0 .6rem;padding:.7rem .9rem;border:1.5px solid #cfe8d6;border-radius:12px;background:#f3fbf5;font-size:.88rem}" +
      ".prl-leiste b{color:#17633a}.prl-leiste label{display:inline-flex;gap:.35rem;align-items:center;font-weight:700;margin:0}" +
      ".prl-leiste select{width:auto;font:inherit;font-weight:700;color:#17633a;padding:.3rem .5rem;border:1.5px solid #15803d;border-radius:8px;background:#fff;margin:0}" +
      ".prl-leiste .platz{flex:1}.prl-leiste p{flex-basis:100%;margin:0;color:#475569;font-size:.82rem}" +
      ".prl-leiste button{border:1.5px solid #15803d;border-radius:999px;background:#15803d;color:#fff;font:800 .82rem inherit;font-family:inherit;padding:.4rem .9rem;cursor:pointer}" +
      ".prl-leiste button.neben{background:#fff;color:#17633a}.prl-leiste button[disabled]{opacity:.5;cursor:default}" +
      "#prl-msg{flex-basis:100%;font-weight:700}" +
      ".prl button.auffaellig{border-color:#d97706;background:#fffbeb;color:#92400e}" +
      ".prl button.kopier{border:2px solid #dc2626;background:#fef2f2;color:#b91c1c;font-weight:900}" +
      ".prl button.lrs-an{border-color:#6d28d9;background:#6d28d9;color:#fff}" +
      ".prl button[data-prl=weiter]{border-color:#93c5fd;color:#1d4ed8}.prl button.weiter-an{border-color:#1d4ed8;background:#eff6ff}" +
      "#prl-dlg{width:min(640px,calc(100vw - 24px));border:0;border-radius:16px;padding:16px 18px;box-shadow:0 20px 60px rgba(0,0,0,.3);font:16px/1.45 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}" +
      "#prl-dlg::backdrop{background:rgba(15,23,42,.45)}#prl-dlg h3{margin:0 0 2px;font-size:1.1rem}#prl-dlg .zu{float:right;border:1.5px solid #cbd5e1;border-radius:999px;background:#fff;font:700 .85rem inherit;font-family:inherit;padding:.3rem .8rem;cursor:pointer}" +
      // Dialoge „Punkte ändern“ und „Nachgewertet“
      "#prl-dlg .unter{margin:0;color:#64748b;font-size:.9rem}#prl-dlg .note-stand{margin:.5rem 0 .2rem;font-size:1rem}#prl-dlg .hinw{margin:0 0 .6rem;color:#475569;font-size:.85rem}" +
      ".prl-liste{max-height:min(58vh,560px);overflow:auto;border:1px solid #e2e8f0;border-radius:10px}" +
      ".prl-z{display:flex;flex-wrap:wrap;gap:.3rem .6rem;align-items:center;justify-content:space-between;padding:.45rem .6rem;border-bottom:1px solid #eef2f7;font-size:.9rem}.prl-z:last-child{border-bottom:0}" +
      ".prl-z .was{flex:1 1 220px;min-width:0;display:flex;flex-direction:column;gap:1px;overflow-wrap:anywhere}.prl-z.ok .antw{color:#15803d}.prl-z.nein .antw{color:#b3261e}" +
      ".prl-z .neben{color:#64748b;font-size:.8rem}.prl-z .selbst{color:#6d28d9;font-size:.78rem;font-weight:700}.prl-z .wahl{display:flex;gap:.25rem;flex:none}" +
      ".prl-z .wahl button{border:1.5px solid #cbd5e1;border-radius:999px;background:#fff;color:#475569;font-weight:700;font-size:.78rem;font-family:inherit;padding:.3rem .65rem;cursor:pointer;white-space:nowrap}" +
      ".prl-z .wahl button[aria-pressed=true]{color:#fff;cursor:default}.prl-z .wahl button[aria-pressed=true][data-p='1']{background:#15803d;border-color:#15803d}" +
      ".prl-z .wahl button[aria-pressed=true][data-p='0']{background:#b3261e;border-color:#b3261e}.prl-z .wahl button[disabled]{opacity:.6}" +
      "#prl-wmsg{margin:.5rem 0 0;font-weight:700;font-size:.88rem;min-height:1.2em;color:#17633a}#prl-wmsg.bad{color:#b3261e}" +
      ".prl-anteil{flex:none;width:118px;text-align:right;font-size:.84rem}.prl-anteil .balken{display:block;height:7px;margin-top:3px;border-radius:99px;background:#f1e4e1;overflow:hidden}.prl-anteil .balken i{display:block;height:100%;background:#b3261e}";
    doc.head.appendChild(s);
  }
  var schluessel = function (r) { return C.modul + "|" + r.id; };
  var eintrag = function (r) { return (STAND || {})[schluessel(r)] || null; };
  // Notenschlüssel in Punkten je Abgabe (seit 17.12.2026, Wunsch der Lehrkraft: „mit wie vielen Punkten welche Note“):
  // kommt mit dem Stand (/api/proben/rueckgabe/stand mit modul) – je Abgabe [{ note, von, bis }], passend zu ihren Punkten
  // (z. B. weniger gewertete Punkte bei Notenschutz). Oben in der Leiste je Probe, bei jeder Abgabe und in der Elternansicht.
  var NOTENSCHL = {};
  function notenSchl(r) { var s = r ? NOTENSCHL[r.id] : null; return Array.isArray(s) && s.length ? s : null; }
  function zahlP(n) { return String(Math.round(Number(n) * 2) / 2).replace(".", ","); }
  function bereichP(x) { return x.von === x.bis ? zahlP(x.von) : zahlP(x.von) + "–" + zahlP(x.bis); }
  function stufeVon(s, p) { p = Number(p); for (var i = 0; i < s.length; i++) if (p <= s[i].von && p >= s[i].bis) return s[i]; return null; }
  // „Note 1: 40–37 · 2: 36,5–32,5 · …“ – fett die Stufe mit diesen Punkten
  function notenSchlText(s, punkte) {
    var ist = punkte === undefined || punkte === "" || punkte === null ? null : stufeVon(s, punkte);
    return "Note " + s.map(function (x) { var t = esc(x.note + ": " + bereichP(x)); return x === ist ? "<b>" + t + "</b>" : t; }).join(" · ") + " P";
  }
  // Welche Note gibt es für die Hälfte der Punkte? (M-Schlüssel: 4, R-Schlüssel: 3)
  function fuenfzig(s) { var h = s[0].von / 2, x = null; s.forEach(function (y) { if (y.von >= h) x = y; }); return x ? x.note : ""; }
  function schluesselUebersicht(rows) {
    var gruppen = {}, reihe = [];
    rows.forEach(function (r) {
      var s = notenSchl(r); if (!s) return;
      var k = (r.testTitle || r.testId || "") + "|" + JSON.stringify(s);
      if (!gruppen[k]) { gruppen[k] = { titel: r.testTitle || r.testId || "", s: s, n: 0 }; reihe.push(gruppen[k]); }
      gruppen[k].n++;
    });
    if (!reihe.length) return "";
    reihe.sort(function (a, b) { return a.titel.localeCompare(b.titel, "de") || b.s[0].von - a.s[0].von || b.n - a.n; });
    var MAX = 8;
    return '<div class="prl-ns"><b>🔑 Notenschlüssel</b>' + reihe.slice(0, MAX).map(function (g) {
      var halb = fuenfzig(g.s);
      return "<div>" + esc(g.titel) + ' <span class="neben">· ' + zahlP(g.s[0].von) + " Punkte" + (halb ? " · 50 % = Note " + halb : "") + " · " + g.n + (g.n === 1 ? " Abgabe" : " Abgaben") +
        "</span><br>" + notenSchlText(g.s) + "</div>";
    }).join("") + (reihe.length > MAX ? '<div class="neben">… und ' + (reihe.length - MAX) + " weitere – der Schlüssel steht auch bei jeder Abgabe.</div>" : "") + "</div>";
  }
  var mitLoesung = function () { var h = doc.getElementById("prl-loesung"); return !h || h.checked; };

  /* ---------- Klassenfilter: nur die Abgaben einer Klasse ---------- */
  var KLASSE_WAHL = null;                               // null = noch nicht gewählt, "" = alle Klassen, sonst z. B. „7aM“
  function klasseAusAdresse() {
    try { var k = new global.URLSearchParams(global.location.search).get("klasse"); return k == null ? null : k === "alle" ? "" : k; } catch (_e) { return null; }
  }
  function verwaltungsKlasse() { try { return global.localStorage.getItem("lf-klasse") || ""; } catch (_e) { return ""; } }
  function klassenDerListe() {
    var k = [];
    ZELLEN.forEach(function (z) { var c = String(z.r.className || ""); if (c && k.indexOf(c) < 0) k.push(c); });
    return k.sort(function (a, b) { return a.localeCompare(b, "de", { numeric: true }); });
  }
  function aktiveKlasse() {
    if (KLASSE_WAHL !== null) return KLASSE_WAHL;
    var v = verwaltungsKlasse();
    return v && klassenDerListe().indexOf(v) >= 0 ? v : "";
  }
  function passt(r, k) { if (k === undefined) k = aktiveKlasse(); return !k || String(r.className || "") === k; }
  // Das Element einer Abgabe: Tabellenzeile (Englisch, Informatik, NT 9), Karte (NT 7, Informatik 7/8, NT 8)
  function abgabeElement(td) { return td.closest("tr, article, [data-abgabe]") || td; }
  function adresseMerken(k) {
    try { var u = new global.URL(global.location.href); u.searchParams.set("klasse", k || "alle"); global.history.replaceState(global.history.state, "", u.toString()); } catch (_e) {}
  }
  function filtern() {
    var k = aktiveKlasse(), sichtbar = [];
    ZELLEN.forEach(function (z) {
      var el = abgabeElement(z.td), ja = passt(z.r, k);
      el.style.display = ja ? "" : "none";
      if (ja) sichtbar.push(z.r);
    });
    statistik(k, sichtbar);
  }
  // Zählung der Seite (#stats: Abgaben, Schnitt, Notenspiegel) für die gewählte Klasse neu; bei „alle“ wieder die der Seite
  function statistik(k, rows) {
    var box = doc.getElementById("stats");
    if (!box) return;
    var unsere = box.querySelector("[data-prl-stats]");
    if (!k) { if (unsere && box.prlOriginal != null) box.innerHTML = box.prlOriginal; return; }
    if (!unsere) box.prlOriginal = box.innerHTML;
    var noten = rows.map(function (r) { return Number(r.grade); }).filter(function (n) { return n >= 1 && n <= 6; });
    var stat = function (wert, text) { return '<div class="stat"><b>' + esc(wert) + "</b><span>" + esc(text) + "</span></div>"; };
    var h = "<span hidden data-prl-stats></span>" + stat(k, "Klasse") + stat(rows.length, "Abgaben") +
      stat(noten.length ? (noten.reduce(function (s, n) { return s + n; }, 0) / noten.length).toFixed(2) : "–", "Schnitt");
    [1, 2, 3, 4, 5, 6].forEach(function (g) { var n = noten.filter(function (x) { return x === g; }).length; if (n) h += stat(n, "Note " + g); });
    box.innerHTML = h;
  }
  // Auswahl „Klasse“ in der Leiste: alle Klassen der Liste mit Anzahl der Abgaben
  function klassenWahl() {
    var klassen = klassenDerListe(), k = aktiveKlasse();
    if (!klassen.length && !k) return "";
    if (k && klassen.indexOf(k) < 0) klassen.push(k);
    var anzahl = function (c) { return ZELLEN.filter(function (z) { return String(z.r.className || "") === c; }).length; };
    return '<label title="Nur die Abgaben dieser Klasse anzeigen, zählen, drucken, zurückgeben und herunterladen">Klasse <select id="prl-klasse">' +
      '<option value="alle"' + (k ? "" : " selected") + ">alle Klassen (" + ZELLEN.length + ")</option>" +
      klassen.map(function (c) { return '<option value="' + esc(c) + '"' + (c === k ? " selected" : "") + ">" + esc(c) + " (" + anzahl(c) + ")</option>"; }).join("") +
      "</select></label>";
  }

  // Antwort oder Lösung als Text. Zuordnen und Reihenfolge (Liste mit labels): „links → rechts“ je Paar – wie auf dem
  // Server (proben-rueckgabe.js), damit Kind, Eltern und Lehrkraft dasselbe lesen.
  function text(v, labels) {
    if (Array.isArray(v) && Array.isArray(labels) && labels.length) return labels.map(function (l, j) { return String(l) + " → " + (v[j] == null || v[j] === "" ? "–" : String(v[j])); }).join("; ");
    if (Array.isArray(v)) return v.join(", ");
    return v == null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
  }
  // Abgabe so aufbereiten, wie korrektur.html sie zeigt (gleiche Felder wie /api/proben/rueckgabe/ansehen)
  function blattDaten(r) {
    var e = eintrag(r), name = (C.namen || {})[r.code] || [r.firstName, r.lastName].filter(Boolean).join(" ");
    return {
      fach: C.fach || "", titel: r.testTitle || r.testId || "", klasse: r.className || "", code: r.code || "", name: name || "",
      datum: r.testDate || r.submittedAt || "", freigegebenAm: e ? e.freigegebenAm : "", kommentar: (e && e.kommentar) || r.kommentar || "",
      score: r.score, total: r.total, percent: r.percent, grade: r.grade, schluessel: notenSchl(r) || undefined,
      aufgaben: (r.details || []).map(function (d, i) {
        var max = typeof d.maxPoints === "number" ? d.maxPoints : 1, punkte = typeof d.points === "number" ? d.points : d.correct ? 1 : 0;
        var a = { nr: d.nr != null ? d.nr : i + 1, prompt: d.prompt || "", given: text(d.given, d.labels), points: punkte, max: max, comment: d.comment || "" };
        if (punkte < max && d.expected != null && d.expected !== "") { a.loesung = text(d.expected, d.labels); a.beispiel = d.type === "text" || d.type === "email"; }
        // Herkunft der Aufgabe (Block-Proben): Modul und „Transfer“ – wie in der Rückgabe an das Kind (proben-rueckgabe.js)
        var teil = String(d.teil || ""), transfer = Boolean(d.transfer) || teil.slice(0, 8).toLowerCase() === "transfer";
        var modul = String(d.modulTitel || (transfer ? "" : teil)).trim();
        if (modul) a.modul = modul;
        if (transfer) a.transfer = true;
        // NT 8: Abbildung, Messwerttabelle, Diagramm, Endzustand einer Bauaufgabe und Lernhinweis (wie proben-rueckgabe.js)
        ["image", "imageAlt", "tabelle", "diagramm", "labor", "zustand", "regeln", "tipp", "kompetenz"].forEach(function (k) { if (d[k] !== undefined && d[k] !== "") a[k] = d[k]; });
        return a;
      }),
      modul: C.modul, variante: r.variante || ""
    };
  }
  function drucken(rows) {
    if (!rows.length) return;
    global.GrumiDruck = rows.map(blattDaten);
    var w = global.open((C.wurzel || "") + "korrektur.html#druck", "_blank");
    if (!w) meldung("Das neue Fenster wurde vom Browser blockiert. Erlaube Pop-ups für diese Seite und versuche es noch einmal.", "bad");
  }

  // Die letzte Meldung übersteht das Neuladen der Liste (die Leiste wird dabei neu gebaut)
  var LETZTE = { text: "", art: "", zeit: 0 };
  function meldung(text, art) {
    LETZTE = { text: text || "", art: art || "", zeit: Date.now() };
    var m = doc.getElementById("prl-msg");
    if (m) { m.textContent = text || ""; m.style.color = art === "bad" ? "#b3261e" : "#17633a"; }
    else if (text && art === "bad") global.alert(text);
  }
  function freigeben(rows, offen, kommentar) {
    var body = { eintraege: rows.map(function (r) { return { modul: C.modul, id: r.id }; }), offen: offen, mitLoesung: mitLoesung() };
    if (offen && typeof kommentar === "string") body.kommentar = kommentar;
    return post("freigeben", body).then(function (d) { STAND = d.stand || {}; standZeit = Date.now(); zeichnen(); return d; });
  }

  function widget(z) {
    var r = z.r, e = eintrag(r), el = z.el;
    var h = "";
    // Testregeln: Der Test wurde nach den Warnungen beendet – Note 6, solange die Lehrkraft sie nicht aufhebt
    var ab = r.abbruch || null;
    if (r.automatisch && AUTOMATISCH[r.automatisch]) h += '<span class="stand" style="color:#92400e">⏱ Automatisch abgegeben: ' + esc(AUTOMATISCH[r.automatisch]) + "</span>";
    if (ab) h += '<span class="stand" style="color:#b3261e">⛔ Probe beendet: ' + esc(abbruchGrund(ab)) +
      (ab.aufgehoben ? " – Note 6 aufgehoben, es zählen die Punkte" : " – Note 6") + "</span>" +
      '<button type="button" data-prl="abbruch" title="' + (ab.aufgehoben ? "Wieder Note 6 geben" : "Note 6 aufheben: Die Note richtet sich dann nach den Punkten") + '">' +
      (ab.aufgehoben ? "Note 6 wieder setzen" : "Note 6 aufheben") + "</button>";
    // 7 Tage nach der Rückgabe verschwindet die Probe beim Kind von selbst (e.vorbei); Abgabe und Note bleiben
    if (e) h += '<span class="stand" title="Das Kind findet die Probe 7 Tage lang auf seiner Startseite unter „Zurückbekommen“ – danach verschwindet sie dort von selbst">📤 zurückgegeben am ' + esc(datum(e.freigegebenAm)) +
      (e.geoeffnetAm ? " · geöffnet am " + esc(datum(e.geoeffnetAm)) : e.vorbei ? " · nicht geöffnet" : " · noch nicht geöffnet") +
      (e.vorbei ? " · beim Kind nicht mehr zu sehen (7 Tage um)" : e.sichtbarBis ? " · zu sehen bis " + esc(datum(e.sichtbarBis)) : "") + "</span>";
    // Notenschlüssel dieser Abgabe (ihre erreichbaren Punkte), fett die Stufe mit ihren Punkten
    var ns = notenSchl(r);
    if (ns && r.grade !== "" && r.grade != null) h += '<span class="ns" title="Notenschlüssel dieser Abgabe: Note und Punktebereich – fett die Stufe mit ihren Punkten">🔑 Notenschlüssel (' + zahlP(ns[0].von) + " P): " + notenSchlText(ns, r.score) + "</span>";
    // Jede Antwort selbst werten – auch dann noch, wenn die Probe schon zurückgegeben ist (das Kind sieht den neuen Stand)
    if (WERTEN_ROUTE[C.modul] && (r.details || []).length) h += '<button type="button" data-prl="werten" title="Jede Antwort selbst als richtig oder falsch werten – auch nach der Rückgabe. Punkte und Note rechnen sich neu.">✏️ Punkte ändern</button>';
    h += '<button type="button" data-prl="druck" title="Korrigierte Probe mit Unterschriftsfeld – zum Mitgeben für die Eltern">🖨 Elternansicht</button>';
    // Probenmodus: Hat der Browser des Kindes etwas festgehalten (Verlassen mit Uhrzeit und Dauer, Einfügen, Kopieren)?
    // Kopierversuche stehen auffällig rot davor (seit 24.11.2026 mit dem Text, der kopiert oder eingefügt werden sollte)
    var PP = global.ProbeProtokoll, kz = PP && PP.kopierZahl ? PP.kopierZahl(r) : Number(r.kopierversuche) || 0;
    var auffaellig = PP ? PP.kurz(r).replace(/^⚠️ [^·]*(· )?/, "") : "";
    if (kz) h += '<button type="button" class="kopier" data-prl="prot" title="' + esc(PP && PP.kopierListe ? PP.kopierListe(r).map(PP.kopierZeile).join("\n") || "Kopierversuche ansehen" : "Kopierversuche ansehen") + '">⚠️ ' +
      kz + (kz === 1 ? " Kopierversuch" : " Kopierversuche") + "</button>";
    if (auffaellig || r.verlassen) h += '<button type="button" class="auffaellig" data-prl="prot" title="Probenüberwachung ansehen">🔎 ' + esc(auffaellig || r.verlassen + "× verlassen") + "</button>";
    // Notenschutz LRS für diese eine Abgabe an/aus: Der Server wertet die gespeicherten Antworten neu (ohne Rechtschreibung)
    if (LRS_ROUTE[C.modul]) h += '<button type="button" data-prl="lrs"' + (r.lrs ? ' class="lrs-an"' : "") + ' aria-pressed="' + Boolean(r.lrs) + '" title="' +
      (r.lrs ? "Mit Notenschutz LRS gewertet: Rechtschreibung zählt nicht. Klicken schaltet ihn für diese Abgabe wieder aus." : "Notenschutz LRS für diese Abgabe einschalten: Die Rechtschreibung zählt dann nicht, Punkte und Note werden neu berechnet.") + '">' +
      (r.lrs ? "✓ LRS: Rechtschreibung zählt nicht" : "LRS: Rechtschreibung nicht werten") + "</button>";
    if (!r.code) h += '<button type="button" disabled title="Diese Abgabe wurde ohne Code geschrieben – zurückgeben geht nur mit Code">📤 Zurückgeben</button>';
    else if (e) h += (e.vorbei ? '<button type="button" class="haupt" data-prl="geben" title="Das Kind sieht die Probe dann wieder 7 Tage lang">📤 Noch einmal zurückgeben</button>' : "") + '<button type="button" data-prl="nehmen">Rückgabe zurücknehmen</button>';
    else h += '<button type="button" class="haupt" data-prl="geben" title="Das Kind sieht dann Antworten, Punkte und bei Fehlern die Lösung">📤 Zurückgeben</button>';
    // Weiterschreiben nach der Abgabe (z. B. versehentlich abgegeben): /api/probe-weiter/erlauben, wie in der Verwaltung
    h += weiterStand(r);
    if (r.code) h += '<button type="button" data-prl="weiter"' + (r.weiter ? ' class="weiter-an"' : "") + ' title="' +
      (r.weiter ? "Das Kind darf die Probe dann nicht mehr öffnen – es bleibt bei dieser Abgabe" : "Das Kind öffnet die Probe mit seinem Code noch einmal, seine Antworten sind wieder da, die neue Abgabe ersetzt diese") + '">' +
      (r.weiter ? "✏️ Weiterschreiben zurücknehmen" : "✏️ Weiterschreiben erlauben") + "</button>";
    el.innerHTML = h;
    var weiter = el.querySelector('[data-prl="weiter"]');
    if (weiter) weiter.addEventListener("click", function () { weiterSchalten(r, weiter); });
    var druck = el.querySelector('[data-prl="druck"]'), geben = el.querySelector('[data-prl="geben"]'), nehmen = el.querySelector('[data-prl="nehmen"]');
    if (druck) druck.addEventListener("click", function () { drucken([r]); });
    Array.prototype.forEach.call(el.querySelectorAll('[data-prl="prot"]'), function (prot) { prot.addEventListener("click", function () { protokollZeigen(r); }); });
    var werten = el.querySelector('[data-prl="werten"]');
    if (werten) werten.addEventListener("click", function () { wertenZeigen(r); });
    var abbruch = el.querySelector('[data-prl="abbruch"]');
    if (abbruch) abbruch.addEventListener("click", function () {
      var aufheben = !ab.aufgehoben;
      if (!global.confirm(aufheben ? "Note 6 für " + C.wer(r) + " aufheben?\n\nDer Test bleibt als „beendet“ vermerkt, die Note richtet sich dann nach den Punkten."
        : "Für " + C.wer(r) + " wieder Note 6 geben (Test nach den Testregeln beendet)?")) return;
      abbruch.disabled = true;
      modulPost(abbruchRoute(C.modul), { modul: C.modul, submissionId: r.id, aufheben: aufheben })
        .then(function (d) {
          meldung(C.wer(r) + ": " + (aufheben ? "Note 6 aufgehoben – " + d.score + " von " + d.total + " Punkten, Note " + d.grade + "." : "wieder Note 6."));
          // Seiten ohne eigenes Neuladen zeichnen mit dem gespeicherten Satz: den neuen Stand gleich eintragen
          if (d.abbruch) r.abbruch = d.abbruch;
          if (d.grade !== undefined) r.grade = d.grade;
          if (!aufheben && !r.kommentar && r.abbruch) r.kommentar = r.abbruch.text;
          if (aufheben && r.abbruch && r.kommentar === r.abbruch.text) delete r.kommentar;
          listeNeu();
        })
        .catch(function (x) { abbruch.disabled = false; meldung("Das hat nicht geklappt: " + x.message, "bad"); });
    });
    var lrs = el.querySelector('[data-prl="lrs"]');
    if (lrs) lrs.addEventListener("click", function () {
      var an = !r.lrs;
      if (!global.confirm(an ? "Notenschutz LRS für " + C.wer(r) + " einschalten?\n\nIn dieser Abgabe zählt die Rechtschreibung dann nicht: Die Antworten werden neu gewertet, Punkte und Note können sich ändern.\n\nFür künftige Proben schaltest du LRS in der Verwaltung beim Code ein (Klasse → Codes & Namen)."
        : "Notenschutz LRS für " + C.wer(r) + " wieder ausschalten?\n\nIn dieser Abgabe zählt die Rechtschreibung dann wieder. Punkte und Note werden neu berechnet.")) return;
      lrs.disabled = true; lrs.textContent = "Wird neu gewertet …";
      global.fetch(C.api + LRS_ROUTE[C.modul], { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: C.passwort(), submissionId: r.id, lrs: an }) })
        .then(function (a) { return a.json().catch(function () { return {}; }).then(function (d) {
          if (!a.ok || !d.ok) throw new Error(d.message || (a.status === 404 && !d.error ? "Der Server kennt das noch nicht (alter Stand)." : d.error || "HTTP " + a.status));
          return d;
        }); })
        .then(function (d) {
          meldung(C.wer(r) + ": Notenschutz LRS ist " + (d.lrs ? "an – Rechtschreibung zählt nicht" : "aus") + ". Neu gewertet: " + d.score + " von " + d.total + " Punkten, Note " + d.grade + ".");
          var neu = C.neuLaden || global.loadResults;
          if (typeof neu === "function") neu(); else { r.lrs = d.lrs; zeichnen(); }
        })
        .catch(function (x) { zeichnen(); meldung("Das hat nicht geklappt: " + x.message, "bad"); });
    });
    if (geben) geben.addEventListener("click", function () {
      var k = global.prompt("Kommentar für " + C.wer(r) + " (erscheint über der Korrektur – kann leer bleiben):", "");
      if (k === null) return;
      geben.disabled = true;
      freigeben([r], true, k).then(function () { meldung("Die Probe ist an " + C.wer(r) + " zurückgegeben."); }).catch(function (x) { geben.disabled = false; meldung("Zurückgeben hat nicht geklappt: " + x.message, "bad"); });
    });
    if (nehmen) nehmen.addEventListener("click", function () {
      if (!global.confirm("Rückgabe an " + C.wer(r) + " zurücknehmen?\n\nDas Kind sieht die korrigierte Probe dann nicht mehr.")) return;
      nehmen.disabled = true;
      freigeben([r], false).then(function () { meldung("Die Rückgabe an " + C.wer(r) + " ist zurückgenommen."); }).catch(function (x) { nehmen.disabled = false; meldung("Das hat nicht geklappt: " + x.message, "bad"); });
    });
  }

  /* Weiterschreiben nach der Abgabe (13.11.2026, Wunsch der Lehrkraft: „einen button machen, dass der lehrer
     weiterschreiben erlauben kann“ – ein Kind hatte versehentlich abgegeben). Dieselbe Route wie die Verwaltung
     (Noten → Note anklicken): Das Kind öffnet die Probe mit seinem Code noch einmal, solange sie freigeschaltet ist; seine
     Antworten der Abgabe sind wieder da, die neue Abgabe ersetzt diese (Punkte, Note, Testregeln und Rückgabe neu). */
  function weiterStand(r) {
    if (r.weiter && r.weiter.erlaubtAm) return '<span class="stand" style="color:#1d4ed8">✏️ darf weiterschreiben (erlaubt am ' + esc(datum(r.weiter.erlaubtAm)) +
      ") – öffnet die Probe mit seinem Code, solange sie freigeschaltet ist</span>";
    var f = Array.isArray(r.fassungen) ? r.fassungen : [], v = f[f.length - 1];
    return v ? '<span class="stand" style="color:#1d4ed8">✏️ weitergeschrieben' + (v.grade !== undefined && v.grade !== "" ? " – vorher Note " + esc(v.grade) + " (" + esc(v.score) + " von " + esc(v.total) + " Punkten)" : "") + "</span>" : "";
  }
  function weiterSchalten(r, knopf) {
    var an = !(r.weiter && r.weiter.erlaubtAm);
    if (!global.confirm(an ? C.wer(r) + " darf „" + (r.testTitle || r.testId || "die Probe") + "“ weiterschreiben?\n\n" +
        "Das Kind öffnet die Probe mit seinem Code noch einmal – seine Antworten von der Abgabe sind dann wieder da. Die neue Abgabe ersetzt diese (Punkte, Note und Rückgabe beginnen neu).\n\n" +
        "Wichtig: Die Probe muss dafür freigeschaltet sein. Ist sie inzwischen gesperrt (auch von selbst nach 3 Stunden), schalte sie wieder frei."
      : "Weiterschreiben für " + C.wer(r) + " zurücknehmen?\n\nDas Kind kann die Probe dann nicht mehr öffnen, es bleibt bei dieser Abgabe.")) return;
    knopf.disabled = true;
    modulPost("/api/probe-weiter/erlauben", { modul: C.modul, submissionId: r.id, erlauben: an }).then(function (d) {
      r.weiter = d.weiter || undefined;
      meldung(an ? C.wer(r) + " darf weiterschreiben. " + (d.weiter && d.weiter.seite ? "Die Antworten der Abgabe sind beim Öffnen wieder da." :
        "Achtung: Bei dieser Abgabe sind die Antworten nicht gespeichert – das Kind beginnt mit leeren Feldern.") + " Die Probe muss freigeschaltet sein."
        : "Weiterschreiben für " + C.wer(r) + " ist zurückgenommen.", an && !(d.weiter && d.weiter.seite) ? "bad" : "");
      zeichnen();
    }).catch(function (x) {
      knopf.disabled = false;
      meldung("Weiterschreiben hat nicht geklappt: " + (x.message === "unbekannt" ? "Diese Probe kennt das Weiterschreiben noch nicht." : x.message), "bad");
    });
  }

  function dialog(html, beimSchliessen) {
    var dlg = doc.getElementById("prl-dlg");
    if (!dlg) { dlg = doc.createElement("dialog"); dlg.id = "prl-dlg"; doc.body.appendChild(dlg); }
    dlg.innerHTML = '<button type="button" class="zu">Schließen</button>' + html;
    dlg.querySelector(".zu").addEventListener("click", function () { dlg.close(); });
    dlg.onclose = beimSchliessen || null;
    if (typeof dlg.showModal === "function") { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute("open", "");
    return dlg;
  }
  function protokollZeigen(r) {
    dialog("<h3>" + esc(C.wer(r)) + '</h3><p class="unter">' + esc(r.testTitle || "") + "</p>" +
      (global.ProbeProtokoll ? global.ProbeProtokoll.html(r) : "<p>" + esc(r.verlassen || 0) + "× verlassen</p>"));
  }
  // Liste der Abgaben neu laden (die Seite zeichnet sie dann mit dem neuen Stand)
  function listeNeu() {
    var neu = C.neuLaden || global.loadResults;
    if (typeof neu === "function") neu(); else zeichnen();
  }

  /* „Punkte ändern“: jede Antwort einer Abgabe als richtig oder falsch werten. Jeder Klick speichert sofort
     (Route des Moduls, WERTEN_ROUTE); der Server rechnet Punkte und Note neu. Das geht vor und nach der Rückgabe –
     das Kind liest in seiner Korrektur immer den aktuellen Stand der Abgabe. */
  function wertenZeigen(r) {
    var geaendert = false, route = WERTEN_ROUTE[C.modul], ZAEHLT = "Zählt – richtig geschrieben: ";
    var dlg = dialog('<div id="prl-werten"></div>', function () {
      if (!geaendert) return;
      meldung(C.wer(r) + ": neu gewertet – " + r.score + " von " + r.total + " Punkten, Note " + r.grade + ".");
      listeNeu();
    });
    var box = dlg.querySelector("#prl-werten");
    var nrVon = function (d, i) { return d.nr != null ? d.nr : i + 1; };
    function zeile(d, i) {
      var ok = Boolean(d.correct), nr = nrVon(d, i);
      return '<div class="prl-z ' + (ok ? "ok" : "nein") + '"><div class="was"><b>' + esc(nr) + ". " + esc(d.prompt || "") + "</b>" +
        '<span class="antw">' + (d.given ? "„" + esc(text(d.given, d.labels)) + "“" : "<i>keine Antwort</i>") + "</span>" +
        (!ok && d.expected ? '<span class="neben">Lösung: ' + esc(text(d.expected, d.labels)) + "</span>" : "") +
        (d.comment ? '<span class="neben">' + esc(d.comment) + "</span>" : "") +
        (d.scoredBy === "lehrkraft" ? '<span class="selbst">von dir gewertet</span>' : d.ai ? '<span class="neben">von der KI anerkannt' + (d.aiReason ? ": " + esc(d.aiReason) : "") + "</span>" : "") + "</div>" +
        '<div class="wahl"><button type="button" data-nr="' + esc(nr) + '" data-p="1" aria-pressed="' + ok + '">✓ richtig</button>' +
        '<button type="button" data-nr="' + esc(nr) + '" data-p="0" aria-pressed="' + !ok + '">✗ falsch</button></div></div>';
    }
    function zeichne(hinweis, schlecht) {
      var alt = box.querySelector(".prl-liste"), oben = alt ? alt.scrollTop : 0, e = eintrag(r);
      box.innerHTML = "<h3>" + esc(C.wer(r)) + '</h3><p class="unter">' + esc(r.testTitle || "") + "</p>" +
        '<p class="note-stand"><b>Note ' + esc(r.grade) + "</b> · " + esc(r.score) + " von " + esc(r.total) + " Punkten (" + esc(r.percent) + " %)</p>" +
        '<p class="hinw">Mit „richtig“ oder „falsch“ wertest du eine Antwort selbst – jeder Klick wird sofort gespeichert, Punkte und Note rechnen sich neu. ' +
        (e ? "<b>📤 Zurückgegeben am " + esc(datum(e.freigegebenAm)) + ":</b> Das Kind sieht jede Änderung sofort in seiner Korrektur." : "Das geht auch dann noch, wenn die Probe schon zurückgegeben ist.") + "</p>" +
        '<div class="prl-liste">' + (r.details || []).map(zeile).join("") + '</div><p id="prl-wmsg" role="status"' + (schlecht ? ' class="bad"' : "") + ">" + esc(hinweis || "") + "</p>";
      box.querySelector(".prl-liste").scrollTop = oben;
    }
    box.addEventListener("click", function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest("button[data-p]") : null;
      if (!b || b.disabled || b.getAttribute("aria-pressed") === "true") return;
      var nr = Number(b.getAttribute("data-nr")), punkte = Number(b.getAttribute("data-p"));
      var d = (r.details || []).filter(function (x, i) { return Number(nrVon(x, i)) === nr; })[0];
      if (!d) return;
      Array.prototype.forEach.call(box.querySelectorAll("button[data-p]"), function (x) { x.disabled = true; });
      modulPost(route, { submissionId: r.id, nr: nr, points: punkte }).then(function (a) {
        // Rückmeldung wie auf dem Server: Der Hinweis der Regel („Großschreibung: …“) steht nur da, solange die Antwort nicht zählt
        var bisher = String(d.comment || "").indexOf(ZAEHLT) === 0 ? "" : d.comment || "";
        if (punkte) { if (bisher && !d.regelHinweis) d.regelHinweis = bisher; d.comment = ""; }
        else d.comment = bisher || d.regelHinweis || "";
        d.correct = punkte === 1; d.scoredBy = "lehrkraft"; d.typo = false; d.ai = false; d.aiReason = "";
        r.score = a.score; r.percent = a.percent; r.grade = a.grade; geaendert = true;
        zeichne("Gespeichert: Nr. " + nr + " zählt jetzt als " + (punkte ? "richtig" : "falsch") + " – " + a.score + " von " + r.total + " Punkten, Note " + a.grade + ".");
      }).catch(function (x) { zeichne("Das hat nicht geklappt: " + x.message, true); });
    });
    zeichne();
  }

  /* „Nachwerten“: Der Server prüft die gespeicherten Antworten der angezeigten Abgaben nach den aktuellen Regeln
     (ohne KI) und wertet nur auf. Der Bericht nennt jede Antwort, die jetzt zählt. */
  function nachwerten(rows, knopf) {
    if (!global.confirm(rows.length + (rows.length === 1 ? " angezeigte Abgabe" : " angezeigte Abgaben") + " nach den aktuellen Regeln nachwerten?\n\n" +
      "Der Server prüft die gespeicherten Antworten noch einmal (ohne KI). Es wird nur aufgewertet: Eine Antwort, die nach den aktuellen Regeln richtig ist, bekommt ihren Punkt – " +
      "zum Beispiel die richtige Vokabel mit einer weiteren richtigen Form dahinter. Was schon zählt und was du selbst gewertet hast, bleibt.\n\n" +
      "Ist eine Probe schon zurückgegeben, sieht das Kind den neuen Stand sofort.")) return;
    knopf.disabled = true;
    modulPost(NACHWERTEN_ROUTE[C.modul], { submissionIds: rows.map(function (r) { return r.id; }) }).then(function (d) {
      var liste = d.abgaben || [];
      knopf.disabled = false;
      if (!liste.length) { meldung("Nachgewertet: keine Änderung – alle Antworten sind schon nach den aktuellen Regeln gewertet."); return; }
      meldung("Nachgewertet: " + d.anzahl + (d.anzahl === 1 ? " Antwort zählt" : " Antworten zählen") + " jetzt als richtig.");
      dialog("<h3>Nachgewertet</h3>" + '<p class="hinw">' + esc(d.anzahl) + (d.anzahl === 1 ? " Antwort zählt" : " Antworten zählen") + " jetzt als richtig – bei " +
        liste.length + (liste.length === 1 ? " Kind" : " Kindern") + ". Alles andere ist unverändert.</p>" + '<div class="prl-liste">' + liste.map(function (a) {
          return '<div class="prl-z ok"><div class="was"><b>' + esc(C.wer(a)) + "</b>" + (a.antworten || []).map(function (x) {
            return '<span class="antw">Nr. ' + esc(x.nr) + " · " + esc(x.prompt) + " → „" + esc(x.given) + "“</span>";
          }).join("") + '<span class="neben">vorher ' + esc(a.vorher.score) + " Punkte, Note " + esc(a.vorher.grade) + " · jetzt " + esc(a.score) + " von " + esc(a.total) + " Punkten, Note " + esc(a.grade) + "</span></div></div>";
        }).join("") + "</div>", listeNeu);
    }).catch(function (x) { knopf.disabled = false; meldung("Nachwerten hat nicht geklappt: " + x.message, "bad"); });
  }

  function leiste() {
    // Die Leiste steht über der Ergebnistabelle – oder über der Liste der Abgaben, die die Seite nennt (cfg.liste)
    var tabelle = ZELLEN.length ? (ZELLEN[0].td.closest("table") || (C.liste && C.liste()) || null) : null;
    var alt = doc.getElementById("prl-leiste");
    if (!tabelle) { if (alt) alt.remove(); return; }
    // Nur die Abgaben der gewählten Klasse (Klassenfilter): Zählen, Excel, Drucken, Zurückgeben, Nachwerten
    var kl = aktiveKlasse(), rows = ZELLEN.filter(function (z) { return passt(z.r, kl); }).map(function (z) { return z.r; }), mitCode = rows.filter(function (r) { return r.code; });
    var zurueck = mitCode.filter(eintrag).length, offen = mitCode.filter(function (r) { return !eintrag(r); });
    var haken = alt ? mitLoesung() : true, letzte = Date.now() - LETZTE.zeit < 30000 ? LETZTE : { text: "", art: "" };
    if (alt) alt.remove();
    var el = doc.createElement("div"); el.id = "prl-leiste"; el.className = "prl-leiste";
    el.innerHTML = klassenWahl() + (kl && !rows.length ? "<span><b>Aus Klasse " + esc(kl) + " gibt es hier keine Abgaben.</b></span>" : "") +
      "<span><b>📤 " + zurueck + " von " + mitCode.length + "</b> an die Kinder zurückgegeben" + (kl ? " (Klasse " + esc(kl) + ")" : "") + "</span>" +
      '<label><input type="checkbox" id="prl-loesung"' + (haken ? " checked" : "") + '> mit Lösungen</label><span class="platz"></span>' +
      (NACHWERTEN_ROUTE[C.modul] ? '<button type="button" class="neben" id="prl-nachwerten" title="Die gespeicherten Antworten der angezeigten Abgaben nach den aktuellen Regeln noch einmal prüfen – es wird nur aufgewertet">🔁 Nachwerten</button>' : "") +
      (FEHLERWOERTER[C.modul] ? '<button type="button" class="neben" id="prl-fehler" title="Welches Wort war wie oft falsch – und was haben die Kinder stattdessen geschrieben?">📕 Fehlerwörter</button>' : "") +
      '<button type="button" class="neben" id="prl-excel" title="Excel-Datei: je Probe und Klasse ein Blatt mit Thema, Klasse, Datum, Name und Note – Noten farbig, mit Notenspiegel und Schnitt">📊 Notenliste (Excel)</button>' +
      '<button type="button" class="neben" id="prl-alle-druck">🖨 Alle für die Eltern drucken</button>' +
      '<button type="button" id="prl-alle"' + (offen.length ? "" : " disabled") + ">📤 Alle zurückgeben</button>" +
      schluesselUebersicht(rows) +
      "<p>Zurückgegebene Proben sehen die Kinder mit ihrem Code auf der Startseite unter „Zurückbekommen“: Antworten, Punkte, bei Fehlern die richtige Lösung – zum Ansehen und zum Drucken für die Eltern. " +
      "Die Elternansicht kannst du auch selbst drucken, einzeln oder für alle Abgaben der Liste (je Kind ein Blatt mit Unterschriftsfeld). " +
      "🔎 Probenmodus: Hat ein Kind die Probe verlassen oder etwas einfügen wollen, steht das mit Uhrzeit und Dauer bei seiner Abgabe. " +
      "✏️ Weiterschreiben erlauben: Hat ein Kind zu früh abgegeben, öffnet es die Probe mit seinem Code noch einmal (solange sie freigeschaltet ist) – seine Antworten sind wieder da." +
      (WERTEN_ROUTE[C.modul] ? " ✏️ Punkte ändern: jede Antwort selbst als richtig oder falsch werten – auch wenn die Probe schon zurückgegeben ist; das Kind sieht dann den neuen Stand." : "") +
      (NACHWERTEN_ROUTE[C.modul] ? " 🔁 Nachwerten: prüft die gespeicherten Antworten nach den aktuellen Regeln und wertet nur auf." : "") + "</p>" +
      '<span id="prl-msg" role="status"></span>';
    tabelle.parentNode.insertBefore(el, tabelle);
    if (letzte.text) { var m = doc.getElementById("prl-msg"); m.textContent = letzte.text; m.style.color = letzte.art === "bad" ? "#b3261e" : "#17633a"; }
    var wahl = doc.getElementById("prl-klasse");
    if (wahl) wahl.addEventListener("change", function () {
      KLASSE_WAHL = wahl.value === "alle" ? "" : wahl.value;
      adresseMerken(KLASSE_WAHL);
      filtern(); leiste();
      var neu = doc.getElementById("prl-klasse"); if (neu) neu.focus();
    });
    doc.getElementById("prl-alle-druck").addEventListener("click", function () { if (rows.length) drucken(rows); });
    var nach = doc.getElementById("prl-nachwerten");
    if (nach) nach.addEventListener("click", function () { nachwerten(rows, nach); });
    var fw = doc.getElementById("prl-fehler");
    if (fw) fw.addEventListener("click", function () { fehlerwoerter(rows); });
    doc.getElementById("prl-excel").addEventListener("click", function () {
      if (!rows.length) { meldung("In der Liste stehen keine Abgaben.", "bad"); return; }
      notenliste(rows).then(function (n) { meldung("Die Notenliste wurde als Excel-Datei gespeichert (" + n + (n === 1 ? " Blatt" : " Blätter") + ")."); })
        .catch(function (x) { meldung("Die Excel-Datei konnte nicht erstellt werden: " + x.message, "bad"); });
    });
    doc.getElementById("prl-alle").addEventListener("click", function () {
      if (!offen.length) return;
      if (!global.confirm(offen.length + (offen.length === 1 ? " Probe" : " Proben") + " der Liste an die Kinder zurückgeben?\n\nDie Kinder sehen dann ihre Antworten, die Punkte und " +
        (mitLoesung() ? "bei Fehlern die richtige Lösung" : "ihre Fehler (ohne Lösungen)") + " – auf der Startseite unter „Zurückbekommen“.")) return;
      var knopf = doc.getElementById("prl-alle"); knopf.disabled = true;
      freigeben(offen, true).then(function (d) { meldung(d.anzahl + (d.anzahl === 1 ? " Probe ist" : " Proben sind") + " zurückgegeben."); })
        .catch(function (x) { knopf.disabled = false; meldung("Zurückgeben hat nicht geklappt: " + x.message, "bad"); });
    });
  }
  function zeichnen() {
    geplant = false;
    ZELLEN = ZELLEN.filter(function (z) { return doc.body.contains(z.td); });
    ZELLEN.forEach(widget);
    filtern();
    leiste();
  }

  // Wird beim Zeichnen jeder Zeile gerufen; die Knöpfe erscheinen, sobald der Stand der Rückgaben geladen ist
  function zelle(td, r) {
    if (!C || !td || !r) return;
    var el = doc.createElement("div"); el.className = "prl";
    td.appendChild(el);
    ZELLEN.push({ td: td, r: r, el: el });
    if (geplant) return;
    geplant = true;
    global.setTimeout(function () {
      if (!STAND) { geplant = false; return; }          // start() zeichnet, sobald der Stand da ist
      // Liste neu geladen („Aktualisieren“): auch den Stand der Rückgaben neu holen – z. B. „geöffnet am …“
      if (Date.now() - standZeit > 1500) standLaden().then(zeichnen); else zeichnen();
    }, 0);
  }
  var standZeit = 0;
  function standLaden() {
    return post("stand", { modul: C.modul }).then(function (d) { STAND = d.stand || {}; if (d.schluessel) NOTENSCHL = d.schluessel; standZeit = Date.now(); }).catch(function () { STAND = STAND || {}; });
  }

  function speicherHinweis() {
    var box = doc.getElementById("speicher-hinweis");
    if (!box) return;
    // data-klasse: Grundklasse der Seite für Hinweise („note“ oder „notice“), data-datei: „CSV-Datei“ oder „Excel-Datei“
    var klasse = box.getAttribute("data-klasse") || "note", datei = box.getAttribute("data-datei") || "CSV-Datei";
    global.fetch(C.api + "/api/proben-speicher/status").then(function (r) { return r.json(); }).then(function (d) {
      box.hidden = false;
      if (d && d.ok && d.verbunden) {
        box.className = klasse + " ok";
        box.innerHTML = "<strong>✓ Die Abgaben sind dauerhaft gespeichert.</strong><br>Sie liegen in der Datenbank der Proben und bleiben auch nach einem Neustart des Servers erhalten. Die " + esc(datei) + " ist eine zusätzliche Kopie für deine Unterlagen.";
      } else {
        box.className = klasse + " bad";
        box.innerHTML = "<strong>Ergebnisse gleich nach der Stunde als " + esc(datei) + " sichern.</strong><br>Die Datenbank der Proben ist gerade nicht verbunden: Bei einem Neustart des Servers können die Abgaben verloren gehen. Die " + esc(datei) + " auf deinem Rechner ist dann die dauerhafte Kopie.";
      }
    }).catch(function () {});
  }

  function start(cfg) {
    C = cfg; STAND = null; ZELLEN = []; KLASSE_WAHL = klasseAusAdresse();
    stil();
    speicherHinweis();
    // Anzeige des Probenmodus (js/probe-protokoll.js) nachladen – liegt neben diesem Skript
    if (!global.ProbeProtokoll && EIGENES && !doc.getElementById("prl-protokoll-skript")) {
      var ps = doc.createElement("script"); ps.id = "prl-protokoll-skript"; ps.src = EIGENES.replace(/[^/]*$/, "") + "probe-protokoll.js?v=20261124";
      ps.onload = function () { if (STAND) zeichnen(); };
      doc.head.appendChild(ps);
    }
    return standLaden().then(zeichnen);
  }

  // Export-Datei des Servers (CSV oder Excel) vor dem Speichern um die Namen ergänzen: Der Server kennt nur Codes, die
  // Namensliste liegt in diesem Browser. js/export-namen.js liegt neben diesem Skript und wird beim ersten Export geladen.
  // Ist eine Klasse gewählt (Klassenfilter), enthält die Datei nur deren Abgaben.
  function mitNamen(blob) {
    var kl = C ? aktiveKlasse() : "";
    return skript("export-namen.js", "GrumiExportNamen").then(function (E) { return E ? E.datei(blob, C && C.namen, { klasse: kl }) : blob; });
  }
  // Ein Skript nachladen, das neben diesem liegt (einmal); liefert sein Objekt oder null
  function skript(datei, name) {
    return new Promise(function (fertig) {
      if (global[name] || !EIGENES) return fertig();
      var s = doc.createElement("script"); s.src = EIGENES.replace(/[^/]*$/, "") + datei;
      s.onload = fertig; s.onerror = fertig;
      doc.head.appendChild(s);
    }).then(function () { return global[name] || null; });
  }

  /* „Fehlerwörter“ (Vokabeltest): Auswertung der angezeigten Abgaben – welches Wort wie oft falsch war und was die
     Kinder stattdessen geschrieben haben. Gerechnet wird hier im Browser aus den Antworten, die die Liste schon hat.
     Jedes Kind findet seine eigenen falschen Wörter in seiner Merkliste (merkliste.html), sobald die Probe zurückgegeben ist. */
  function fehlerwoerter(rows) {
    var map = {}, reihe = [];
    rows.forEach(function (r) {
      (r.details || []).forEach(function (d) {
        var k = String(d.prompt || "") + "|" + String(d.expected || "");
        if (!map[k]) { map[k] = { prompt: d.prompt || "", expected: text(d.expected, d.labels), gesamt: 0, falsch: 0, leer: 0, antworten: {} }; reihe.push(map[k]); }
        var w = map[k]; w.gesamt++;
        if (d.correct) return;
        w.falsch++;
        var g = String(d.given || "").trim();
        if (!g) w.leer++; else w.antworten[g] = (w.antworten[g] || 0) + 1;
      });
    });
    var liste = reihe.filter(function (w) { return w.falsch; }).sort(function (a, b) { return b.falsch / b.gesamt - a.falsch / a.gesamt || b.falsch - a.falsch || a.prompt.localeCompare(b.prompt, "de"); });
    var fehler = liste.reduce(function (n, w) { return n + w.falsch; }, 0);
    var h = "<h3>📕 Fehlerwörter</h3>" + '<p class="unter">' + rows.length + (rows.length === 1 ? " Abgabe" : " Abgaben") + " · " + reihe.length + (reihe.length === 1 ? " Wort" : " Wörter") +
      " · " + fehler + " falsche Antworten</p>" +
      '<p class="hinw">Am häufigsten falsch steht oben. Jedes Kind findet seine eigenen falschen Wörter in seiner <b>Merkliste</b> (Startseite → Zurückbekommen → „Meine Merkliste“) und kann sie dort üben – sobald du die Probe zurückgegeben hast.</p>';
    if (!liste.length) h += '<p class="hinw"><b>Kein Wort war falsch.</b></p>';
    else h += '<div class="prl-liste">' + liste.map(function (w) {
      var anteil = Math.round(w.falsch / w.gesamt * 100);
      var haeufig = Object.keys(w.antworten).sort(function (a, b) { return w.antworten[b] - w.antworten[a] || a.localeCompare(b); }).slice(0, 4)
        .map(function (a) { return "„" + esc(a) + "“" + (w.antworten[a] > 1 ? " " + w.antworten[a] + "×" : ""); });
      if (w.leer) haeufig.push("leer " + w.leer + "×");
      return '<div class="prl-z nein"><div class="was"><b>' + esc(w.prompt) + " → " + esc(w.expected) + "</b>" +
        '<span class="neben">geschrieben: ' + haeufig.join(" · ") + "</span></div>" +
        '<div class="prl-anteil" title="' + w.falsch + " von " + w.gesamt + ' falsch"><b>' + w.falsch + " von " + w.gesamt + '</b><span class="balken"><i style="width:' + anteil + '%"></i></span></div></div>';
    }).join("") + "</div>";
    dialog(h);
  }

  /* „Notenliste (Excel)“: die angezeigten Abgaben als Excel-Mappe – je Probe und Klasse ein Blatt mit Thema, Klasse,
     Datum, Name und Note (Noten farbig), Notenspiegel und Schnitt. Gebaut im Browser (js/noten-excel.js), damit die
     Namen aus der Namensliste dabeistehen. */
  function notenliste(rows) {
    return skript("noten-excel.js", "GrumiNotenExcel").then(function (E) {
      if (!E) throw new Error("Die Datei noten-excel.js konnte nicht geladen werden.");
      var gruppen = {}, reihe = [];
      rows.forEach(function (r) {
        var k = (r.testId || r.testTitle || "") + "|" + (r.className || "");
        if (!gruppen[k]) { gruppen[k] = { r: r, rows: [] }; reihe.push(gruppen[k]); }
        gruppen[k].rows.push(r);
      });
      reihe.sort(function (a, b) { return String(a.r.className || "").localeCompare(String(b.r.className || ""), "de") || String(a.r.testTitle || "").localeCompare(String(b.r.testTitle || ""), "de"); });
      var tag = function (r) { return String(r.testDate || r.submittedAt || "").slice(0, 10); };
      var blaetter = reihe.map(function (g) {
        return E.probe({
          fach: C.fach || "", titel: g.r.testTitle || g.r.testId || "", klasse: g.r.className || "",
          datum: g.rows.map(tag).filter(Boolean).sort()[0] || "",
          zeilen: g.rows.map(function (r) {
            // Kopierversuche (seit 24.11.2026): eigene Spalte mit der Zahl, der Text steht in der Bemerkung
            var PP = global.ProbeProtokoll, kz = PP && PP.kopierZahl ? PP.kopierZahl(r) : Number(r.kopierversuche) || 0;
            var texte = PP && PP.kopierListe ? PP.kopierListe(r).filter(function (e) { return e.text; }).map(PP.kopierZeile).join(" | ") : "";
            return { name: r.code ? (C.namen || {})[r.code] || "" : [r.firstName, r.lastName].filter(Boolean).join(" "), code: r.code || "",
              note: r.grade, punkte: r.score, max: r.total, prozent: r.percent, kopierversuche: kz,
              bemerkung: [r.lrs ? "Notenschutz LRS" : "", r.verlassen ? r.verlassen + "× verlassen" : "", kz ? kz + (kz === 1 ? " Kopierversuch" : " Kopierversuche") + (texte ? ": " + texte : "") : "",
                r.needsReview ? "KI-Bewertung noch prüfen" : ""].filter(Boolean).join(" · ") };
          })
        });
      });
      var name = (reihe.length === 1 ? [reihe[0].r.className, reihe[0].r.testTitle || reihe[0].r.testId].filter(Boolean).join(" ") : C.fach || "Proben");
      E.laden(blaetter, "Notenliste " + name.replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 70) + " " + new Date().toISOString().slice(0, 10) + ".xlsx");
      return blaetter.length;
    });
  }

  global.ProbeRueckgabeLehrer = { start: start, zelle: zelle, blattDaten: blattDaten, mitNamen: mitNamen };
})(window);
