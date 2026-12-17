/* Deutsch 7: Bausteine für die Lernmodule Erzählen, Sachtexte, Literatur und Medien.
 * Grundlage sind die Bausteine von NT 7 (../NT/modul-basis.js: Ankreuzen, Lückentext, Zuordnen, Richtig/Falsch,
 * Reihenfolge, Paare, offene Frage mit KI-Hinweis, Abschlussquiz, M7-Aufgaben, Lernstand, Freischaltung).
 * Hier kommt dazu, was Deutsch braucht:
 *   lesetext    Text mit festen Zeilennummern (aus der Textdatenbank texte/, D7Texte)
 *   beleg       Textstelle finden: Zeilen im Text antippen (trainiert Textbelege und Zeilenangaben)
 *   markieren   Schlüsselwörter in einem Satz oder Absatz antippen
 *   schreiben   Schreibtrainer: eigener Text, Rückmeldung der KI in fünf Teilen (schreibt den Text nicht neu),
 *               mit Code werden die Fassungen für die Lehrkraft aufbewahrt (Server /api/d7/schreiben/feedback)
 *   korrigieren kurzer eigener Text, den die KI korrigiert: Rechtschreibung ausgebessert, Falsches durchgestrichen und
 *               daneben die Überarbeitung, Bausteine abgehakt (Server /api/d7/schreiben/korrektur)
 *   regelheft   Eintrag zum Abschreiben ins Regelheft;  zusammen  Texte mehrerer Schreibaufgaben am Stück
 *   loesungen   Musterlösungen zum Aufklappen, die die Lehrkraft je Klasse freischaltet (Zusatz in themen.js)
 *   hilfen      Hilfen in Stufen (bei jedem Baustein möglich: hilfen: ["Tipp", "genauer", "Schritt für Schritt"])
 *   hoertext, duell, tischduell – siehe d7-spiel.js
 *
 * Eine Modulseite ist eine kleine HTML-Datei mit <div id="d7-seite"></div>; ihr Inhalt steht als Daten in
 * inhalt/<id>.js:   D7Kit.seite({ id, titel, einleitung, zeit, ziele, glossar, stationen: [{ kurz, ober, titel, teile: […] }], weiter })
 * Jeder Teil: { art, id, titel, tag, lead, m7, nur, hilfen, … }
 *   m7: true       M7-Aufgabe – für M-Klassen Pflicht, für R-Klassen freiwillig (Modul.plus)
 *   nur: "R"|"M"   nur für diesen Zug (z. B. kürzerer Text und mehr Hilfen für R7, längerer Text für M7)
 *   foerder: { href, text, ab? }   Förder-Link (Englisch 7, seit 14.11.2026): Ist eine Aufgabe dieses Teils ab-mal (Vorgabe 2)
 *                  falsch geprüft, erscheint darunter „Das ist noch schwer?“ mit dem Link zu einer kleinen Extra-Übung
 *                  (href vom Ordner der Seite aus). Freiwillig – zählt nicht zum Lernstand. Ohne foerder ändert sich nichts.
 *                  Geht auch an einer Aufgabe in den fragen eines hoertext (d7-spiel.js, seit 14.11.2026).
 * R7 oder M7 kommt aus der Anmeldung mit Code; ohne Anmeldung (Vorschau, Lehrercode) lässt sich die Fassung umschalten.
 */
