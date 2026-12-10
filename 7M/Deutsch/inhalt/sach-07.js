/* Deutsch 7 · Sachtexte und Informationen · Probentraining „Einen informierenden Text schreiben“, Teil 1: Mindmap
   Auftrag vom 10.12.2026 (Fotos der Buchseiten „Sich und andere informieren“ mit Bienen- und Wolf-Text): vier kleine
   Module zur Probenvorbereitung mit anderen informierenden Texten – Mindmap erstellen (mit Hilfen), Überschrift finden,
   Einleitung schreiben, für Kinder der 4. Klasse einfacher schreiben, eigene Meinung im Schluss. Ablauf wie im Buch
   (Sachtext und Grafik erschließen → Mindmap → informierender Text), aber eigener Text über den Igel und eine selbst
   gezeichnete Grafik „Das Igeljahr“ (keine Schulbuch-Kopien). Gleich offen für alle Klassen (offen: true in themen.js).
   LehrplanPLUS D7 2.1 (Informationen entnehmen), 2.3 (nichtlineare Texte), 3.1 (Schreibprozess planen). */
(function () {
  // Mindmap zum Igel (eigene Zeichnung). leer = Gerüst mit Fragezeichen und Pünktchen
  const AESTE = [
    { name: "Aussehen", x: 140, y: 50, f: "#24408e", st: ["bis zu 8 000 Stacheln", "rollt sich zur Kugel ein", "wiegt etwa 1 kg"] },
    { name: "Lebensweise", x: 660, y: 50, f: "#1d6b3a", st: ["nachtaktiv", "Winterschlaf Nov. bis März", "Junge meist Aug./Sept."] },
    { name: "Gefahren", x: 140, y: 270, f: "#a12a1e", st: ["Autos auf der Straße", "Mähroboter in der Nacht", "Gärten ohne Hecken und Laub"] },
    { name: "Nahrung", x: 660, y: 270, f: "#8a5a00", st: ["Käfer und Raupen", "Regenwürmer", "Schnecken"] },
    { name: "So kann man helfen", x: 400, y: 320, f: "#5b2b99", st: ["wilde Ecke mit Laub und Ästen", "handgroße Lücke im Zaun", "flache Schale mit Wasser"] }];
  const mindmap = (leer) => {
    const C = { x: 400, y: 180 };
    let s = `<svg class="sp-mindmap" viewBox="0 0 800 410" role="img" aria-label="${leer
      ? "Gerüst einer Mindmap: In der Mitte steht „Der Igel“. Fünf Äste ohne Namen, an jedem Ast Platz für drei Stichworte."
      : "Mindmap: In der Mitte steht „Der Igel“. Äste: " + AESTE.map(a => a.name + " (" + a.st.join(", ") + ")").join("; ") + "."}">`;
    AESTE.forEach(a => { s += `<path d="M${C.x} ${C.y} C ${C.x + (a.x - C.x) * 0.45} ${C.y}, ${a.x - (a.x - C.x) * 0.25} ${a.y}, ${a.x} ${a.y}" stroke="${a.f}" stroke-width="4" fill="none" opacity=".5"/>`; });
    s += `<rect x="315" y="154" width="170" height="52" rx="26" fill="#fff7ec" stroke="#c98a3a" stroke-width="3"/><text x="400" y="187" text-anchor="middle" font-size="20" font-weight="700" fill="#5a3a12">Der Igel</text>`;
    AESTE.forEach(a => {
      s += `<rect x="${a.x - 95}" y="${a.y - 17}" width="190" height="34" rx="17" fill="#fff" stroke="${a.f}" stroke-width="2.5"/>` +
        `<text x="${a.x}" y="${a.y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="${a.f}">${leer ? "?" : a.name}</text>`;
      a.st.forEach((t, i) => { s += `<text x="${a.x}" y="${a.y + 40 + i * 21}" text-anchor="middle" font-size="14" fill="${leer ? "#9a8f86" : "#2b2b2b"}">${leer ? "…" : "• " + t}</text>`; });
    });
    return s + "</svg>";
  };

  // Grafik „Das Igeljahr“ (eigene Zeichnung, ungefähre Zeiten)
  const MON = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
  const mx = m => 190 + (m - 1) * 46.5;
  const ZEILEN = [
    { t: "Winterschlaf", f: "#5b7db1", bis: [[1, 3], [11, 12]] },
    { t: "Paarungszeit", f: "#c0607a", bis: [[5, 8]] },
    { t: "Igelkinder kommen zur Welt", f: "#e0a33a", bis: [[8, 9]] },
    { t: "Fettpolster anfressen", f: "#7a9a3a", bis: [[9, 10]] }];
  const IGELJAHR = '<div class="sp-grafik"><h4>Das Igeljahr</h4><svg viewBox="0 0 760 196" role="img" aria-label="Grafik Das Igeljahr: Winterschlaf von Januar bis März und im November und Dezember. Paarungszeit von Mai bis August. Igelkinder kommen im August und September zur Welt. Fettpolster anfressen im September und Oktober.">' +
    MON.map((m, i) => `<text x="${mx(i + 1) + 23}" y="18" text-anchor="middle" font-size="13" fill="#4a5560">${m}</text><line x1="${mx(i + 1)}" y1="26" x2="${mx(i + 1)}" y2="190" stroke="#e3e8ee"/>`).join("") +
    `<line x1="${mx(13)}" y1="26" x2="${mx(13)}" y2="190" stroke="#e3e8ee"/>` +
    ZEILEN.map((z, k) => { const y = 34 + k * 40;
      return `<text x="182" y="${y + 20}" text-anchor="end" font-size="13.5" font-weight="600" fill="#2b2b2b">${z.t}</text>` +
        z.bis.map(([a, b]) => `<rect x="${mx(a) + 2}" y="${y + 3}" width="${mx(b + 1) - mx(a) - 4}" height="24" rx="8" fill="${z.f}"/>`).join(""); }).join("") +
    '</svg><p class="quelle">Eigene Grafik für GRUMI. Die Zeiten sind ungefähr – je nach Wetter kann es früher oder später sein.</p></div>';

  D7Kit.seite({
    id: "sach-07",
    titel: "Probentraining: Eine Mindmap erstellen",
    einleitung: "In der Probe machst du aus einem Sachtext und einer Grafik einen eigenen informierenden Text. Der erste Schritt ist immer gleich: Du sammelst die Informationen in einer Mindmap. Heute übst du das mit einem Text über den Igel – mit Hilfen Schritt für Schritt.",
    zeit: "etwa 20 Minuten",
    ziele: ["📖 Ich lese einen Sachtext und eine Grafik genau.", "🧠 Ich finde Oberbegriffe für die Äste einer Mindmap.", "🗂️ Ich ordne Informationen als Stichworte in die Mindmap ein."],
    haupttext: "sach-igel",
    glossar: {
      mindmap: ["Mindmap", "Eine Gedankenlandkarte: In der Mitte steht das Thema, an den Ästen stehen Oberbegriffe, an den Zweigen Stichworte."],
      oberbegriff: ["Oberbegriff", "Ein Wort, das mehrere Dinge zusammenfasst: „Nahrung“ für Käfer, Raupen und Würmer."],
      stichwort: ["Stichwort", "Wenige Wörter, die das Wichtige festhalten – kein ganzer Satz."],
      informierend: ["informierender Text", "Ein Text, der sachlich über ein Thema berichtet. Er erklärt Tatsachen, damit die Leser etwas Neues erfahren."],
      grafik: ["Grafik", "Ein Bild mit Informationen, zum Beispiel eine Tabelle, ein Diagramm oder eine Karte."],
      nachtaktiv: ["nachtaktiv", "Ein Tier ist nachts wach und unterwegs und schläft am Tag."],
      winterschlaf: ["Winterschlaf", "Manche Tiere schlafen den ganzen Winter. Ihr Körper wird kalt, das Herz schlägt ganz langsam."],
      roteliste: ["Rote Liste", "Eine Liste der Tier- und Pflanzenarten, die selten sind oder aussterben könnten."],
      potenziell: ["potenziell gefährdet", "Noch nicht bedroht – aber wenn sich nichts ändert, könnte die Art bald bedroht sein."],
      pflanzenschutz: ["Pflanzenschutzmittel", "Gift, mit dem man Pflanzen vor Schädlingen schützt. Es tötet oft auch nützliche Insekten."],
      fettpolster: ["Fettpolster", "Eine Fettschicht unter der Haut. Davon lebt der Igel im Winterschlaf."]
    },
    stationen: [
      { kurz: "Lesen", ober: "Schritt 1: Aufgabe, Text und Grafik", titel: "Was sollst du tun?", teile: [
        { art: "text", html: "<p class=\"lead\">So könnte die Aufgabe in deiner Probe lauten:</p>" +
          "<div class=\"sp-aufgabe\"><b class=\"kopf\">📝 Aufgabe in der Probe</b><p>Lies den Sachtext „Der Igel braucht unsere Hilfe“ und die Grafik „Das Igeljahr“. Sammle die wichtigsten Informationen in einer <button class=\"term\" data-t=\"mindmap\">Mindmap</button>. Schreibe danach für die Kinder der 4. Klasse einen <button class=\"term\" data-t=\"informierend\">informierenden Text</button> über den Igel.</p></div>" +
          "<ul class=\"sp-weg\" aria-label=\"Die vier Probentrainings\"><li class=\"an\">1 Mindmap</li><li>2 Überschrift und Einleitung</li><li>3 Einfach schreiben</li><li>4 Meinung im Schluss</li></ul>" +
          "<p>Heute übst du den ersten Teil: die Mindmap. Lies zuerst den Text. Tippe Wörter an, die du nicht kennst.</p>" },
        { art: "lesetext", lesetext: "sach-igel" },
        { art: "text", html: "<p>Zum Text gehört diese <button class=\"term\" data-t=\"grafik\">Grafik</button>. Lies sie wie eine Tabelle: Links steht, was der Igel tut, oben stehen die Monate.</p>" + IGELJAHR +
          "<p>Über den Knopf <b>📖 Text</b> unten links öffnest du den Sachtext jederzeit wieder.</p>" },
        { art: "mc", id: "lesen", tag: "Ankreuzen", titel: "Hast du das Wichtigste verstanden?", fragen: [
          { q: "Was bedeutet „potenziell gefährdet“?", o: ["Der Igel ist schon ausgestorben.", "Wenn sich nichts ändert, könnte der Igel bald bedroht sein.", "Der Igel ist für Menschen gefährlich."], a: 1, e: "So steht es in den Zeilen 4 bis 6: Noch ist der Igel nicht bedroht – aber bald vielleicht." },
          { q: "Schau in die Grafik: Wann kommen die meisten Igelkinder zur Welt?", o: ["im März und April", "im August und September", "im November und Dezember"], a: 1, e: "Der gelbe Balken „Igelkinder kommen zur Welt“ reicht von August bis September. Das steht nur in der Grafik, nicht im Text." },
          { q: "Warum sind Mähroboter in der Nacht so gefährlich für Igel?", o: ["Der Igel flieht nicht, sondern rollt sich ein.", "Der Igel frisst das gemähte Gras.", "Der Mähroboter weckt den Igel aus dem Winterschlaf."], a: 0, e: "Bei Gefahr rollt sich der Igel zur Kugel ein, statt wegzulaufen – so wird er vom Mähroboter verletzt." }] }
      ] },
      { kurz: "Mindmap", ober: "Schritt 2: Die Mindmap anlegen", titel: "Thema in die Mitte, Oberbegriffe an die Äste", teile: [
        { art: "merke", kopf: "So legst du eine Mindmap an", html: "<ol><li>Schreibe das <b>Thema</b> in die Mitte: <i>Der Igel</i>.</li><li>Zeichne für jeden Teil des Themas einen <b>Ast</b> und schreibe einen <button class=\"term\" data-t=\"oberbegriff\">Oberbegriff</button> daran. Tipp: Oft passt ein Ast zu einem Absatz des Textes.</li><li>An die Zweige schreibst du <button class=\"term\" data-t=\"stichwort\">Stichworte</button> – keine ganzen Sätze.</li><li>Vergiss die <b>Grafik</b> nicht: Ihre Informationen gehören auch in die Mindmap.</li></ol>" + mindmap(true) },
        { art: "paare", id: "aeste", tag: "Zuordnen", titel: "Welcher Oberbegriff passt?", lead: "Links stehen Stichworte aus dem Text. Welcher Oberbegriff fasst sie zusammen? Tippe erst links, dann rechts.", paare: [
          ["Stacheln · Kugel · braunes Fell · etwa 1 kg", "Aussehen"],
          ["nachtaktiv · Nest aus Laub · Winterschlaf", "Lebensweise"],
          ["Käfer · Raupen · Regenwürmer · Schnecken", "Nahrung"],
          ["Straßenverkehr · Mähroboter · leere Gärten", "Gefahren"],
          ["wilde Ecke · Lücke im Zaun · Wasserschale", "So kann man helfen"]],
          hilfen: ["Frage bei jeder Gruppe: Worum geht es hier? Wie sieht der Igel aus? Was tut er? Was frisst er? Was schadet ihm? Was können Menschen tun?"] },
        { art: "mc", id: "stichwort", tag: "Aus Sätzen werden Stichworte", titel: "Welches Stichwort ist gut?", lead: "Ein gutes Stichwort ist kurz – aber das Wichtige steckt drin.", fragen: [
          { q: "Satz aus dem Text: „Tagsüber schlafen sie in einem Nest aus Laub, unter einer Hecke oder in einem Holzstapel.“", o: ["Tagsüber schlafen Igel in einem Nest aus Laub, unter einer Hecke oder in einem Holzstapel.", "schläft tagsüber versteckt (Laub, Hecke, Holz)", "Holz"], a: 1, e: "Der ganze Satz ist zu lang, „Holz“ allein sagt zu wenig. Das Stichwort hält das Wichtige in wenigen Wörtern fest." },
          { q: "Satz aus dem Text: „Milch dagegen darf man einem Igel nie geben – davon bekommt er Bauchschmerzen und Durchfall.“", o: ["keine Milch – macht Bauchweh", "Milch", "Man darf einem Igel nie Milch geben, weil er davon Bauchschmerzen bekommt."], a: 0, e: "„Milch“ allein wäre sogar falsch verstanden: Es geht darum, dass der Igel keine Milch bekommen darf." }] },
        { art: "sort", id: "mindmap", tag: "Mindmap füllen", titel: "Ordne die Stichworte den Ästen zu", lead: "Diese Stichworte stammen aus dem Text und aus der Grafik. An welchen Ast gehören sie?", buckets: ["Aussehen", "Lebensweise", "Nahrung", "Gefahren", "So kann man helfen"], cols: 140, items: [
          { t: "bis zu 8 000 Stacheln", b: 0 }, { t: "rollt sich zur Kugel ein", b: 0 }, { t: "wiegt etwa 1 kg", b: 0 },
          { t: "nachtaktiv", b: 1 }, { t: "Winterschlaf Nov. bis März", b: 1 }, { t: "Junge meist Aug./Sept.", b: 1 },
          { t: "Käfer und Raupen", b: 2 }, { t: "Regenwürmer", b: 2 }, { t: "Schnecken", b: 2 },
          { t: "Autos auf der Straße", b: 3 }, { t: "Mähroboter in der Nacht", b: 3 }, { t: "Gärten ohne Hecken und Laub", b: 3 },
          { t: "wilde Ecke mit Laub und Ästen", b: 4 }, { t: "handgroße Lücke im Zaun", b: 4 }, { t: "flache Schale mit Wasser", b: 4 }],
          hilfen: ["Frage bei jedem Kärtchen: Beschreibt es, wie der Igel aussieht? Was er tut? Was er frisst? Was ihm schadet? Oder was Menschen für ihn tun können?",
            "Die Informationen aus der Grafik „Das Igeljahr“ gehören zur Lebensweise: Wann schläft der Igel, wann kommen seine Jungen?",
            "Nahrung ist alles, was der Igel frisst. Bei den Gefahren und beim Helfen hilft dir die Frage: Schadet es dem Igel – oder ist es gut für ihn?"],
          loesung: "<p>So sieht die fertige Mindmap aus:</p>" + mindmap(false) }
      ] },
      { kurz: "Prüfen", ober: "Schritt 3: Prüfen und ins Heft übertragen", titel: "Deine Mindmap für die Probe", teile: [
        { art: "mc", id: "grafik", tag: "Grafik nutzen", titel: "Was bringt die Grafik dazu?", fragen: [
          { q: "Welche Information steht nur in der Grafik und nicht im Text?", o: ["Igel halten Winterschlaf.", "Igelkinder kommen meist im August oder September zur Welt.", "Igel fressen Käfer und Raupen."], a: 1, e: "Den Winterschlaf und die Nahrung nennt auch der Text. Wann die Jungen kommen, steht nur in der Grafik." },
          { q: "An welchen Ast gehört „Paarungszeit von Mai bis August“?", o: ["Aussehen", "Lebensweise", "So kann man helfen"], a: 1, e: "Wann der Igel was tut, gehört zur Lebensweise." }] },
        { art: "offen", id: "ergaenzen", m7: true, tag: "✨ KI gibt Rückmeldung", titel: "Ergänze den Ast „So kann man helfen“", lead: "Im letzten Absatz stehen noch zwei Tipps, die in der Mindmap fehlen. Schreibe sie als Stichworte auf.", fragen: [
          { q: "Welche zwei Tipps fehlen noch am Ast „So kann man helfen“? Schreibe Stichworte.", m: "Mähroboter nur tagsüber fahren lassen; keine Milch geben", k: ["mähroboter|roboter|tagsüber|am tag", "milch"] }],
          hilfen: ["Lies den letzten Absatz noch einmal (Zeilen 28 bis 34). Welche Tipps sind noch nicht in der Mindmap?", "Ein Tipp betrifft den Mähroboter, einer ein Getränk."],
          loesung: "<p><b>Mähroboter nur tagsüber</b> und <b>keine Milch geben</b>. Deine Stichworte dürfen anders klingen – Hauptsache, sie sind kurz und richtig.</p>" },
        { art: "regelheft", id: "heft", kopf: "Mindmap: Der Igel", html: "<p>Zeichne die Mindmap in dein Heft. Lass an jedem Ast Platz für weitere Stichworte.</p>" + mindmap(false) },
        { art: "tf", id: "check", tag: "Richtig oder falsch?", titel: "Checkliste: Ist meine Mindmap probenfest?", aussagen: [
          ["In die Mitte gehört das Thema.", true],
          ["An die Äste schreibe ich ganze Sätze aus dem Text ab.", false],
          ["Jeder Ast bekommt einen Oberbegriff, zum Beispiel „Nahrung“.", true],
          ["Informationen aus der Grafik lasse ich weg – sie stehen ja nicht im Text.", false],
          ["Die Äste helfen mir später beim Schreiben: Jeder Ast kann ein Absatz im Hauptteil werden.", true]],
          hilfen: ["Denk an die vier Schritte aus dem Merkkasten in Schritt 2."],
          loesung: "<p>Richtig sind Satz 1, 3 und 5. An die Äste kommen Stichworte statt ganzer Sätze, und die Grafik gehört immer dazu.</p>" },
        { art: "merke", kopf: "So geht es in der Probe weiter", html: "<p>Aus deiner Mindmap wird dein Text: Jeder Ast kann ein Absatz im Hauptteil werden. Wie du eine <b>Überschrift</b> findest und eine <b>Einleitung</b> schreibst, übst du im nächsten Probentraining.</p>" }
      ] }
    ],
    weiter: { href: "sach_08.html", titel: "Probentraining 2: Überschrift und Einleitung", text: "Stark – deine Mindmap steht. Im nächsten Probentraining schreibst du für Kinder der 4. Klasse eine Überschrift und eine Einleitung." }
  });
})();
