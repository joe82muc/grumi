/* Deutsch 7 · Sachtexte und Informationen · Probentraining „Einen informierenden Text schreiben“, Teil 5: die ganze Probe
   Wunsch der Lehrkraft vom 17.12.2026: „mach noch modul wie die struktur dieser probe informierender text zum lernen. nur
   anderer text – struktur und aufgaben von der struktur und art der fragestellung gleich“. Die neun Aufgaben von Probe 10
   (d7-p10 auf dem Server) in derselben Reihenfolge und mit denselben Aufgabenstellungen – nur mit einem anderen Sachtext
   („Weißstörche in Deutschland“) und einer anderen Grafik (Zählung an der Riedwiese). Dazu Hilfen in Stufen, Lösungen und
   Rückmeldungen der KI. Teil A: Thema ankreuzen, richtig oder falsch, Grafik ablesen, Grafik mit dem Sachtext erklären ·
   Teil B: Mindmap mit vier Ästen · Teil C: Überschrift, Einleitung, Hauptteil in Absätzen, Schluss mit Meinung; am Ende der
   ganze Text am Stück mit Wortzähler (¾ Seite von Hand = etwa 150 bis 200 Wörter). Für R7 und M7 gleich (wie die Probe).
   Sachtext und Grafik eigenständig für GRUMI erstellt; die Tatsachen über den Weißstorch stimmen, die Riedwiese, die
   Naturschutzgruppe und die Zahlen der Zählung sind erfunden. Gleich offen für alle Klassen (offen: true in themen.js).
   LehrplanPLUS D7 2.1 und 2.3 (Informationen aus Texten und Grafiken entnehmen), 3.1 (Schreibprozess planen,
   adressatengerecht schreiben), 3.2 (informierende Texte verfassen), 1.2 (eigene Meinung begründen). */
