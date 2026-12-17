/* Deutsch 7 · Sachtexte und Informationen · Probentraining „Einen informierenden Text schreiben“, Teil 4:
   Eigene Meinung im Schluss – mit Begründung, für Leser der 4. Klasse (Auftrag vom 10.12.2026, siehe sach-07.js).
   Wieder der eigene Text über den Igel aus sach-07. Gleich offen für alle Klassen (offen: true in themen.js).
   LehrplanPLUS D7 1.2 (Meinung begründen), 3.1 (adressatengerecht schreiben), 3.2 (informierende Texte). */
D7Kit.seite({
  id: "sach-10",
  titel: "Probentraining: Meine Meinung im Schluss",
  einleitung: "Im Hauptteil eines informierenden Textes stehen nur Tatsachen. Am Schluss darfst du – und sollst du in der Probe – deine eigene Meinung sagen. Wichtig ist, dass du sie begründest. Heute schreibst du den Schluss für deinen Text über den Igel.",
  zeit: "etwa 20 Minuten",
  ziele: ["⚖️ Ich unterscheide Tatsachen und Meinungen.", "💬 Ich sage meine Meinung und begründe sie.", "🏁 Ich schreibe einen Schluss mit Zusammenfassung, Meinung und Tipp."],
  haupttext: "sach-igel",
  glossar: {
    informierend: ["informierender Text", "Ein Text, der sachlich über ein Thema berichtet. Er erklärt Tatsachen, damit die Leser etwas Neues erfahren."],
    tatsache: ["Tatsache", "Etwas, das stimmt und das man nachprüfen kann: „Igel sind nachtaktiv.“"],
    meinung: ["Meinung", "Was jemand über etwas denkt oder fühlt: „Ich finde Igel faszinierend.“ Andere können anders denken."],
    begruendung: ["Begründung", "Der Grund für deine Meinung. Oft beginnt sie mit „weil“ oder „denn“."],
    sachlich: ["sachlich", "ruhig und ohne Gefühle – es zählen nur die Tatsachen."],
    zusammenfassung: ["Zusammenfassung", "Das Wichtigste noch einmal ganz kurz, in einem oder zwei Sätzen."],
    roteliste: ["Rote Liste", "Eine Liste der Tier- und Pflanzenarten, die selten sind oder aussterben könnten."],
    potenziell: ["potenziell gefährdet", "Noch nicht bedroht – aber wenn sich nichts ändert, könnte die Art bald bedroht sein."],
    nachtaktiv: ["nachtaktiv", "Ein Tier ist nachts wach und unterwegs und schläft am Tag."]
  },
  stationen: [
    { kurz: "Aufbau", ober: "Schritt 1: Wo steht die Meinung?", titel: "Tatsachen im Hauptteil – Meinung im Schluss", teile: [
      { art: "text", html: "<div class=\"sp-aufgabe\"><b class=\"kopf\">📝 Aufgabe in der Probe</b><p>Schreibe für die Kinder der 4. Klasse einen <button class=\"term\" data-t=\"informierend\">informierenden Text</button> über den Igel. Schreibe am Schluss deine eigene Meinung: Warum ist es wichtig, den Igel zu schützen?</p></div>" +
        "<ul class=\"sp-weg\" aria-label=\"Die vier Probentrainings\"><li>1 Mindmap</li><li>2 Überschrift und Einleitung</li><li>3 Einfach schreiben</li><li class=\"an\">4 Meinung im Schluss</li></ul>" +
        "<p>Den Text über den Igel kennst du schon aus dem ersten Probentraining. Überfliege ihn noch einmal – oder öffne ihn später über <b>📖 Text</b> unten links.</p>" },
      { art: "lesetext", lesetext: "sach-igel" },
      { art: "merke", kopf: "So ist ein informierender Text aufgebaut", html: "<div class=\"sp-teil\"><span class=\"sp-chip\">Überschrift</span><p>passt zum Thema und macht neugierig</p></div>" +
        "<div class=\"sp-teil\"><span class=\"sp-chip\">Einleitung</span><p>weckt das Interesse und sagt, worum es geht</p></div>" +
        "<div class=\"sp-teil\"><span class=\"sp-chip zus\">Hauptteil</span><p>nur <button class=\"term\" data-t=\"tatsache\">Tatsachen</button>, <button class=\"term\" data-t=\"sachlich\">sachlich</button>, in Absätzen – <b>keine</b> Meinung</p></div>" +
        "<div class=\"sp-teil\"><span class=\"sp-chip mein\">Schluss</span><p>kurze <button class=\"term\" data-t=\"zusammenfassung\">Zusammenfassung</button> + deine <button class=\"term\" data-t=\"meinung\">Meinung</button> mit <button class=\"term\" data-t=\"begruendung\">Begründung</button> + ein Tipp oder eine Frage an die Leser</p></div>" },
      { art: "sort", id: "tm", tag: "Zuordnen", titel: "Tatsache oder Meinung?", lead: "Wohin gehört der Satz: in den Hauptteil oder in den Schluss?", buckets: ["Tatsache → Hauptteil", "Meinung → Schluss"], cols: 220, items: [
        { t: "Igel sind nachtaktiv.", b: 0 },
        { t: "Ein erwachsener Igel trägt bis zu 8 000 Stacheln.", b: 0 },
        { t: "Seit 2024 steht der Igel auf der Roten Liste.", b: 0 },
        { t: "Mähroboter, die nachts fahren, können Igel verletzen.", b: 0 },
        { t: "Ich finde Igel faszinierend.", b: 1 },
        { t: "Meiner Meinung nach sollte jeder Garten eine wilde Ecke haben.", b: 1 },
        { t: "Ich finde es schlimm, dass so viele Igel überfahren werden.", b: 1 },
        { t: "Es wäre sehr schade, wenn es bald keine Igel mehr gäbe.", b: 1 }],
        hilfen: ["Eine Tatsache kann man nachprüfen – sie steht im Sachtext. Eine Meinung sagt, was jemand denkt oder fühlt.", "Achte auf Signalwörter für Meinungen: ich finde, meiner Meinung nach, schlimm, schade, faszinierend."],
        loesung: "<p><b>Tatsachen:</b> nachtaktiv, 8 000 Stacheln, Rote Liste, Mähroboter. <b>Meinungen:</b> faszinierend, wilde Ecke in jedem Garten, schlimm, schade.</p>" }
    ] },
    { kurz: "Begründen", ober: "Schritt 2: Meinung sagen und begründen", titel: "Ich finde …, weil …", teile: [
      { art: "merke", kopf: "Satzanfänge für deinen Schluss", html: "<div class=\"sp-teil\"><span class=\"sp-chip zus\">Zusammenfassung</span><p>„Du siehst: Der Igel …“ · „Der Igel hat es bei uns …“</p></div>" +
        "<div class=\"sp-teil\"><span class=\"sp-chip mein\">Meinung</span><p>„Ich finde, …“ · „Meiner Meinung nach …“ · „Mir ist wichtig, dass …“</p></div>" +
        "<div class=\"sp-teil\"><span class=\"sp-chip grund\">Begründung</span><p>„…, weil …“ · „…, denn …“ · „Außerdem …“ · „Deshalb …“</p></div>" +
        "<div class=\"sp-teil\"><span class=\"sp-chip tipp\">Tipp oder Frage</span><p>„Vielleicht könnt ihr …“ · „Habt ihr schon einmal …?“</p></div>" +
        "<p>Deine Begründung soll zum Sachtext passen. Gute Gründe für den Igel findest du im Text: Er könnte bald bedroht sein, er frisst Schnecken, und schon kleine Dinge helfen ihm.</p>" },
      { art: "luecke", id: "luecke", tag: "Lückentext", titel: "Ergänze den Schluss", lead: "Tippe zuerst auf eine Lücke und dann auf das passende Wort.", absaetze: [
        [{ g: "Insgesamt" }, " hat es der Igel bei uns immer schwerer. ", { g: "Ich finde" }, ", dass wir ihm helfen müssen, ", { g: "weil" }, " er sonst bald bedroht sein könnte. Außerdem frisst er Schnecken – ", { g: "deshalb" }, " ist er ein guter Helfer im Garten. ", { g: "Vielleicht" }, " könnt ihr mit euren Eltern eine wilde Ecke mit Laub anlegen?"]],
        extra: ["obwohl", "trotzdem"],
        hilfen: ["„Ich finde“ leitet die Meinung ein, „weil“ die Begründung. „Vielleicht“ passt zu einem Tipp."] },
      { art: "mc", id: "best", tag: "Ankreuzen", titel: "Welcher Schluss ist am besten?", fragen: [
        { q: "Welcher Schluss passt am besten zu einem informierenden Text für die 4. Klasse?", o: [
          "Igel sind voll süß. Ende.",
          "Der Igel lebt schon seit Millionen von Jahren auf der Erde – doch jetzt hat er es bei uns schwer. Ich finde, wir müssen ihn schützen, weil er sonst bald bedroht sein könnte. Außerdem hilft er uns, denn er frisst Schnecken. Vielleicht könnt ihr zu Hause eine wilde Ecke mit Laub anlegen?",
          "Igel können übrigens auch schwimmen und klettern. Bei der Geburt sind ihre Stacheln noch weich.",
          "Wer seinen Garten nicht igelfreundlich macht, ist einfach dumm."], a: 1,
          e: "Der Schluss mit den Millionen Jahren fasst zusammen, sagt eine Meinung, begründet sie und gibt einen Tipp. „Voll süß“ ist eine Meinung ohne Begründung, die Sätze übers Schwimmen bringen neue Informationen ohne Meinung, und wer andere beleidigt, überzeugt niemanden." },
        { q: "Was gehört NICHT in den Schluss?", o: ["neue Informationen, die im Hauptteil gefehlt haben", "deine Meinung mit Begründung", "ein Tipp oder eine Frage an die Leser"], a: 0,
          e: "Neue Informationen gehören in den Hauptteil. Der Schluss rundet den Text ab." }] }
    ] },
    { kurz: "Schreiben", ober: "Schritt 3: Deinen Schluss schreiben", titel: "Dein Schluss für die 4. Klasse", teile: [
      { art: "korrigieren", id: "schluss", tag: "✨ KI korrigiert", titel: "Mein Schluss mit Meinung", min: 35, zeilen: 6,
        auftrag: "<p>Schreibe den <b>Schluss</b> für deinen Text über den Igel – für Kinder der 4. Klasse. Fasse kurz zusammen, sag deine <b>Meinung</b>, <b>begründe</b> sie und gib den Lesern einen <b>Tipp</b> oder stelle ihnen eine <b>Frage</b>.</p>",
        bausteine: [
          { name: "Zusammenfassung", was: "ein Satz: Worum ging es?", ki: "ein kurzer Satz, der das Wichtigste zusammenfasst (z. B. der Igel hat es schwer oder ist in Gefahr); keine langen neuen Einzelheiten" },
          { name: "Meinung", was: "Ich finde … / Meiner Meinung nach …", ki: "eine eigene Meinung zum Schutz des Igels, erkennbar z. B. an ich finde, meiner Meinung nach, ich denke, mir ist wichtig; andere Formulierungen zählen auch" },
          { name: "Begründung", was: "weil … / denn … – passend zum Sachtext", ki: "mindestens ein Grund für die Meinung, der zum Sachtext passt (z. B. könnte bald bedroht sein, frisst Schnecken, lebt schon seit Millionen Jahren, kleine Dinge helfen schon); auch ohne weil oder denn" },
          { name: "Tipp oder Frage", was: "an die Kinder der 4. Klasse", ki: "ein Tipp, was die Leser tun können, oder eine Frage an die Leser" }],
        starter: ["Du siehst: Der Igel …", "Ich finde, …, weil …", "Meiner Meinung nach …, denn …", "Außerdem …", "Vielleicht könnt ihr …", "Habt ihr …?"],
        muster: "Du siehst: Der Igel hat es bei uns immer schwerer. Ich finde, wir müssen ihn schützen, weil er sonst bald bedroht sein könnte. Außerdem ist er ein guter Helfer im Garten, denn er frisst Schnecken. Es ist gar nicht schwer, ihm zu helfen. Vielleicht könnt ihr mit euren Eltern eine wilde Ecke mit Laub anlegen oder an heißen Tagen eine Schale mit Wasser hinstellen?",
        hilfen: ["Schreibe vier Sätze – für jeden Baustein einen: Zusammenfassung, Meinung, Begründung, Tipp oder Frage.",
          "Für die Begründung: Schau in den Sachtext. Warum ist es wichtig, den Igel zu schützen? (Rote Liste, Schnecken, viele Gefahren)",
          "Für den Tipp: Im letzten Absatz (Zeile 28 bis 34) stehen Ideen, was Kinder selbst tun können."],
        loesung: "<div class=\"sp-teil\"><span class=\"sp-chip zus\">Zusammenfassung</span><p>Du siehst: Der Igel hat es bei uns immer schwerer.</p></div>" +
          "<div class=\"sp-teil\"><span class=\"sp-chip mein\">Meinung</span><p>Ich finde, wir müssen ihn schützen,</p></div>" +
          "<div class=\"sp-teil\"><span class=\"sp-chip grund\">Begründung</span><p>weil er sonst bald bedroht sein könnte. Außerdem ist er ein guter Helfer im Garten, denn er frisst Schnecken.</p></div>" +
          "<div class=\"sp-teil\"><span class=\"sp-chip tipp\">Tipp oder Frage</span><p>Vielleicht könnt ihr mit euren Eltern eine wilde Ecke mit Laub anlegen oder an heißen Tagen eine Schale mit Wasser hinstellen?</p></div>" },
      { art: "regelheft", id: "heft", kopf: "Checkliste: Mein informierender Text", html: "<ol><li><b>Mindmap:</b> Informationen aus Text und Grafik gesammelt</li><li><b>Überschrift:</b> passt zum Thema und macht neugierig</li><li><b>Einleitung:</b> spricht die Leser an und sagt, worum es geht</li><li><b>Hauptteil:</b> ein Absatz pro Ast der Mindmap, nur Tatsachen, kurze Sätze, schwierige Wörter erklärt</li><li><b>Schluss:</b> Zusammenfassung, Meinung mit Begründung, Tipp oder Frage</li><li><b>Zum Schluss:</b> Rechtschreibung prüfen</li></ol>" },
      { art: "merke", kopf: "Bereit für die Probe", html: "<p>Du hast jetzt alle vier Schritte geübt: <b>Mindmap</b> – <b>Überschrift und Einleitung</b> – <b>einfach schreiben</b> – <b>Meinung im Schluss</b>. In der Probe gehst du genauso vor. Nimm dir am Anfang Zeit für die Mindmap: Dann schreibt sich der Text fast von selbst.</p>" }
    ] }
  ],
  weiter: { href: "sach_11.html", titel: "Probentraining 5: Die ganze Probe üben", text: "Geschafft – du hast alle vier Schritte geübt. Jetzt kannst du die ganze Probe einmal mit einem anderen Text ausprobieren." }
});