(function () {
  "use strict";
  // Jahrgang: 7 (Vorgabe) oder 8 – Deutsch 8 setzt window.DEUTSCH_NR vor diesem Skript (8/Deutsch/…html)
  // Anderes Fach mit denselben Bausteinen (Englisch 9R): Die Kursliste der Seite nennt Name, Adresse und Speicher
  // (GRUMI_KURS.BAUSTEINE, siehe js/kursliste.js). Ohne diese Angabe gilt wie bisher Deutsch 7 oder 8.
  const KF = (window.GRUMI_KURS && window.GRUMI_KURS.BAUSTEINE) || null;
  const DNR = window.DEUTSCH_NR || (window.GRUMI_KURS && window.GRUMI_KURS.NR) || 7, DNAME = KF ? KF.name : "Deutsch " + DNR, DAPI = KF ? KF.api : "/api/d" + DNR;
  const M = window.Modul, { $, $$, esc } = M;
  const SERVER = location.hostname.endsWith("onrender.com") ? "" : "https://englisch-9.onrender.com";
  const bauer = {}, teile = [];
  let CFG = null, ZUG = "M", MODUL_ID = "";
  // Förder-Links: Aufgabe (Kennung) -> { card, f }; erscheint nach f.ab Fehlversuchen (Ereignis aus modul-basis.js)
  const FOERDER = {};
  document.addEventListener("grumi-versuch", e => {
    const d = e.detail || {}, x = FOERDER[d.id];
    if (!x || d.ok || d.fehler < (x.f.ab || 2) || x.card.querySelector(".foerder")) return;
    const box = document.createElement("div"); box.className = "foerder"; box.setAttribute("role", "note");
    box.innerHTML = `<span class="foerder-i" aria-hidden="true">🧩</span><div><b>Das ist noch schwer?</b> Kein Problem – übe es zuerst in einer kleinen Extra-Übung und komm dann hierher zurück.<br>` +
      `<a class="btn" href="${esc(x.f.href)}">${esc(x.f.text || "Extra-Übung")} →</a></div>`;
    x.card.appendChild(box);
  });
  // Neue Aufgaben seit vorher (Menge der Kennungen vor dem Bauen) dem Förder-Link f zuordnen
  const foerderMerken = (card, f, vorher) => {
    if (f && vorher && M.aufgabenIds) M.aufgabenIds().filter(id => !vorher.has(id)).forEach(id => { FOERDER[id] = { card, f }; });
  };
  const istR = () => ZUG === "R";
  const woerter = s => window.D7Zeilen.woerter(String(s || ""));
  // Text für den Zug des Kindes: "id" oder { R: "id", M: "id" }
  function textFuer(x) {
    const id = typeof x === "string" ? x : x ? x[ZUG] || x.M || x.R : "";
    const t = window.D7Texte.get(id);
    if (!t) console.error(DNAME + ": Text fehlt in der Textdatenbank: " + id);
    return t || { id: id, titel: "Text fehlt", absaetze: ["Dieser Text konnte nicht geladen werden."] };
  }
  const klartext = html => { const d = document.createElement("div"); d.innerHTML = html; return d.textContent.replace(/\s+/g, " ").trim(); };

  /* ---------- Seite aufbauen ---------- */
  function seite(cfg) {
    CFG = cfg; MODUL_ID = cfg.id;
    const D7 = KF ? window.GRUMI_KURS : window["D" + DNR], reg = D7.modulVon(cfg.id), thema = reg ? reg.thema : { id: "", titel: DNAME };
    const key = reg && reg.modul.key ? reg.modul.key : (KF ? KF.speicher : "grumi-d" + DNR + "-") + cfg.id + "-v1";
    const root = $("#d7-seite"), st = cfg.stationen;
    // Sprungmarke des Themenbereichs in der Übersicht (Englisch: „thema-u1“) und Kopfzeile mit Fach und Klasse
    const anker = thema.id ? "#" + ((KF && KF.anker) || "") + thema.id : "";
    const fachZeile = KF ? esc(KF.klasse || DNAME) : "Deutsch · Klasse " + DNR + "M / " + DNR + "R";
    document.title = cfg.titel + " | " + DNAME;
    root.innerHTML = `<header class="top"><div class="wrap top-in"><a class="brand" href="index.html${anker}">GRUMI<small>${DNAME}</small></a>
        <nav class="stations" id="stations">${st.map((s, i) => `<a href="#s${i + 1}"><b>${i + 1}</b>${esc(s.kurz)}</a>`).join("")}</nav>
        <span class="stars" id="stars" title="Gelöste Aufgaben">⭐ 0</span></div><div class="readbar" id="readbar"></div></header>
      <div class="hero"><canvas id="heroCanvas" aria-hidden="true"></canvas><div class="wrap">
        <nav class="navlinks" aria-label="Zu den Übersichtsseiten" style="margin-bottom:22px"><a href="index.html${anker}">📚 Übersicht ${DNAME}</a><a href="../../index.html#lernen">🏫 Alle Klassen &amp; Fächer</a><a href="../../index.html">🏠 Startseite Lernplattform</a></nav>
        <div class="eyebrow">${fachZeile} · ${esc(thema.titel)}${reg ? (reg.modul.extra ? " · Zusatz" : KF ? "" : " · Modul " + reg.nr) : ""}</div>
        <h1>${esc(cfg.titel)}</h1><p>${cfg.einleitung || ""}</p>
        <div class="zeit">⏱ ${esc(cfg.zeit || "etwa 40 Minuten")} · am Tablet oder am PC</div>
        <div class="hero-cta"><a class="btn light" href="#s1">Los geht's ↓</a></div>
        <div class="goals">${(cfg.ziele || []).map(z => `<div>${z}</div>`).join("")}</div></div></div>
      <main class="wrap"><div id="d7-fassung"></div><div id="modulStand" aria-label="Dein Lernfortschritt in diesem Modul"></div>
        ${st.map((s, i) => `<section class="station" id="s${i + 1}"><div class="st-head"><div class="st-num">${i + 1}</div><div><div class="eyebrow">${esc(s.ober || "")}</div><h2>${esc(s.titel)}</h2></div></div></section>`).join("")}
        <div class="card" id="d7-weiter"></div></main>
      <footer class="wrap">${DNAME} · Modul „${esc(cfg.titel)}“ · Dein Fortschritt wird auf diesem Gerät gespeichert${cfg.quellen ? " · " + cfg.quellen : ""}.</footer>
      <div id="pop" role="dialog" aria-live="polite"><button class="x" aria-label="Schließen">×</button><h5></h5><p></p></div><div id="lb"><img alt=""></div><canvas id="confetti"></canvas>`;

    M.init({ key, api: DAPI + "/uebung/feedback", thema: cfg.thema || thema.titel + ": " + cfg.titel, glossary: cfg.glossar || {}, hero: cfg.hero });
    // Bilder mit class="zoomable": Großansicht beim Antippen. M.init bindet nur Bilder, die schon da sind – die Karten
    // der Stationen entstehen aber erst danach. Deshalb hier einmal für die ganze Seite.
    root.addEventListener("click", e => {
      const bild = e.target && e.target.closest ? e.target.closest("img.zoomable") : null;
      if (!bild || bild.closest("#lb")) return;
      $("#lb img").src = bild.currentSrc || bild.src; $("#lb img").alt = bild.alt; $("#lb").classList.add("show");
    });

    // R oder M? Aus der Anmeldung; sonst aus dem Link (?zug=R) – dann lässt sich die Fassung umschalten
    const a = M.anmeldung(), fest = a && new RegExp("^" + DNR + "[MR]$").test(String(a.zug || ""));
    ZUG = M.zug() || "M";
    // Fach mit nur einem Zug (Englisch 9R): keine zweite Fassung, also auch kein Umschalter
    if (KF && KF.zug) ZUG = KF.zug;
    if (!fest && !(KF && KF.zug)) {
      const mit = z => { const p = new URLSearchParams(location.search); p.set("zug", z); return "?" + p.toString(); };
      $("#d7-fassung").innerHTML = `<p class="d7-fassung">Du siehst die Fassung für <a href="${mit("R")}" class="${ZUG === "R" ? "an" : ""}">R${DNR}</a><a href="${mit("M")}" class="${ZUG === "M" ? "an" : ""}">M${DNR}</a><span style="font-weight:600">Mit Code angemeldet bekommt jedes Kind automatisch die Fassung seiner Klasse.</span></p>`;
    }

    const mc = [];
    st.forEach((s, i) => {
      const sec = $("#s" + (i + 1));
      (s.teile || []).forEach(teil => {
        if (teil.nur && teil.nur !== ZUG) return;
        if (!bauer[teil.art]) { console.error(DNAME + ": unbekannter Baustein „" + teil.art + "“"); return; }
        const card = document.createElement("div"); card.className = "card" + (teil.klasse ? " " + teil.klasse : "");
        const tags = (teil.m7 ? '<span class="task-tag m7">' + (KF && KF.plusTag ? esc(KF.plusTag) : "M" + DNR + " · für " + DNR + "R freiwillig") + "</span> " : "") + (teil.tag ? `<span class="task-tag${teil.zusatz ? " zusatz-tag" : ""}">${esc(teil.tag)}</span>` : "");
        card.innerHTML = (tags ? `<div>${tags}</div>` : "") + (teil.titel ? `<h3>${esc(teil.titel)}</h3>` : "") + (teil.lead ? `<p class="lead">${teil.lead}</p>` : "") + '<div class="teil-box"></div>';
        sec.appendChild(card);
        const box = $(".teil-box", card), los = () => bauer[teil.art](box, teil, card);
        const vorher = teil.foerder && M.aufgabenIds ? new Set(M.aufgabenIds()) : null;
        if (teil.m7) M.plus(los); else los();
        if (vorher) foerderMerken(card, teil.foerder, vorher);
        if (teil.art === "mc") teil.fragen.forEach(q => { if (!Array.isArray(q.a)) mc.push(q); });
        if (teil.hilfen) hilfen(card, teil.hilfen, teil.loesung);
        teile.push({ art: teil.art, id: teil.id, teil, box, card });
      });
    });
    // Abschlussquiz aus allen Ankreuzfragen der Seite (cfg.quiz: true oder { profi: "Titel" })
    if (cfg.quiz && mc.length >= 6) {
      const sec = $("#s" + st.length), card = document.createElement("div"); card.className = "card";
      card.innerHTML = '<div><span class="task-tag">Profi-Check</span></div><h3>Abschlussquiz</h3><div class="teil-box"></div>';
      sec.appendChild(card);
      M.makeQuiz($(".teil-box", card), mc, "quiz", (cfg.quiz && cfg.quiz.profi) || "Stark");
    }
    if (cfg.glossar && Object.keys(cfg.glossar).length) {
      const sec = $("#s" + st.length), card = document.createElement("div"); card.className = "card";
      card.innerHTML = '<h3>Wortspeicher</h3><div class="words"></div>';
      sec.appendChild(card);
      $(".words", card).innerHTML = Object.values(cfg.glossar).sort((x, y) => x[0].localeCompare(y[0], "de")).map(g => `<div class="word"><b>${esc(g[0])}</b><p>${esc(g[1])}</p></div>`).join("");
    }
    const w = cfg.weiter;
    $("#d7-weiter").innerHTML = `<h3 style="margin-top:0">Wie geht es weiter?</h3><p>${w && w.text ? w.text : "Du hast das Ende dieses Moduls erreicht."}</p>
      <nav class="navlinks light" aria-label="Weiter">${w && w.href ? `<a href="${esc(w.href)}">➜ ${esc(w.titel)}</a>` : ""}<a href="index.html${anker}">📚 Zur Übersicht ${DNAME}</a></nav>`;

    // Haupttext der Seite (cfg.haupttext) lässt sich von jeder Station aus einblenden
    if (cfg.haupttext) {
      const knopf = document.createElement("button"); knopf.className = "btn d7-textknopf"; knopf.type = "button"; knopf.textContent = "📖 Text";
      const lage = document.createElement("div"); lage.className = "d7-textlage"; lage.hidden = true;
      lage.innerHTML = `<div class="d7-textlage-in"><button class="btn small ghost zu" type="button">✕ Zurück zu den Aufgaben</button>${window.D7Lesetext.html(textFuer(cfg.haupttext))}</div>`;
      document.body.appendChild(knopf); document.body.appendChild(lage);
      knopf.addEventListener("click", () => { lage.hidden = false; window.D7Lesetext.einpassen(lage); });
      lage.addEventListener("click", e => { if (e.target === lage || e.target.closest(".zu")) lage.hidden = true; });
      window.D7Lesetext.antippen(lage);
    }
    window.D7Lesetext.einpassen(root); window.D7Lesetext.antippen($("main", root));
    M.ready();
    // Ist das Modul gesperrt und niemand angemeldet, bekommt der Hinweis einen Knopf zur Code-Eingabe
    // (der Kasten „Dein Stand“ mit „Anmelden“ ist dann mit den Stationen verdeckt)
    let runden = 0;
    const takt = setInterval(() => {
      const nav = $("#nt7Sperre nav");
      if (nav && !$(".d7-an", nav) && !M.anmeldung() && window.Lernstand && window.Lernstand.anmelden) {
        const b = document.createElement("a"); b.href = "#"; b.className = "d7-an"; b.textContent = "🔑 Mit Code anmelden";
        b.addEventListener("click", e => { e.preventDefault(); window.Lernstand.anmelden(); });
        nav.insertBefore(b, nav.firstChild);
      }
      if (++runden > 40) clearInterval(takt);
    }, 500);
  }

  /* ---------- einfache Bausteine ---------- */
  bauer.text = (box, t) => { box.innerHTML = t.html; };
  bauer.merke = (box, t) => { box.innerHTML = `<div class="merke"><h4>${esc(t.kopf || "MERKE")}</h4>${t.html}</div>`; };
  bauer.beispiel = (box, t) => { box.innerHTML = `<div class="beispiel"><b class="kopf">${esc(t.kopf || "Beispiel")}</b>${t.html}</div>`; };
  bauer.karten = (box, t) => { box.innerHTML = `<div class="info-karten">${t.karten.map(k => `<div class="info-karte"><div class="big">${k.ic || ""}</div><h4>${esc(k.titel)}</h4><p>${k.text}</p></div>`).join("")}</div>`; };
  bauer.lesetext = (box, t) => { box.innerHTML = window.D7Lesetext.html(textFuer(t.lesetext)); };
  // Tabelle oder Balkendiagramm: daten = { typ: "tabelle", titel, kopf, reihen } oder { typ: "diagramm", titel, einheit, werte, hinweis }
  bauer.material = (box, t) => { box.innerHTML = window.D7Lesetext.html(Object.assign({ art: t.daten.typ === "tabelle" ? "Tabelle" : "Diagramm", quelle: "" }, t.daten)); };

  /* ---------- Formular ausfüllen ---------- */
  // teil: { id, karte: "HTML mit den Angaben", kopf: "Anmeldung …", felder: [{ label, loesung: ["…"], platz, wahl: ["…"] }] }
  // neutral: true (seit 17.12.2026) = kurze Eingaben ohne das Wort „Formular“, z. B. Werte aus einer Grafik ablesen wie in den Proben
  bauer.formular = (box, teil) => {
    const N = Boolean(teil.neutral);
    M.register(teil.id, box, (N ? "Eintragen: " : "Formular ausfüllen: ") + (teil.kopf || ""));
    const glatt = s => String(s || "").toLocaleLowerCase("de").replace(/ß/g, "ss").replace(/straße|strasse/g, "str.").replace(/\s+/g, " ").replace(/\s*\.\s*/g, ".").trim();
    box.innerHTML = (teil.karte ? `<div class="beispiel"><b class="kopf">Diese Angaben brauchst du</b>${teil.karte}</div>` : "") +
      `<div class="formular"><h4>${esc(teil.kopf || "Formular")}</h4>${teil.felder.map((f, i) => `<label class="f-zeile"><span>${esc(f.label)}</span>${f.wahl
        ? `<select data-f="${i}"><option value="">bitte wählen</option>${f.wahl.map(w => `<option>${esc(w)}</option>`).join("")}</select>`
        : `<input type="text" data-f="${i}" autocomplete="off" placeholder="${esc(f.platz || "")}">`}</label>`).join("")}</div>
      <div class="row-btns"><button class="btn small check" type="button">${N ? "Prüfen" : "Formular prüfen"}</button></div><div class="fb"></div>`;
    const fb = $(".fb", box);
    $(".check", box).addEventListener("click", () => {
      let gut = 0, leer = 0;
      teil.felder.forEach((f, i) => {
        const el = $(`[data-f="${i}"]`, box), v = el.value.trim(), zeile = el.closest(".f-zeile");
        const ok = f.loesung.some(l => glatt(l) === glatt(v));
        zeile.classList.toggle("right", ok); zeile.classList.toggle("wrong", !ok && v !== "");
        if (ok) gut++; else if (!v) leer++;
      });
      const alle = gut === teil.felder.length;
      fb.className = "fb show " + (alle ? "ok" : "bad");
      fb.textContent = N
        ? (alle ? "✅ Alles richtig." : `${gut} von ${teil.felder.length} Feldern stimmen.${leer ? " " + leer + " Feld" + (leer > 1 ? "er sind" : " ist") + " noch leer." : " Schau bei den roten Feldern noch einmal genau hin."}`)
        : alle ? "✅ Das Formular ist vollständig und richtig ausgefüllt." : `${gut} von ${teil.felder.length} Feldern stimmen.${leer ? " " + leer + " Feld" + (leer > 1 ? "er sind" : " ist") + " noch leer – in einem Formular bleibt nichts offen." : " Vergleiche die roten Felder genau mit den Angaben (Schreibweise, Reihenfolge, Punkte im Datum)."}`;
      if (alle) M.solve(teil.id);
    });
  };
  bauer.mc = (box, t) => M.makeMC(box, t.fragen, t.id);
  bauer.tf = (box, t) => M.makeTF(box, t.aussagen, t.id);
  bauer.luecke = (box, t) => M.makeGap(box, t.absaetze, t.id, t.extra);
  bauer.sort = (box, t) => M.makeSort(box, { buckets: t.buckets, items: t.items, cols: t.cols, done: t.fertig }, t.id);
  bauer.ordnen = (box, t) => M.makeOrder(box, t.schritte, t.id);
  bauer.paare = (box, t) => M.makePaare(box, t.paare, t.id);
  bauer.offen = (box, t) => M.makeOpen(box, t.fragen, t.id, t.tipp);

  /* ---------- Hilfen in Stufen: R7 sofort, M7 erst nach kurzem Nachdenken ---------- */
  function hilfen(card, liste, loesung) {
    const box = document.createElement("div"); box.className = "hilfen";
    const namen = liste.map((_, i) => "Hilfe " + (i + 1)).concat(loesung ? ["Lösung"] : []), texte = liste.concat(loesung ? [loesung] : []);
    box.innerHTML = `<div class="hilfen-knoepfe">${namen.map((n, i) => `<button class="btn small ghost" type="button" data-h="${i}" ${i ? "disabled" : ""}>💡 ${n}</button>`).join("")}</div><div class="hilfen-texte"></div>`;
    card.appendChild(box);
    const knoepfe = $$("button", box), aus = $(".hilfen-texte", box);
    if (!istR()) {            // M7: erst selbst versuchen
      let rest = 20; const b = knoepfe[0], text = b.textContent;
      b.disabled = true;
      const takt = setInterval(() => { rest--; if (rest <= 0) { clearInterval(takt); b.disabled = false; b.textContent = text; } else b.textContent = text + " (in " + rest + " s)"; }, 1000);
    }
    knoepfe.forEach((b, i) => b.addEventListener("click", () => {
      if (!aus.querySelector(`[data-h="${i}"]`)) aus.insertAdjacentHTML("beforeend", `<div class="hilfe-text" data-h="${i}"><b>${esc(namen[i])}</b>${texte[i]}</div>`);
      if (knoepfe[i + 1]) knoepfe[i + 1].disabled = false;
    }));
  }

  /* ---------- Textstelle finden: Zeilen im Text antippen ---------- */
  // teil: { id, lesetext: "id" | { R, M }, fragen: [{ q, zeilen: [von, bis], e: Erklärung, tipp, nur }] }
  bauer.beleg = (box, teil) => {
    const t = textFuer(teil.lesetext), id = teil.id, fragen = teil.fragen.filter(f => !f.nur || f.nur === ZUG);
    box.innerHTML = window.D7Lesetext.html(t) + '<div class="beleg-leiste"></div>';
    const lt = $(".lt", box), leiste = $(".beleg-leiste", box);
    fragen.forEach((f, k) => M.register(id + "-" + k, box, "Textstelle finden: " + f.q));
    const naechste = () => fragen.findIndex((_, k) => !M.isSolved(id + "-" + k));
    let i = naechste(), fehl = 0;
    const zeilen = () => $$(".lz[data-n]", lt);
    const wahl = () => zeilen().filter(z => z.classList.contains("gewaehlt")).map(z => +z.dataset.n);
    const spanne = (von, bis) => "Z. " + von + (bis > von ? "–" + bis : "");
    const leeren = () => zeilen().forEach(z => z.classList.remove("gewaehlt", "richtig", "falsch", "zeig", "an"));
    function zeichne() {
      leeren(); fehl = 0;
      if (i < 0) {
        lt.classList.remove("waehlbar"); leiste.className = "beleg-fertig";
        leiste.textContent = "✅ Alle Textstellen gefunden. So gibst du eine Stelle an: in Klammern hinter deinem Satz, zum Beispiel (Z. 12–14).";
        return;
      }
      lt.classList.add("waehlbar");
      leiste.innerHTML = `<div class="nr">Textstelle finden · Frage ${i + 1} von ${fragen.length}</div><p>${esc(fragen[i].q)}</p>
        <div class="beleg-wahl"><span>Tippe im Text die Zeilen an. Deine Auswahl:</span><b class="wahl">noch keine</b>
        <button class="btn small check" type="button">Prüfen</button><button class="btn small ghost leer" type="button">Auswahl löschen</button></div><div class="fb"></div>`;
    }
    lt.addEventListener("click", e => {
      const z = e.target.closest(".lz[data-n]"); if (!z || i < 0 || M.isSolved(id + "-" + i)) return;
      z.classList.remove("richtig", "falsch", "zeig"); z.classList.toggle("gewaehlt");
      const s = wahl(); $(".wahl", leiste).textContent = s.length ? spanne(s[0], s[s.length - 1]) : "noch keine"; $(".fb", leiste).className = "fb";
    });
    leiste.addEventListener("click", e => {
      if (i < 0) return;
      const f = fragen[i], fb = $(".fb", leiste), [von, bis] = f.zeilen;
      if (e.target.closest(".leer")) { leeren(); $(".wahl", leiste).textContent = "noch keine"; fb.className = "fb"; }
      if (e.target.closest(".zeigs")) { leeren(); window.D7Lesetext.zeige(box, t.id, von, bis); $(".wahl", leiste).textContent = "noch keine"; fb.className = "fb show mid"; fb.textContent = "Die Stelle ist grün markiert. Lies sie und tippe ihre Zeilen jetzt selbst an."; }
      if (e.target.closest(".weiter")) { i = naechste(); zeichne(); if (i >= 0) lt.scrollIntoView({ behavior: M.reduced ? "auto" : "smooth", block: "start" }); }
      if (e.target.closest(".check")) {
        const s = wahl();
        if (!s.length) { fb.className = "fb show mid"; fb.textContent = "Tippe zuerst mindestens eine Zeile im Text an."; return; }
        // richtig: mindestens eine Zeile der Stelle getroffen, höchstens eine Zeile daneben
        const ok = s.some(n => n >= von && n <= bis) && s.every(n => n >= von - 1 && n <= bis + 1);
        zeilen().forEach(z => { if (z.classList.contains("gewaehlt")) { z.classList.remove("gewaehlt"); z.classList.add(ok ? "richtig" : "falsch"); } });
        if (ok) {
          M.solve(id + "-" + i);
          const rest = fragen.some((_, k) => !M.isSolved(id + "-" + k));
          fb.className = "fb show ok";
          fb.innerHTML = `✅ Richtig – die Antwort steht in <b>${spanne(von, bis)}</b>. ${esc(f.e || "")} <button class="btn small weiter" type="button">${rest ? "Nächste Frage →" : "Fertig"}</button>`;
        } else {
          fehl++;
          fb.className = "fb show bad";
          fb.innerHTML = "❌ Das passt noch nicht – falsche Stelle oder zu viele Zeilen. " + esc(f.tipp || "Suche im Text nach einem Schlüsselwort aus der Frage.") + (fehl >= 2 ? ' <button class="btn small ghost zeigs" type="button">Stelle zeigen</button>' : "");
        }
      }
    });
    zeichne();
  };

  /* ---------- Schlüsselwörter markieren ---------- */
  // teil: { id, satz: "Der [[Igel]] hält im Winter [[Winterschlaf]].", finde: "die zwei Schlüsselwörter", toleranz: 1, e }
  bauer.markieren = (box, teil) => {
    M.register(teil.id, box, "Markieren: " + (teil.finde || "Schlüsselwörter"));
    let html = "";
    teil.satz.split(/(\[\[[^\]]+\]\])/).forEach(stueck => {
      if (/^\[\[/.test(stueck)) { html += `<button type="button" data-w="1">${esc(stueck.slice(2, -2))}</button>`; return; }
      stueck.split(/(\s+)/).forEach(w => {
        const m = /^([„“"‚‘(]*)([^\s.,;:!?“”"‘)]+)([.,;:!?“”"‘)]*)$/.exec(w);
        html += m ? esc(m[1]) + `<button type="button">${esc(m[2])}</button>` + esc(m[3]) : esc(w);
      });
    });
    const ziel = (teil.satz.match(/\[\[/g) || []).length;
    box.innerHTML = `<p class="hint">Tippe ${esc(teil.finde || "die Schlüsselwörter")} an (${ziel}). Noch einmal tippen nimmt die Markierung weg.</p><div class="mark-text">${html}</div>
      <div class="row-btns"><button class="btn small check" type="button">Prüfen</button></div><div class="fb"></div>`;
    const fb = $(".fb", box), knoepfe = $$(".mark-text button", box); let versuche = 0;
    knoepfe.forEach(b => b.addEventListener("click", () => { b.classList.toggle("sel"); knoepfe.forEach(x => x.classList.remove("right", "wrong", "fehlt")); fb.className = "fb"; }));
    $(".check", box).addEventListener("click", () => {
      let treffer = 0, zuviel = 0; versuche++;
      knoepfe.forEach(b => { const soll = b.dataset.w === "1", ist = b.classList.contains("sel"); if (soll && ist) { treffer++; b.classList.add("right"); } else if (!soll && ist) { zuviel++; b.classList.add("wrong"); } else if (soll && versuche >= 3) b.classList.add("fehlt"); });
      const ok = treffer === ziel && zuviel <= (teil.toleranz === undefined ? 1 : teil.toleranz);
      fb.className = "fb show " + (ok ? "ok" : "bad");
      fb.textContent = ok ? "✅ Genau – das sind die wichtigen Wörter. " + (teil.e || "") : `${treffer} von ${ziel} gefunden${zuviel ? ", " + zuviel + " Wort" + (zuviel > 1 ? "e" : "") + " zu viel" : ""}. Frage dich: Ohne welche Wörter würde man den Satz nicht mehr verstehen?`;
      if (ok) M.solve(teil.id);
    });
  };

  /* ---------- Schreibtrainer ---------- */
  // teil: { id, titel, auftrag: "HTML", kriterien: ["…"], min: 60, starter: ["Zuerst …", "Plötzlich …"] }
  bauer.schreiben = (box, teil) => {
    const id = teil.id, min = teil.min || 40, kriterien = teil.kriterien || [], starter = teil.starter || [];
    M.register(id, box, "Schreibauftrag: " + (teil.titel || klartext(teil.auftrag).slice(0, 80)));
    box.innerHTML = `<div class="schreib"><div class="schreib-auftrag">${teil.auftrag}</div>
      ${starter.length ? `<div class="schreib-starter" ${istR() ? "" : "hidden"} aria-label="Satzanfänge">${starter.map(s => `<button type="button">${esc(s)}</button>`).join("")}</div>${istR() ? "" : '<p style="margin:0 0 8px"><button class="btn small ghost starter-auf" type="button">💡 Satzanfänge anzeigen</button></p>'}` : ""}
      <div class="lehrer-kommentar" hidden></div>
      <textarea aria-label="Dein Text" placeholder="Schreibe hier deinen Text."></textarea>
      <div class="schreib-fuss"><span class="schreib-zahl"></span><button class="btn teal go" type="button">✨ Rückmeldung holen</button><span class="schreib-status" role="status"></span></div>
      ${kriterien.length ? `<ul class="schreib-check" aria-label="Checkliste">${kriterien.map(k => `<li><span class="z">·</span><span>${esc(k)}</span></li>`).join("")}</ul>` : ""}
      <div class="rueck" hidden aria-live="polite"></div></div>`;
    const ta = $("textarea", box), zahl = $(".schreib-zahl", box), status = $(".schreib-status", box), rueck = $(".rueck", box), go = $(".go", box);
    const zaehle = () => { const n = woerter(ta.value); zahl.textContent = n + (n === 1 ? " Wort" : " Wörter") + " · mindestens " + min; zahl.classList.toggle("gut", n >= min); return n; };
    ta.value = M.load("-" + id, ""); zaehle();
    ta.addEventListener("input", () => { M.save("-" + id, ta.value); zaehle(); });
    box.addEventListener("click", e => {
      const auf = e.target.closest(".starter-auf"); if (auf) { $(".schreib-starter", box).hidden = false; auf.parentNode.remove(); return; }
      const s = e.target.closest(".schreib-starter button");
      if (s) { ta.value += (ta.value && !/\s$/.test(ta.value) ? " " : "") + s.textContent + " "; ta.focus(); M.save("-" + id, ta.value); zaehle(); }
    });
    function zeige(fb) {
      const liste = $$(".schreib-check li", box), selbst = fb.quelle !== "ki";
      (fb.checkliste || []).forEach((c, k) => {
        const li = liste[k]; if (!li) return;
        if (selbst) li.innerHTML = `<label><input type="checkbox"> <span>${esc(c.text)}</span></label>`;
        else { li.className = c.ok ? "ok" : "no"; li.innerHTML = `<span class="z">${c.ok ? "✓" : "○"}</span><span>${esc(c.text)}</span>`; }
      });
      rueck.hidden = false;
      rueck.innerHTML = `<h4>${selbst ? "Prüfe deinen Text selbst" : "✨ Rückmeldung zu deinem Text"}</h4><dl>
        ${fb.gelungen ? `<dt>✅ Gelungen</dt><dd>${esc(fb.gelungen)}</dd>` : ""}
        ${fb.naechstes ? `<dt>🎯 Als Nächstes</dt><dd>${esc(fb.naechstes)}</dd>` : ""}
        ${fb.stelle ? `<dt>📍 Die Stelle</dt><dd><span class="stelle">${esc(fb.stelle)}</span></dd>` : ""}
        ${fb.tipp ? `<dt>💡 Tipp</dt><dd>${esc(fb.tipp)}</dd>` : ""}</dl>
        <p class="selbst">✍️ Jetzt bist du dran: ${selbst ? "Hake die Checkliste ab und verbessere, was noch fehlt." : "Verbessere die Stelle selbst. Danach kannst du noch einmal eine Rückmeldung holen."}</p>`;
    }
    go.addEventListener("click", async () => {
      if (zaehle() < min) { status.textContent = "Schreibe erst mindestens " + min + " Wörter – dann lohnt sich die Rückmeldung."; return; }
      const a = M.anmeldung();
      go.disabled = true; status.innerHTML = '<span class="dots">Die KI liest deinen Text</span>';
      const langsam = setTimeout(() => { status.innerHTML = '<span class="dots">Der KI-Server wacht gerade auf – das kann bis zu einer Minute dauern</span>'; }, 7000);
      let fb = null;
      try {
        const ctl = new AbortController(), frist = setTimeout(() => ctl.abort(), 75000);
        const r = await fetch(SERVER + DAPI + "/schreiben/feedback", { method: "POST", headers: { "Content-Type": "application/json" }, signal: ctl.signal,
          body: JSON.stringify({ code: a ? a.code : "", modul: MODUL_ID, aufgabe: id, titel: teil.titel || "", auftrag: klartext(teil.auftrag), kriterien, text: ta.value.trim(), zug: ZUG }) });
        clearTimeout(frist);
        const d = await r.json().catch(() => null);
        if (r.status === 429 && d) { status.textContent = d.error; return; }
        if (r.ok && d && d.ok) fb = d;
      } catch (_e) { fb = null; } finally { clearTimeout(langsam); go.disabled = false; }
      if (!fb) fb = { quelle: "lokal", gelungen: "", naechstes: "Die KI ist gerade nicht erreichbar.", stelle: "", tipp: "Lies deinen Text halblaut. Wo du stockst, lohnt sich eine Änderung.", checkliste: kriterien.map(k => ({ text: k, ok: null })), gespeichert: false };
      zeige(fb);
      status.textContent = fb.gespeichert ? "Fassung " + fb.fassung + " ist für deine Lehrkraft gespeichert." : a ? "" : "Nicht gespeichert: Mit deinem Code angemeldet sieht auch deine Lehrkraft deinen Text.";
      M.solve(id);                       // eine echte Antwort ist abgegeben
    });
    vomServer(box, id, ta, zaehle);
  };
  // Mit Code: letzte Fassung von einem anderen Gerät holen und den Kommentar der Lehrkraft zeigen
  function vomServer(box, id, ta, zaehle) {
    const a = M.anmeldung();
    if (!a || !a.code) return;
    fetch(SERVER + DAPI + "/texte/meine", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: a.code, modul: MODUL_ID, aufgabe: id }) })
      .then(r => r.json()).then(d => {
        if (!d || !d.ok) return;
        // Modul neu begonnen (d.neuSeit): Fassungen von davor kommen nicht zurück ins Schreibfeld – das Kind fängt
        // wirklich neu an. Die Lehrkraft sieht sie weiterhin.
        const seit = d.neuSeit || 0, neuere = d.fassungen.filter(f => !seit || Date.parse(f.zeit) > seit);
        const letzte = neuere[neuere.length - 1];
        if (letzte && !ta.value.trim()) { ta.value = letzte.text; M.save("-" + id, ta.value); zaehle(); }
        if (d.lehrerKommentar) { const k = $(".lehrer-kommentar", box); k.hidden = false; k.innerHTML = "<b>Kommentar deiner Lehrkraft</b>" + esc(d.lehrerKommentar); }
      }).catch(() => {});
  }

  /* ---------- Regelheft-Eintrag zum Abschreiben ---------- */
  // teil: { id, kopf: "Der Leserbrief", html: "Zeilen des Eintrags" } – das Kind schreibt den Eintrag in sein Regelheft
  // und hakt ihn ab (zählt als Aufgabe, damit die Lehrkraft im Lernstand sieht, wer so weit ist)
  bauer.regelheft = (box, teil) => {
    M.register(teil.id, box, "Regelheft-Eintrag abschreiben: " + (teil.kopf || ""));
    box.innerHTML = `<div class="regelheft"><div class="rh-kopf">📓 Regelheft · schreibe ab</div><div class="rh-blatt"><h4>${esc(teil.kopf || "")}</h4>${teil.html}</div></div>
      <div class="row-btns"><button class="btn small check" type="button">✅ Ich habe den Eintrag in mein Regelheft geschrieben</button></div><div class="fb"></div>`;
    const fb = $(".fb", box), knopf = $(".check", box);
    const fertig = () => { knopf.disabled = true; fb.className = "fb show ok"; fb.textContent = "✅ Abgehakt – der Eintrag steht in deinem Regelheft."; };
    if (M.isSolved(teil.id)) fertig();
    knopf.addEventListener("click", () => { M.solve(teil.id); fertig(); });
  };

  /* ---------- KI korrigiert einen kurzen Text ---------- */
  // teil: { id, titel, auftrag: "HTML", min: 12, zeilen: 4, starter: ["Ich finde, dass …"], muster: "Beispiel-Lösung",
  //         bausteine: [{ name: "Behauptung", was: "Was meinst du?", ki: "genauer Maßstab nur für die KI" }] }
  // Die KI gibt den Text korrigiert zurück (Server /api/d7/schreiben/korrektur): Rechtschreibfehler sind ausgebessert
  // (grün, stehen gleich so im Schreibfeld), Falsches ist durchgestrichen, daneben steht die Überarbeitung. Dazu hakt
  // sie die Bausteine ab – großzügig. Gelöst ist die Aufgabe, wenn alle Bausteine da sind. Fehlendes schreibt die KI
  // nicht dazu. Ohne KI hakt das Kind die Bausteine selbst ab. Mit Code sieht die Lehrkraft jede Fassung.
  bauer.korrigieren = (box, teil) => {
    const id = teil.id, min = teil.min || 8, bau = teil.bausteine || [], starter = teil.starter || [];
    M.register(id, box, "Schreiben mit KI-Korrektur: " + (teil.titel || klartext(teil.auftrag).slice(0, 80)));
    box.innerHTML = `<div class="schreib kor"><div class="schreib-auftrag">${teil.auftrag}</div>
      ${bau.length ? `<ul class="kor-bau" aria-label="Das gehört in deinen Text">${bau.map(b => `<li><span class="z">·</span><span><b>${esc(b.name)}</b>${b.was ? " – " + esc(b.was) : ""}</span></li>`).join("")}</ul>` : ""}
      ${starter.length ? `<div class="schreib-starter" ${istR() ? "" : "hidden"} aria-label="Satzanfänge">${starter.map(s => `<button type="button">${esc(s)}</button>`).join("")}</div>${istR() ? "" : '<p style="margin:0 0 8px"><button class="btn small ghost starter-auf" type="button">💡 Satzanfänge anzeigen</button></p>'}` : ""}
      <div class="lehrer-kommentar" hidden></div>
      <textarea aria-label="Dein Text" placeholder="Schreibe hier." style="min-height:${((teil.zeilen || 4) * 1.65 + 1.6).toFixed(1)}em"></textarea>
      <div class="schreib-fuss"><span class="schreib-zahl"></span><button class="btn teal go" type="button">✨ KI korrigiert meinen Text</button><span class="schreib-status" role="status"></span></div>
      <div class="kor-aus" hidden aria-live="polite"></div>
      ${teil.muster ? `<p class="kor-muster-knopf" hidden><button class="btn small ghost" type="button">💡 So könnte es aussehen</button></p><div class="beispiel kor-muster" hidden><b class="kopf">Beispiel – dein Text darf anders sein</b>${esc(teil.muster)}</div>` : ""}</div>`;
    const ta = $("textarea", box), zahl = $(".schreib-zahl", box), status = $(".schreib-status", box), aus = $(".kor-aus", box), go = $(".go", box), liste = $$(".kor-bau li", box);
    const zaehle = () => { const n = woerter(ta.value); zahl.textContent = n + (n === 1 ? " Wort" : " Wörter") + " · mindestens " + min; zahl.classList.toggle("gut", n >= min); return n; };
    const setze = text => { ta.value = text; M.save("-" + id, text); zaehle(); document.dispatchEvent(new CustomEvent("d7-text")); };
    const geloest = () => { M.solve(id); const k = $(".kor-muster-knopf", box); if (k) k.hidden = false; };
    ta.value = M.load("-" + id, ""); zaehle();
    ta.addEventListener("input", () => { M.save("-" + id, ta.value); zaehle(); });
    box.addEventListener("click", e => {
      const auf = e.target.closest(".starter-auf"); if (auf) { $(".schreib-starter", box).hidden = false; auf.parentNode.remove(); return; }
      const s = e.target.closest(".schreib-starter button");
      if (s) { setze(ta.value + (ta.value && !/\s$/.test(ta.value) ? " " : "") + s.textContent + " "); ta.focus(); return; }
      if (e.target.closest(".kor-muster-knopf")) { const m = $(".kor-muster", box); m.hidden = !m.hidden; return; }
      const nimm = e.target.closest(".uebernehmen");
      if (nimm) { setze(nimm.dataset.text); nimm.disabled = true; status.textContent = "Die Überarbeitung steht jetzt in deinem Schreibfeld."; }
    });
    // Falsches: durchgestrichen, daneben die Überarbeitung – streicht die KI etwas ersatzlos, steht daneben „weglassen“
    const marke = x => x.t !== undefined ? esc(x.t) : x.art === "rs" ? `<span class="kor-rs">${esc(x.neu)}</span>`
      : (x.alt ? `<del>${esc(x.alt)}</del> ` : "") + (x.neu ? `<ins>${esc(x.neu)}</ins>` : '<span class="kor-weg">weglassen</span>');
    function zeige(r) {
      const ki = r.quelle === "ki", rs = r.teile.filter(x => x.art === "rs"), falsch = r.teile.filter(x => x.art === "falsch");
      bau.forEach((b, k) => {
        const li = liste[k], ok = r.bausteine[k], name = `<b>${esc(b.name)}</b>${b.was ? " – " + esc(b.was) : ""}`;
        if (!ki) { li.className = ""; li.innerHTML = `<label><input type="checkbox"> <span>${name}</span></label>`; }
        else { li.className = ok ? "ok" : "no"; li.innerHTML = `<span class="z">${ok ? "✓" : "○"}</span><span>${name}${ok ? "" : " <em>– fehlt noch</em>"}</span>`; }
      });
      const fertig = ki ? r.vollstaendig : !bau.length;
      aus.hidden = false;
      aus.innerHTML = ki ? `<h4>✨ So hat die KI deinen Text korrigiert</h4>
        <div class="kor-text">${r.teile.map(x => marke(x) + esc(x.ws || "")).join("")}</div>
        ${rs.length || falsch.length ? `<p class="kor-legende">${rs.length ? '<span class="kor-rs">grün</span> = Rechtschreibung, schon ausgebessert' : ""}${rs.length && falsch.length ? " · " : ""}${falsch.length ? "<del>durchgestrichen</del> = so passt es nicht, <ins>daneben</ins> steht die Überarbeitung" : ""}</p>` : '<p class="kor-legende">✅ Die KI hat nichts gefunden, was falsch geschrieben oder unpassend ist.</p>'}
        ${rs.length ? `<details class="kor-liste"><summary>✏️ ${rs.length === 1 ? "1 Stelle" : rs.length + " Stellen"} ausgebessert – was war falsch?</summary><ul>${rs.map(x => `<li><del>${esc(x.alt)}</del> → <b>${esc(x.neu)}</b></li>`).join("")}</ul></details>` : ""}
        ${r.lob ? `<p class="kor-lob">👍 ${esc(r.lob)}</p>` : ""}${r.hinweis ? `<p class="kor-hin">🎯 ${esc(r.hinweis)}</p>` : ""}
        ${falsch.length ? `<div class="row-btns"><button class="btn small uebernehmen" type="button" data-text="${esc(r.korrigiert)}">✏️ Überarbeitung übernehmen</button></div>` : ""}
        <p class="kor-ziel ${fertig ? "ok" : ""}">${fertig ? "✅ Geschafft – in deinem Text ist alles da, was hineingehört." : "✍️ Ergänze im Schreibfeld, was noch fehlt (○), und lass dann noch einmal korrigieren."}</p>`
        : `<h4>Prüfe deinen Text selbst</h4><p>${esc(r.hinweis || "Die KI ist gerade nicht erreichbar.")}${bau.length ? " Hake oben ab, was in deinem Text vorkommt." : ""}</p>`;
      if (fertig) geloest();
    }
    // ohne KI: Sind alle Bausteine abgehakt, gilt die Aufgabe als gelöst
    $(".schreib", box).addEventListener("change", e => {
      if (!e.target.closest(".kor-bau")) return;
      if ($$(".kor-bau input", box).length && $$(".kor-bau input", box).every(c => c.checked)) geloest();
    });
    go.addEventListener("click", async () => {
      if (zaehle() < min) { status.textContent = "Schreibe erst mindestens " + min + " Wörter – dann lohnt sich die Korrektur."; return; }
      const a = M.anmeldung(), text = ta.value.trim();
      go.disabled = true; ta.readOnly = true; status.innerHTML = '<span class="dots">Die KI liest deinen Text</span>';
      const langsam = setTimeout(() => { status.innerHTML = '<span class="dots">Der KI-Server wacht gerade auf – das kann bis zu einer Minute dauern</span>'; }, 7000);
      let r = null;
      try {
        const ctl = new AbortController(), frist = setTimeout(() => ctl.abort(), 75000);
        const antwort = await fetch(SERVER + DAPI + "/schreiben/korrektur", { method: "POST", headers: { "Content-Type": "application/json" }, signal: ctl.signal,
          body: JSON.stringify({ code: a ? a.code : "", modul: MODUL_ID, aufgabe: id, titel: teil.titel || "", auftrag: klartext(teil.auftrag), bausteine: bau.map(b => b.name + (b.ki || b.was ? ": " + (b.ki || b.was) : "")), text, zug: ZUG }) });
        clearTimeout(frist);
        const d = await antwort.json().catch(() => null);
        if (antwort.status === 429 && d) { status.textContent = d.error; return; }
        if (antwort.ok && d && d.ok && Array.isArray(d.teile)) r = d;
      } catch (_e) { r = null; } finally { clearTimeout(langsam); go.disabled = false; ta.readOnly = false; }
      if (!r) r = { quelle: "lokal", teile: [{ t: text, ws: "" }], korrigiert: text, bereinigt: text, bausteine: bau.map(() => null), vollstaendig: false, lob: "", hinweis: "Die KI ist gerade nicht erreichbar.", gespeichert: false };
      // Rechtschreibung ist gleich ausgebessert: Die bereinigte Fassung steht im Schreibfeld
      const rs = r.quelle === "ki" ? r.teile.filter(x => x.art === "rs").length : 0;
      if (rs && r.bereinigt) setze(r.bereinigt);
      zeige(r);
      M.save("-" + id + "-kor", JSON.stringify({ text: ta.value, r }));
      status.textContent = (rs ? "✏️ " + (rs === 1 ? "1 Rechtschreibfehler ist" : rs + " Rechtschreibfehler sind") + " in deinem Text schon ausgebessert. " : "") +
        (r.gespeichert ? "Fassung " + r.fassung + " ist für deine Lehrkraft gespeichert." : a ? "" : "Nicht gespeichert: Mit deinem Code angemeldet sieht auch deine Lehrkraft deinen Text.");
    });
    // letzte Korrektur wieder zeigen (nach dem Neuladen), solange der Text im Schreibfeld noch derselbe ist
    try { const alt = JSON.parse(M.load("-" + id + "-kor", "null")); if (alt && alt.r && alt.text === ta.value && ta.value) zeige(alt.r); } catch (_e) {}
    if (M.isSolved(id)) geloest();
    vomServer(box, id, ta, zaehle);
  };

  /* ---------- Texte mehrerer Schreibaufgaben am Stück zeigen ---------- */
  // teil: { aus: ["anrede", "arg1", "schluss"], leer: "Hinweis, solange noch nichts geschrieben ist" }
  // z. B. der ganze Leserbrief aus Anrede, Argumenten und Schluss. Keine Aufgabe – nur zum Ansehen und Vorlesen.
  // zaehlen (seit 17.12.2026): { aus: ["einleitung", …], von: 150, bis: 200, was: "Einleitung, Hauptteil und Schluss" } –
  // Wörter dieser Teile zusammen, grün ab „von“ (z. B. ¾ Seite von Hand wie in Probe 10)
  bauer.zusammen = (box, teil) => {
    const z = teil.zaehlen;
    box.innerHTML = '<div class="kor-blatt" aria-live="polite"></div>' + (z ? '<p class="schreib-zahl zusammen-zahl" style="margin-top:8px"></p>' : "");
    const blatt = $(".kor-blatt", box), zahl = $(".zusammen-zahl", box);
    const zeichne = () => {
      const texte = teil.aus.map(i => String(M.load("-" + i, "")).trim()).filter(Boolean);
      blatt.textContent = texte.join("\n\n") || teil.leer || "Hier erscheint dein Text, sobald du oben geschrieben hast.";
      blatt.classList.toggle("leer", !texte.length);
      if (zahl) {
        const n = z.aus.reduce((s, i) => s + woerter(M.load("-" + i, "")), 0);
        zahl.textContent = (z.was || "Dein Text") + ": " + n + (n === 1 ? " Wort" : " Wörter") + " · Ziel: " + z.von + " bis " + z.bis + " Wörter";
        zahl.classList.toggle("gut", n >= z.von);
      }
    };
    zeichne();
    document.addEventListener("input", zeichne); document.addEventListener("d7-text", zeichne);
  };

  /* ---------- Musterlösungen, die die Lehrkraft freischaltet ---------- */
  // teil: { id, freigabe: "arg-08-loesung", loesungen: [{ knopf: "👍 Dafür", kopf: "Musterlösung · Dafür", html: "<p>…</p>" }] }
  // freigabe = Kennung eines Zusatzes in themen.js (extra + teil, ohne eigene Seite): Offen ist der Kasten erst, wenn die
  // Lehrkraft ihn für die Klasse einzeln freischaltet (Verwaltung → Deutsch); in der Vorschau und mit dem Lehrercode
  // immer. Jeder Knopf klappt eine Lösung auf. Lernsteuerung, kein Geheimnisschutz – die Texte stehen in der Seite.
  bauer.loesungen = (box, teil, card) => {
    if (teil.id) card.id = teil.id;
    const D7 = KF ? window.GRUMI_KURS : window["D" + DNR], reg = D7.modulVon(teil.freigabe), liste = teil.loesungen || [];
    const a = M.anmeldung();
    let stand = "";
    const zeige = offen => {
      if (stand === (offen ? "auf" : "zu")) return;
      stand = offen ? "auf" : "zu";
      box.innerHTML = offen
        ? `<div class="ml-knoepfe">${liste.map((l, i) => `<button class="btn small ghost" type="button" data-ml="${i}" aria-expanded="false">${esc(l.knopf)}</button>`).join("")}</div>` +
          liste.map((l, i) => `<div class="beispiel ml-brief" data-brief="${i}" hidden><b class="kopf">${esc(l.kopf || "Musterlösung")}</b>${l.html}</div>`).join("")
        : `<p class="ml-zu">🔒 ${a && a.code ? "Die Musterlösungen schaltet deine Lehrkraft frei – meist, wenn alle ihren Brief fertig haben." : "Die Musterlösungen schaltet deine Lehrkraft frei. Melde dich mit deinem Code an, dann siehst du sie, sobald sie offen sind."}</p>`;
    };
    box.addEventListener("click", e => {
      const b = e.target.closest("[data-ml]"); if (!b) return;
      const war = b.getAttribute("aria-expanded") === "true";
      $$("[data-ml]", box).forEach(x => { x.setAttribute("aria-expanded", "false"); x.classList.remove("an"); });
      $$("[data-brief]", box).forEach(x => { x.hidden = true; });
      if (!war) { b.setAttribute("aria-expanded", "true"); b.classList.add("an"); $(`[data-brief="${b.dataset.ml}"]`, box).hidden = false; }
    });
    if (!reg) { zeige(true); return; }
    zeige(D7.offen(reg.modul, reg.thema, null));   // ohne Anmeldung: nur in der Vorschau offen
    if (a && a.code && D7.freigabe) D7.freigabe(a, s => zeige(D7.offen(reg.modul, reg.thema, s)), () => {});
  };

  window.D7Kit = { seite, bauer, teile, hilfen, textFuer, zug: () => ZUG, modul: () => MODUL_ID, server: SERVER, woerter, foerderMerken };
})();