(function () {
  // Grafik: Zählung an der Riedwiese (erfunden). Was hier steht, steht NICHT im Sachtext – wie in der Probe.
  const ZAEHLUNG = { typ: "diagramm", titel: "Zählung: Storchenpaare an der Riedwiese", einheit: "Storchenpaaren",
    werte: [["2018", 7], ["2019", 6], ["2020", 5], ["2021", 7], ["2022", 9], ["2023", 10], ["2024", 12], ["2025", 13], ["2026", 15]],
    hinweis: "Jedes Jahr im Juni zählt eine Naturschutzgruppe die Storchenpaare, die rund um die Riedwiese brüten. Bis 2020 war die Wiese fast das ganze Jahr trocken, weil das Wasser über Gräben in den Bach abgeleitet wurde. Im Herbst 2020 hat die Gruppe die Gräben geschlossen: Seitdem ist die Wiese im Frühling wieder nass, und es gibt dort viele Frösche und Regenwürmer.",
    quelle: "Eigene Grafik für GRUMI – Ort und Zahlen sind zum Üben erfunden." };

  // Weg durch die Probe – die aktive Station ist hervorgehoben
  const WEG = ["Teil A: Informationen entnehmen", "Teil B: Mindmap", "Teil C: Text schreiben"];
  const weg = (an) => `<ul class="sp-weg" aria-label="Die drei Teile der Probe">${WEG.map((w, i) => `<li${i === an ? ' class="an"' : ""}>${w}</li>`).join("")}</ul>`;

  // Mindmap zur Lösung (eigene Zeichnung): Thema in der Mitte, sechs Äste
  const AESTE = [
    { name: "Körper", x: 140, y: 45, f: "#24408e", st: ["fast 1 m hoch, 3–4 kg", "weiß, Flügelfedern schwarz", "klappert mit dem Schnabel"] },
    { name: "Nahrung", x: 660, y: 45, f: "#8a5a00", st: ["Mäuse, Frösche", "Regenwürmer, Insekten", "am meisten auf nassen Wiesen"] },
    { name: "Nest und Junge", x: 130, y: 215, f: "#1d6b3a", st: ["Horst auf Dach oder Mast", "3 bis 5 Eier im April", "Junge fliegen nach 2 Monaten"] },
    { name: "Reise", x: 670, y: 215, f: "#5b2b99", st: ["im August nach Süden", "über Spanien oder Türkei", "bis zu 10 000 km"] },
    { name: "Gefahren", x: 140, y: 370, f: "#a12a1e", st: ["trockengelegte Wiesen", "Gift – weniger Insekten", "Strommasten, Plastikschnüre"] },
    { name: "Hilfe", x: 660, y: 370, f: "#0f6f73", st: ["Wiesen wieder nass machen", "Nisthilfen, Abstand halten", "Riedwiese: 2020: 5, 2026: 15 Paare"] }];
  const MINDMAP = (() => {
    const C = { x: 400, y: 215 };
    let s = `<svg class="sp-mindmap" viewBox="0 0 800 470" role="img" aria-label="Mindmap: In der Mitte steht „Weißstörche“. Äste: ${AESTE.map(a => a.name + " (" + a.st.join(", ") + ")").join("; ")}.">`;
    // Linien enden seitlich am Kästchen (zur Mitte hin), damit sie nicht durch die Stichworte laufen
    AESTE.forEach(a => { const ex = a.x + (a.x < C.x ? 95 : -95);
      s += `<path d="M${C.x} ${C.y} C ${C.x + (ex - C.x) * 0.45} ${C.y}, ${ex - (ex - C.x) * 0.25} ${a.y}, ${ex} ${a.y}" stroke="${a.f}" stroke-width="4" fill="none" opacity=".5"/>`; });
    s += `<rect x="315" y="189" width="170" height="52" rx="26" fill="#fff7ec" stroke="#c98a3a" stroke-width="3"/><text x="400" y="222" text-anchor="middle" font-size="20" font-weight="700" fill="#5a3a12">Weißstörche</text>`;
    AESTE.forEach(a => {
      s += `<rect x="${a.x - 95}" y="${a.y - 17}" width="190" height="34" rx="17" fill="#fff" stroke="${a.f}" stroke-width="2.5"/>` +
        `<text x="${a.x}" y="${a.y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="${a.f}">${a.name}</text>`;
      a.st.forEach((t, i) => { s += `<text x="${a.x}" y="${a.y + 40 + i * 21}" text-anchor="middle" font-size="14" fill="#2b2b2b">• ${t}</text>`; });
    });
    return s + "</svg>";
  })();

  D7Kit.seite({
    id: "sach-11",
    titel: "Probentraining: Die ganze Probe üben",
    einleitung: "Hier übst du die Probe „Einen informierenden Text schreiben“ einmal ganz – mit denselben Aufgaben wie in der Probe, aber mit einem anderen Text: Es geht um den Weißstorch. Anders als in der Probe bekommst du Hilfen, Lösungen und Rückmeldungen der KI.",
    zeit: "etwa 45 Minuten",
    ziele: ["📖 Ich entnehme Informationen aus einem Sachtext und einer Grafik.", "🧠 Ich ordne die Informationen in einer Mindmap.", "✍️ Ich schreibe einen informierenden Text für die 5. Klasse – mit meiner Meinung im Schluss."],
    haupttext: "sach-storch",
    glossar: {
      informierend: ["informierender Text", "Ein Text, der sachlich über ein Thema berichtet. Er erklärt Tatsachen, damit die Leser etwas Neues erfahren."],
      grafik: ["Grafik", "Ein Bild mit Informationen, zum Beispiel eine Tabelle, ein Diagramm oder eine Karte."],
      mindmap: ["Mindmap", "Eine Gedankenlandkarte: In der Mitte steht das Thema, an den Ästen stehen Oberbegriffe, an den Zweigen Stichworte."],
      oberbegriff: ["Oberbegriff", "Ein Wort, das mehrere Dinge zusammenfasst: „Nahrung“ für Mäuse, Frösche und Regenwürmer."],
      stichwort: ["Stichwort", "Wenige Wörter, die das Wichtige festhalten – kein ganzer Satz."],
      horst: ["Horst", "Das große Nest eines Storchs oder eines Greifvogels, meist hoch oben."],
      gefieder: ["Gefieder", "Alle Federn eines Vogels zusammen."],
      trockengelegt: ["trockenlegen", "Das Wasser aus einer nassen Wiese oder einem Moor ableiten, damit der Boden trocken wird."],
      nisthilfe: ["Nisthilfe", "Etwas, das Menschen bauen, damit Vögel darauf oder darin ihr Nest bauen können."],
      tatsache: ["Tatsache", "Etwas, das stimmt und das man nachprüfen kann: „Störche fressen Frösche.“"],
      meinung: ["Meinung", "Was jemand über etwas denkt oder fühlt: „Ich finde Störche toll.“ Andere können anders denken."],
      begruendung: ["Begründung", "Der Grund für deine Meinung. Oft beginnt sie mit „weil“ oder „denn“."],
      sachlich: ["sachlich", "ruhig und ohne Gefühle – es zählen nur die Tatsachen."],
      zusammenfassung: ["Zusammenfassung", "Das Wichtigste noch einmal ganz kurz, in einem oder zwei Sätzen."]
    },
    stationen: [
      /* ------------------------------ Teil A ------------------------------ */
      { kurz: "Teil A", ober: "Teil A: Informationen entnehmen", titel: "Sachtext und Grafik genau lesen", teile: [
        { art: "text", html: "<div class=\"sp-aufgabe\"><b class=\"kopf\">📝 Deine Schreibaufgabe – wie in der Probe</b><p>Die 5. Klassen deiner Schule machen ein Projekt über Tiere in unserer Nähe. Du schreibst für sie einen <button class=\"term\" data-t=\"informierend\">informierenden Text</button> über den Weißstorch. Lies zuerst den Sachtext und die <button class=\"term\" data-t=\"grafik\">Grafik</button> genau. Dann gehst du Schritt für Schritt vor: Informationen entnehmen (Teil A), eine <button class=\"term\" data-t=\"mindmap\">Mindmap</button> erstellen (Teil B), deinen Text schreiben – Überschrift, Einleitung, Hauptteil und Schluss mit deiner Meinung (Teil C). Einleitung, Hauptteil und Schluss zusammen sollen etwa so lang sein wie eine dreiviertel Seite von Hand: ungefähr 150 bis 200 Wörter.</p></div>" +
          weg(0) +
          "<p>In der Probe gibt es <b>40 Punkte</b>: Teil A 10 Punkte, Teil B 8 Punkte, Teil C 22 Punkte. Bei jeder Aufgabe steht, wie viele Punkte sie in der Probe bringt.</p>" },
        { art: "lesetext", lesetext: "sach-storch" },
        { art: "material", tag: "Grafik", daten: ZAEHLUNG },
        { art: "text", html: "<p>Lies auch den Satz unter der Grafik: Dort steht, was an der Riedwiese passiert ist. Diese Information steht nur in der Grafik, nicht im Sachtext. Über den Knopf <b>📖 Text</b> unten links öffnest du den Sachtext jederzeit wieder.</p>" },
        { art: "mc", id: "thema", tag: "Ankreuzen · in der Probe 1 Punkt", titel: "Worum geht es?", fragen: [
          { q: "Worüber informiert der Sachtext vor allem?", o: [
            "wie Weißstörche leben, warum sie bei uns in Gefahr sind und wie man ihnen helfen kann",
            "wie man einen Storch als Haustier hält und füttert",
            "warum Störche für Menschen gefährlich sind",
            "wie man nasse Wiesen trockenlegt, um dort Äcker anzulegen"], a: 0,
            e: "Das Thema passt zum ganzen Text: Aussehen, Nahrung, Nest und Reise (wie Störche leben), die Gefahren und am Ende, wie man helfen kann. Die anderen Antworten passen höchstens zu einem einzelnen Satz – oder gar nicht." }],
          hilfen: ["Das Thema passt zum ganzen Text. Prüfe bei jeder Antwort, ob wirklich alle Absätze davon handeln."] },
        { art: "tf", id: "aussagen", tag: "Richtig oder falsch · in der Probe 3 Punkte", titel: "Lies den Sachtext genau. Stimmen diese Aussagen?", aussagen: [
          ["Weißstörche rufen laut, wenn sie ihren Partner begrüßen.", false],
          ["Auf feuchten Wiesen finden Störche besonders viel Futter.", true],
          ["Störche bauen jedes Jahr einen ganz neuen Horst.", false],
          ["Junge Störche finden den Weg nach Süden auch ohne ihre Eltern.", true],
          ["Störche fliegen am liebsten auf dem kürzesten Weg über das Mittelmeer.", false],
          ["Einen verletzten Storch soll man nicht anfassen, sondern Hilfe holen.", true]],
          hilfen: ["Suche zu jeder Aussage die passende Stelle im Sachtext und vergleiche Wort für Wort.", "Achte auf kleine Wörter: „laut rufen“ oder „klappern“? „ganz neu“ oder „weiter ausbauen“? „über das Mittelmeer“ oder „um das Mittelmeer herum“?"],
          loesung: "<p><b>Richtig</b> sind Satz 2, 4 und 6. <b>Falsch</b>: Erwachsene Störche haben fast keine Stimme – sie klappern mit dem Schnabel (Zeile 14 bis 16). Sie bauen ihren alten Horst jedes Jahr weiter aus. Und über dem Meer fehlt die warme, aufsteigende Luft – deshalb fliegen sie um das Mittelmeer herum.</p>" },
        { art: "formular", id: "ablesen", neutral: true, tag: "Grafik ablesen · in der Probe 3 Punkte", titel: "Grafik ablesen", kopf: "Lies in der Grafik ab und ergänze.", felder: [
          { label: "So viele Storchenpaare wurden im Juni 2020 gezählt:", platz: "Zahl", loesung: ["5", "fünf", "5 Paare", "5 Storchenpaare", "fünf Storchenpaare", "es waren 5", "nur 5"] },
          { label: "In diesem Jahr wurden die meisten Storchenpaare gezählt:", platz: "Jahr", loesung: ["2026", "im Jahr 2026", "Juni 2026", "im Juni 2026", "2026 (15)", "2026 mit 15", "2026 mit 15 Paaren", "2026 mit 15 Storchenpaaren"] },
          { label: "So viele Storchenpaare waren es 2026 mehr als 2020:", platz: "Zahl", loesung: ["10", "zehn", "10 mehr", "10 Paare", "10 Paare mehr", "10 Storchenpaare", "10 Storchenpaare mehr", "+10", "+ 10", "es waren 10 mehr"] }],
          hilfen: ["Lies die Zahlen hinter den Balken genau ab. Das Jahr steht am Anfang jedes Balkens.", "„Wie viele mehr“ heißt: größere Zahl minus kleinere Zahl – hier 2026 minus 2020."],
          loesung: "<p>2020: <b>5</b> Paare · die meisten <b>2026</b> (15 Paare) · 15 − 5 = <b>10</b> Paare mehr.</p>" },
        { art: "offen", id: "erklaeren", tag: "✨ KI gibt Rückmeldung · in der Probe 3 Punkte", titel: "Grafik und Sachtext verbinden", fragen: [
          { q: "Beschreibe mit der Grafik, wie sich die Zahl der Storchenpaare an der Riedwiese entwickelt hat. Erkläre dann mit einer Information aus dem Sachtext, warum es mehr Storchenpaare geworden sind, seit die Wiese wieder nass ist.",
            m: "Bis 2020 wurden es weniger Storchenpaare: 2018 waren es 7, 2020 nur noch 5. Seit 2021 werden es jedes Jahr mehr, 2026 waren es schon 15 – dreimal so viele wie 2020. Das liegt daran, dass im Herbst 2020 die Gräben geschlossen wurden und die Wiese wieder nass ist. Im Sachtext steht, dass Störche auf feuchten Wiesen am meisten Futter finden, zum Beispiel Frösche und Regenwürmer.",
            k: ["weniger|gesunken|abgenommen|nur noch 5", "mehr|gestiegen|zugenommen|15|dreimal", "nass|feucht|gräben|graben|wasser", "futter|frösche|regenwürmer|nahrung|fressen"] }],
          hilfen: ["So kannst du beginnen: Bis 2020 … Seit 2021 … Das liegt wahrscheinlich daran, dass … Im Sachtext steht, dass …",
            "Drei Dinge gehören in deine Antwort: wie sich die Zahl entwickelt hat (erst weniger, dann mehr), was an der Riedwiese passiert ist (Satz unter der Grafik) und warum das den Störchen hilft (Sachtext, Absatz über die Nahrung)."],
          loesung: "<p>Bis 2020 wurden es weniger Paare (7 → 5), seit 2021 jedes Jahr mehr – 2026 waren es 15. Seit Herbst 2020 ist die Wiese wieder nass. Auf feuchten Wiesen finden Störche am meisten Futter, zum Beispiel Frösche und Regenwürmer (Sachtext, Absatz 3 und 6).</p>" }
      ] },

      /* ------------------------------ Teil B ------------------------------ */
      { kurz: "Teil B", ober: "Teil B: Eine Mindmap erstellen", titel: "Die Informationen ordnen", teile: [
        { art: "text", html: weg(1) },
        { art: "merke", kopf: "So legst du eine Mindmap an", html: "<ol><li>Das <b>Thema</b> steht in der Mitte: <i>Weißstörche</i>.</li><li>Jeder <b>Ast</b> bekommt einen <button class=\"term\" data-t=\"oberbegriff\">Oberbegriff</button>. Tipp: Oft passt ein Ast zu einem Absatz des Sachtextes.</li><li>An jeden Ast kommen mindestens zwei <button class=\"term\" data-t=\"stichwort\">Stichworte</button> – keine ganzen Sätze.</li><li>Die <b>Grafik</b> gehört auch in die Mindmap.</li></ol>" },
        { art: "material", tag: "Die Grafik noch einmal", daten: ZAEHLUNG },
        { art: "korrigieren", id: "mindmap", tag: "✨ KI korrigiert · in der Probe 8 Punkte", titel: "Deine Mindmap", min: 20, zeilen: 7,
          auftrag: "<p>Erstelle eine Mindmap zum Thema „Weißstörche“ – das Thema steht in der Mitte. Lege mindestens vier Äste an: Schreibe an jeden Ast einen <b>Oberbegriff</b> und darunter mindestens zwei passende <b>Stichworte</b> aus dem Sachtext oder der Grafik. Nimm auch mindestens eine Information aus der <b>Grafik</b> auf. Stichworte genügen – keine ganzen Sätze.</p>" +
            "<p>So schreibst du hier: jeden Ast in eine eigene Zeile – erst den Oberbegriff, dann einen Doppelpunkt und die Stichworte mit Komma. Beispiel zum Igel: <i>Nahrung: Käfer, Raupen, Schnecken</i>. In der Probe hast du für jeden Ast eigene Felder.</p>",
          bausteine: [
            { name: "vier Äste mit Oberbegriff", was: "jeder Ast fasst einen Teil des Themas zusammen", ki: "mindestens vier verschiedene, passende Oberbegriffe (z. B. Körper, Nahrung, Nest und Junge, Reise, Gefahren, Hilfe, Zählung); kein ganzer Satz" },
            { name: "passende Stichworte", was: "mindestens zwei je Ast – aus Text oder Grafik", ki: "an jedem Ast mindestens zwei Stichworte, die zum Oberbegriff passen und sachlich stimmen" },
            { name: "Stichworte statt Sätze", was: "kurz, nicht abgeschrieben", ki: "kurze Stichworte statt langer, aus dem Sachtext abgeschriebener Sätze" },
            { name: "Information aus der Grafik", was: "z. B. die Zählung an der Riedwiese", ki: "mindestens ein Stichwort aus der Grafik: Riedwiese, 2020: 5 Paare, 2026: 15 Paare, mehr Paare, seit die Wiese wieder nass ist" }],
          muster: "Körper: fast 1 m hoch, 3 bis 4 kg, weiß mit schwarzen Flügelfedern, klappert\nNahrung: Mäuse, Frösche, Regenwürmer, Insekten, am meisten auf nassen Wiesen\nNest und Junge: Horst auf Dach oder Mast, 3 bis 5 Eier, Junge fliegen nach 2 Monaten\nReise: im August nach Süden, über Spanien oder die Türkei, bis zu 10 000 km\nGefahren: trockengelegte Wiesen, Gift, Strommasten, Plastikschnüre\nHilfe: Wiesen wieder nass machen, Nisthilfen, Abstand halten, Riedwiese: 2020 nur 5 Paare, 2026 schon 15",
          hilfen: ["Frage dich bei jedem Absatz des Sachtextes: Worum geht es hier? Das ist dein Oberbegriff. Ein Ast kann zum Beispiel „Nahrung“ heißen.",
            "Mögliche Oberbegriffe: Körper · Nahrung · Nest und Junge · Reise in den Süden · Gefahren · So kann man helfen. Nimm mindestens vier davon.",
            "Die Grafik gehört dazu – zum Beispiel an den Ast „Hilfe“: Riedwiese wieder nass, 2020: 5 Paare, 2026: 15 Paare."],
          loesung: "<p>So könnte eine fertige Mindmap aussehen. Deine darf andere Äste haben – Hauptsache, die Oberbegriffe passen und die Stichworte stimmen.</p>" + MINDMAP },
        { art: "merke", kopf: "So geht es weiter", html: "<p>Aus deiner Mindmap wird dein Text: Jeder Ast kann ein Absatz im Hauptteil werden. Zwei oder drei Äste darfst du auch in einem Absatz zusammennehmen.</p>" }
      ] },

      /* ------------------------------ Teil C ------------------------------ */
      { kurz: "Teil C", ober: "Teil C: Deinen informierenden Text schreiben", titel: "Überschrift, Einleitung, Hauptteil, Schluss", teile: [
        { art: "text", html: weg(2) },
        { art: "merke", kopf: "So ist ein informierender Text aufgebaut", html: "<div class=\"sp-teil\"><span class=\"sp-chip\">Überschrift</span><p>passt zum Thema und macht neugierig</p></div>" +
          "<div class=\"sp-teil\"><span class=\"sp-chip\">Einleitung</span><p>weckt das Interesse und sagt, worum es geht</p></div>" +
          "<div class=\"sp-teil\"><span class=\"sp-chip zus\">Hauptteil</span><p>nur <button class=\"term\" data-t=\"tatsache\">Tatsachen</button>, <button class=\"term\" data-t=\"sachlich\">sachlich</button>, in Absätzen – <b>keine</b> Meinung</p></div>" +
          "<div class=\"sp-teil\"><span class=\"sp-chip mein\">Schluss</span><p>kurze <button class=\"term\" data-t=\"zusammenfassung\">Zusammenfassung</button> + deine <button class=\"term\" data-t=\"meinung\">Meinung</button> mit <button class=\"term\" data-t=\"begruendung\">Begründung</button> + ein Tipp oder eine Frage an die Leser</p></div>" },
        { art: "korrigieren", id: "ueberschrift", tag: "✨ KI korrigiert · in der Probe 2 Punkte", titel: "Deine Überschrift", min: 2, zeilen: 2,
          auftrag: "<p>Ab hier schreibst du deinen informierenden Text für die Kinder der 5. Klasse. Finde zuerst eine <b>Überschrift</b>, die zum Thema passt und neugierig macht. Schreibe nicht die Überschrift des Sachtextes ab.</p>",
          bausteine: [
            { name: "passt zum Thema", was: "es geht erkennbar um Störche", ki: "es geht erkennbar um den Weißstorch oder um Störche" },
            { name: "macht neugierig", was: "z. B. eine Frage, ein Ausruf oder ein Wortspiel", ki: "lädt Kinder der 5. Klasse zum Lesen ein (Frage, Ausruf, Wortspiel); nicht nur „Störche“ und nicht „Weißstörche in Deutschland“ abgeschrieben" }],
          muster: "Wer klappert da auf dem Dach? – Der Weißstorch braucht nasse Wiesen",
          hilfen: ["Neugierig macht eine Überschrift zum Beispiel mit einer Frage, einem Ausruf oder einem Wortspiel.",
            "Was ist am Storch besonders? Er klappert, er wohnt hoch oben auf Dächern, er fliegt bis nach Afrika. Daraus kann eine Frage werden: „Wer …?“ – oder ein Ausruf: „Vom Kirchturm bis nach Afrika!“"] },
        { art: "korrigieren", id: "einleitung", tag: "✨ KI korrigiert · in der Probe 3 Punkte", titel: "Deine Einleitung", min: 20, zeilen: 4,
          auftrag: "<p>Schreibe die <b>Einleitung</b>: zwei bis vier Sätze, die die Kinder der 5. Klasse neugierig machen und sagen, worum es in deinem Text geht. Einzelheiten und Zahlen kommen erst in den Hauptteil, deine Meinung erst in den Schluss.</p>",
          bausteine: [
            { name: "weckt Interesse", was: "eine Frage an die Leser, ein Vergleich oder eine Überraschung", ki: "eine Frage an die Leser, ein Vergleich oder eine überraschende Information" },
            { name: "sagt, worum es geht", was: "der Text informiert über den Weißstorch", ki: "es wird klar, dass der Text über den Weißstorch informiert, z. B. wie er lebt, warum er in Gefahr ist, wie man hilft" },
            { name: "passt als Einleitung", was: "zwei bis vier Sätze, noch ohne Einzelheiten und Meinung", ki: "zwei bis vier verständliche Sätze, noch ohne lange Aufzählung von Einzelheiten und Zahlen und ohne eigene Meinung" }],
          starter: ["Habt ihr schon einmal …?", "Wusstet ihr, dass …?", "In diesem Text erfahrt ihr, …"],
          muster: "Habt ihr im Frühling schon einmal lautes Klappern von einem Dach gehört? Dann war bestimmt ein Weißstorch in der Nähe. In diesem Text erfahrt ihr, wie Störche leben und warum sie unsere Hilfe brauchen.",
          hilfen: ["Drei Tricks: eine Frage an die Leser („Habt ihr schon einmal …?“), ein Vergleich oder eine überraschende Information.",
            "Zahlen und Einzelheiten hebst du für den Hauptteil auf. Die Einleitung sagt nur, worum es geht."] },
        { art: "korrigieren", id: "hauptteil", tag: "✨ KI korrigiert · in der Probe 12 Punkte", titel: "Dein Hauptteil", min: 90, zeilen: 14,
          auftrag: "<p>Schreibe den <b>Hauptteil</b>: Informiere die Kinder der 5. Klasse in mindestens drei Absätzen über Weißstörche. Nimm für jeden Absatz einen Ast deiner Mindmap und nutze Informationen aus dem Sachtext und aus der Grafik. Schreibe kurze Sätze, erkläre schwierige Wörter und schreibe mit eigenen Worten. Im Hauptteil stehen nur Tatsachen – deine Meinung kommt erst in den Schluss.</p>" +
            "<p>Lass zwischen den Absätzen eine Zeile frei. In der Probe hast du für jeden Absatz ein eigenes Feld.</p>",
          bausteine: [
            { name: "mindestens drei Absätze", was: "jeder Absatz ein Thema – wie ein Ast der Mindmap", ki: "mindestens drei Absätze (Leerzeile oder neuer Abschnitt), jeder mit einem eigenen Thema" },
            { name: "Informationen aus dem Sachtext", was: "richtig, aus mindestens drei Bereichen", ki: "richtige Informationen über den Weißstorch aus mindestens drei Bereichen, z. B. Körper, Nahrung, Nest, Reise, Gefahren, Hilfe" },
            { name: "Information aus der Grafik", was: "z. B. die Zählung an der Riedwiese", ki: "mindestens eine Information aus der Grafik: Riedwiese, 2020: 5 Paare, 2026: 15 Paare, mehr Paare, seit die Wiese wieder nass ist" },
            { name: "für die 5. Klasse", was: "kurze Sätze, schwierige Wörter erklärt", ki: "kurze, verständliche Sätze; mindestens ein schwieriges Wort erklärt (z. B. Horst, Gefieder, trockengelegt) oder eine Zahl anschaulich gemacht" },
            { name: "nur Tatsachen", was: "sachlich – deine Meinung kommt in den Schluss", ki: "sachlich: keine eigene Meinung (ich finde …) und nichts Erfundenes" },
            { name: "mit eigenen Worten", was: "nicht aus dem Sachtext abgeschrieben", ki: "mit eigenen Worten, keine ganzen Sätze aus dem Sachtext abgeschrieben; Fachwörter und Zahlen dürfen bleiben" }],
          starter: ["Störche sind …", "Das heißt: …", "Außerdem …", "Zum Beispiel …", "Deshalb …"],
          muster: "Der Weißstorch ist fast einen Meter hoch. Seine Flügel sind zusammen rund zwei Meter breit – so lang wie ein Bett. Störche können fast nicht rufen. Deshalb klappern sie mit dem Schnabel. Sie fressen Mäuse, Frösche und Regenwürmer.\n\n" +
            "Das Nest heißt Horst. Es liegt hoch oben, zum Beispiel auf einem Dach. Im April legt das Weibchen drei bis fünf Eier. Im August fliegen die Störche nach Süden, manche sogar bis nach Afrika.\n\n" +
            "Viele nasse Wiesen wurden trockengelegt. Das heißt: Man hat das Wasser abgeleitet. Dort finden Störche weniger Futter. An der Riedwiese hat eine Naturschutzgruppe 2020 die Gräben geschlossen. Seitdem ist die Wiese wieder nass: 2020 brüteten dort nur 5 Storchenpaare, 2026 schon 15.",
          hilfen: ["Nimm für jeden Absatz einen Ast deiner Mindmap, zum Beispiel: 1. Wie sieht der Storch aus und was frisst er? 2. Nest, Junge und die Reise nach Süden. 3. Gefahren – und was an der Riedwiese passiert ist.",
            "Erkläre schwierige Wörter gleich im Satz: „Das Nest heißt Horst.“ – „Viele Wiesen wurden trockengelegt. Das heißt: …“",
            "Mach Zahlen anschaulich: rund zwei Meter Flügel – so lang wie ein Bett. Und denk an die Grafik: 2020 nur 5 Paare, 2026 schon 15."] },
        { art: "korrigieren", id: "schluss", tag: "✨ KI korrigiert · in der Probe 5 Punkte", titel: "Dein Schluss mit Meinung", min: 30, zeilen: 5,
          auftrag: "<p>Schreibe den <b>Schluss</b>: Fasse das Wichtigste in einem Satz zusammen. Sage dann deine eigene <b>Meinung</b> zum Thema und <b>begründe</b> sie mit einer Information aus dem Sachtext oder der Grafik. Schreibe zum Schluss einen <b>Tipp</b> oder eine <b>Frage</b> an die Kinder der 5. Klasse.</p>",
          bausteine: [
            { name: "Zusammenfassung", was: "ein Satz: das Wichtigste", ki: "ein kurzer Satz, der das Wichtigste zusammenfasst (z. B. Störche sind besondere Vögel, aber sie brauchen nasse Wiesen und Schutz)" },
            { name: "Meinung", was: "Ich finde … / Meiner Meinung nach …", ki: "eine eigene Meinung zum Thema, z. B. mit ich finde, meiner Meinung nach, ich denke; jede Meinung zählt, auch eine kritische" },
            { name: "Begründung", was: "weil … / denn … – mit einer Information aus Text oder Grafik", ki: "ein Grund für die Meinung mit einer Information aus Sachtext oder Grafik (z. B. Riedwiese: 5 auf 15 Paare, Störche fressen Mäuse, Gefahren)" },
            { name: "Tipp oder Frage", was: "an die Kinder der 5. Klasse", ki: "ein Tipp, was die Leser tun können, oder eine Frage an die Leser" }],
          starter: ["Du siehst: Störche …", "Ich finde …, weil …", "Meiner Meinung nach …, denn …", "Vielleicht könnt ihr …", "Habt ihr schon einmal …?"],
          muster: "Du siehst: Der Weißstorch braucht nasse Wiesen und unsere Hilfe. Ich finde, wir sollten mehr Wiesen wieder nass machen, denn an der Riedwiese hat das geholfen: Dort brüten heute dreimal so viele Paare wie 2020. Vielleicht könnt ihr im Frühling mit einem Fernglas nach einem Storchennest Ausschau halten?",
          hilfen: ["Schreibe vier Sätze – für jeden Baustein einen: Zusammenfassung, Meinung, Begründung, Tipp oder Frage.",
            "Für die Begründung: Schau in den Sachtext oder in die Grafik. Was zeigt, dass Störche Schutz brauchen – oder dass Schutz hilft?",
            "Für den Tipp: Im letzten Absatz stehen Ideen, was jeder selbst tun kann (Schnüre und Plastik, Abstand halten, Fernglas)."] },
        { art: "zusammen", tag: "Dein Ergebnis", titel: "Dein ganzer Text am Stück", lead: "Hier setzt die Seite deine Teile zusammen. Lies deinen Text einmal halblaut: Versteht ihn ein Kind der 5. Klasse? In der Probe sollen Einleitung, Hauptteil und Schluss zusammen etwa eine dreiviertel Seite von Hand lang sein.",
          aus: ["ueberschrift", "einleitung", "hauptteil", "schluss"], leer: "Hier erscheint dein Text, sobald du oben geschrieben hast.",
          zaehlen: { aus: ["einleitung", "hauptteil", "schluss"], von: 150, bis: 200, was: "Einleitung, Hauptteil und Schluss" } },
        { art: "regelheft", id: "heft", kopf: "Checkliste: So gehe ich in der Probe vor", html: "<ol><li><b>Teil A:</b> Sachtext und Grafik genau lesen – auch den Satz unter der Grafik. Bei „richtig oder falsch“ Wort für Wort vergleichen.</li><li><b>Teil B:</b> Mindmap mit mindestens vier Ästen: Oberbegriff + mindestens zwei Stichworte, auch eine Information aus der Grafik.</li><li><b>Überschrift:</b> passt zum Thema und macht neugierig – nicht abschreiben.</li><li><b>Einleitung:</b> zwei bis vier Sätze, spricht die Leser an, sagt, worum es geht.</li><li><b>Hauptteil:</b> mindestens drei Absätze, ein Ast pro Absatz, nur Tatsachen, kurze Sätze, schwierige Wörter erklärt, Grafik nicht vergessen.</li><li><b>Schluss:</b> Zusammenfassung, Meinung mit Begründung, Tipp oder Frage.</li><li><b>Zum Schluss:</b> etwa 150 bis 200 Wörter? Rechtschreibung prüfen.</li></ol>" },
        { art: "merke", kopf: "Bereit für die Probe", html: "<p>Genau so ist die Probe aufgebaut – nur mit einem anderen Tier, einem anderen Sachtext und einer anderen Grafik. In der Probe gibt es keine Hilfen und keine KI-Rückmeldung. Nimm dir am Anfang Zeit für Teil A und die Mindmap: Dann schreibt sich dein Text fast von selbst.</p>" }
      ] }
    ],
    weiter: { href: "index.html#sachtexte", titel: "Zur Übersicht Deutsch 7", text: "Geschafft – du hast die ganze Probe einmal geübt. Viel Erfolg!" }
  });
})();
