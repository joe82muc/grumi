/* Deutsch 7 · Sachtexte und Informationen · Probentraining „Einen informierenden Text schreiben“, Teil 2:
   Überschrift finden und Einleitung schreiben – für Leser der 4. Klasse (Auftrag vom 10.12.2026, siehe sach-07.js).
   Eigener Sachtext über den Feldhamster. Gleich offen für alle Klassen (offen: true in themen.js).
   LehrplanPLUS D7 2.1 (Informationen entnehmen), 3.1 (Schreibprozess planen, adressatengerecht), 3.2 (informierende Texte). */
D7Kit.seite({
  id: "sach-08",
  titel: "Probentraining: Überschrift und Einleitung",
  einleitung: "Stell dir vor: Die 4. Klassen deiner Schule machen ein Projekt über Tiere in Gefahr. Du schreibst für sie einen Text über den Feldhamster. Damit die Kinder ihn lesen wollen, brauchst du eine Überschrift, die neugierig macht, und eine Einleitung, die sie hineinzieht. Genau das übst du heute.",
  zeit: "etwa 20 Minuten",
  ziele: ["👀 Ich denke beim Schreiben an meine Leser.", "🏷️ Ich finde eine Überschrift, die passt und neugierig macht.", "🚪 Ich schreibe eine Einleitung, die zum Weiterlesen einlädt."],
  haupttext: "sach-feldhamster",
  glossar: {
    informierend: ["informierender Text", "Ein Text, der sachlich über ein Thema berichtet. Er erklärt Tatsachen, damit die Leser etwas Neues erfahren."],
    leser: ["Leser (Adressat)", "Die Personen, für die du schreibst – hier Kinder der 4. Klasse."],
    ueberschrift: ["Überschrift", "Der Titel über dem Text. Sie sagt, worum es geht, und macht neugierig."],
    einleitung: ["Einleitung", "Die ersten zwei bis vier Sätze. Sie wecken das Interesse und sagen, worum es im Text geht."],
    hauptteil: ["Hauptteil", "Der längste Teil des Textes: Hier stehen die Informationen, geordnet nach Unterthemen."],
    schaedling: ["Schädling", "Ein Tier, das Pflanzen oder Ernten kaputt macht. Früher hielt man den Feldhamster dafür."],
    aussterben: ["vom Aussterben bedroht", "Es gibt so wenige Tiere, dass es sie bald gar nicht mehr geben könnte."],
    backentaschen: ["Backentaschen", "Taschen in den Wangen. Darin trägt der Hamster sein Futter."],
    luzerne: ["Luzerne", "Eine Futterpflanze mit lila Blüten, ähnlich wie Klee."],
    gewerbegebiet: ["Gewerbegebiet", "Ein Gebiet mit Firmen, Lagerhallen und Geschäften."]
  },
  stationen: [
    { kurz: "Für wen?", ober: "Schritt 1: Aufgabe und Leser", titel: "Für wen schreibst du?", teile: [
      { art: "text", html: "<div class=\"sp-aufgabe\"><b class=\"kopf\">📝 Aufgabe in der Probe</b><p>Die 4. Klassen eurer Schule machen ein Projekt „Tiere in Gefahr“. Schreibe für sie einen <button class=\"term\" data-t=\"informierend\">informierenden Text</button> über den Feldhamster. Nutze dafür den Sachtext. Finde eine passende <button class=\"term\" data-t=\"ueberschrift\">Überschrift</button> und schreibe eine <button class=\"term\" data-t=\"einleitung\">Einleitung</button>, die neugierig macht.</p></div>" +
        "<ul class=\"sp-weg\" aria-label=\"Die vier Probentrainings\"><li>1 Mindmap</li><li class=\"an\">2 Überschrift und Einleitung</li><li>3 Einfach schreiben</li><li>4 Meinung im Schluss</li></ul>" +
        "<p>Lies zuerst den Sachtext. Über den Knopf <b>📖 Text</b> unten links findest du ihn später wieder.</p>" },
      { art: "lesetext", lesetext: "sach-feldhamster" },
      { art: "mc", id: "lesen", tag: "Ankreuzen", titel: "Hast du den Text verstanden?", fragen: [
        { q: "Warum findet der Feldhamster nach der Ernte so schwer Futter?", o: ["Die Felder sind kahl, weil das Getreide schnell mit großen Maschinen geerntet wird.", "Er hält dann schon Winterschlaf.", "Die Bauern füttern ihn nicht mehr."], a: 0, e: "So steht es in den Zeilen 19 bis 22: Nach der schnellen Ernte sind die Felder kahl." },
        { q: "Was ist am Feldhamster ungewöhnlich?", o: ["Er hat einen schwarzen Bauch.", "Er lebt in Rudeln.", "Er frisst nur Fleisch."], a: 0, e: "Rücken braun, Flecken weiß – und der Bauch schwarz. Das ist bei Tieren selten." }] },
      { art: "tf", id: "leser", tag: "Richtig oder falsch?", titel: "Was hilft Kindern der 4. Klasse beim Lesen?", lead: "Denk an deine <button class=\"term\" data-t=\"leser\">Leser</button>: Sie sind neun oder zehn Jahre alt.", aussagen: [
        ["Kurze Sätze mit einem Gedanken pro Satz", true],
        ["Schwierige Wörter erklären, zum Beispiel „Backentaschen“", true],
        ["Vergleiche mit Bekanntem: „so groß wie ein Meerschweinchen“", true],
        ["Möglichst viele Fachwörter, damit der Text klug klingt", false],
        ["Lange Sätze mit vielen Kommas", false],
        ["Die Leser auch einmal direkt ansprechen: „Hast du schon einmal …?“", true]],
        hilfen: ["Stell dir deine kleine Schwester, deinen kleinen Bruder oder ein Nachbarskind vor. Was würde ihnen beim Lesen helfen?"],
        loesung: "<p>Richtig sind kurze Sätze, erklärte Wörter, Vergleiche und die direkte Anrede. Fachwörter ohne Erklärung und lange Sätze machen den Text für Viertklässler schwer.</p>" }
    ] },
    { kurz: "Überschrift", ober: "Schritt 2: Eine Überschrift finden", titel: "Eine Überschrift, die neugierig macht", teile: [
      { art: "merke", kopf: "So findest du eine gute Überschrift", html: "<ul><li>Sie <b>passt zum Thema</b>: Man merkt sofort, dass es um den Feldhamster geht.</li><li>Sie ist <b>kurz</b> – meist reichen drei bis acht Wörter.</li><li>Sie <b>macht neugierig</b>. Das gelingt zum Beispiel mit</li></ul>" +
        "<p>🟣 einer <b>Frage</b>: „Wo ist der Feldhamster geblieben?“<br>🟢 einem <b>Ausruf</b>: „Kleiner Hamster in großer Gefahr!“<br>🟠 einem <b>Wortspiel</b>: „Wer hamstert hier?“<br>🔵 einer Überschrift mit <b>Unterzeile</b>: „Der Feldhamster – ein seltener Nachbar auf dem Acker“</p>" },
      { art: "mc", id: "wahl", tag: "Ankreuzen", titel: "Welche Überschrift ist am besten?", fragen: [
        { q: "Welche Überschrift passt am besten zu einem Text für Kinder der 4. Klasse?", o: ["Der Feldhamster", "Bestandsrückgang des Cricetus cricetus in Agrarlandschaften", "Der Feldhamster: Warum wird der kleine Vorratssammler so selten?", "Mein Lieblingstier"], a: 2, e: "Die Frage macht neugierig, und man weiß sofort, worum es geht. „Der Feldhamster“ allein passt auch, ist aber langweilig. Die Überschrift mit dem lateinischen Namen ist viel zu schwer, und „Mein Lieblingstier“ passt nicht – es geht nicht um deine Lieblingstiere." },
        { q: "Was ist an der Überschrift „Tiere“ schlecht?", o: ["Sie ist zu ungenau: Man erfährt nicht, dass es um den Feldhamster und seine Gefahren geht.", "Sie ist zu lang.", "Sie ist eine Frage."], a: 0, e: "Eine Überschrift soll das Thema genau treffen – „Tiere“ könnte über jeden Text stehen." }] },
      { art: "korrigieren", id: "ueberschrift", tag: "✨ KI korrigiert", titel: "Deine Überschriften", min: 6, zeilen: 2,
        auftrag: "<p>Schreibe <b>zwei Überschriften</b> für deinen Text über den Feldhamster – eine als <b>Frage</b>, eine als <b>Ausruf</b> oder <b>Wortspiel</b>. Schreibe jede in eine eigene Zeile. Welche gefällt dir besser?</p>",
        bausteine: [
          { name: "passt zum Thema", was: "Es geht um den Feldhamster.", ki: "jede Überschrift nennt den Feldhamster oder den Hamster oder ist eindeutig auf ihn bezogen" },
          { name: "macht neugierig", was: "Frage, Ausruf oder Wortspiel", ki: "mindestens eine Überschrift ist eine Frage, ein Ausruf oder ein Wortspiel und macht neugierig" },
          { name: "kurz und verständlich", was: "für Kinder der 4. Klasse", ki: "jede Überschrift hat höchstens etwa zwölf Wörter und keine schwierigen Fachwörter" }],
        starter: ["Wo …?", "Warum …?", "Kleiner … in großer …!", "Wer …?"],
        muster: "Wo ist der Feldhamster geblieben?\nKleiner Hamster in großer Gefahr!",
        hilfen: ["Schau in den Merkkasten: Frage, Ausruf, Wortspiel oder Unterzeile.", "Überlege: Was ist das Spannendste am Text? Dass der Hamster so selten geworden ist – und dass er seinen Wintervorrat in den Backen trägt.", "Bau eine Frage mit „Wo“, „Warum“ oder „Wer“ – und einen Ausruf mit einem Ausrufezeichen."],
        loesung: "<p>Zum Beispiel: <b>„Wo ist der Feldhamster geblieben?“</b> oder <b>„Kleiner Hamster in großer Gefahr!“</b> oder <b>„Hamstern für den Winter – aber wie lange noch?“</b></p>" }
    ] },
    { kurz: "Einleitung", ober: "Schritt 3: Die Einleitung schreiben", titel: "Eine Einleitung, die zum Weiterlesen einlädt", teile: [
      { art: "merke", kopf: "So schreibst du eine Einleitung", html: "<p>Die Einleitung hat <b>zwei bis vier Sätze</b>. Sie soll die Leser <b>neugierig machen</b> und sagen, <b>worum es geht</b>. Drei Tricks:</p>" +
        "<ol><li><b>Eine Frage an die Leser:</b> „Kennt ihr Hamster? Viele von euch haben vielleicht sogar einen zu Hause.“</li><li><b>Ein Vergleich mit etwas Bekanntem:</b> „Er sieht aus wie ein Hamster, ist aber so groß wie ein Meerschweinchen.“</li><li><b>Eine überraschende Information:</b> „Früher gab es so viele Feldhamster, dass die Bauern sie bekämpften. Heute sind sie fast verschwunden.“</li></ol>" +
        "<p>Nicht in die Einleitung gehören alle Einzelheiten und Zahlen – die kommen in den <button class=\"term\" data-t=\"hauptteil\">Hauptteil</button>. Deine Meinung schreibst du erst am Schluss.</p>" },
      { art: "mc", id: "einl", tag: "Ankreuzen", titel: "Welche Einleitung ist am besten?", fragen: [
        { q: "Welche Einleitung passt am besten für Kinder der 4. Klasse?", o: [
          "In meinem Text geht es um den Feldhamster. Viel Spaß beim Lesen!",
          "Kennt ihr Hamster? Viele von euch haben vielleicht sogar einen zu Hause. Aber wusstet ihr, dass auch wilde Hamster auf unseren Feldern leben? Leider sind sie sehr selten geworden. Hier erfahrt ihr, warum.",
          "Der Feldhamster wiegt bis zu 500 Gramm, lebt in einem bis zu zwei Meter tiefen Bau, sammelt Getreide, Samen und Erbsen und hält von Oktober bis März Winterschlaf."], a: 1,
          e: "„Kennt ihr Hamster? …“ spricht die Leser an, macht neugierig und sagt, worum es geht. „In meinem Text geht es um …“ verrät nur das Thema – langweilig. Die Aufzählung mit 500 Gramm und zwei Metern bringt schon alle Einzelheiten aus dem Hauptteil." }] },
      { art: "korrigieren", id: "einleitung", tag: "✨ KI korrigiert", titel: "Deine Einleitung", min: 25, zeilen: 5,
        auftrag: "<p>Schreibe jetzt die <b>Einleitung</b> für deinen Text über den Feldhamster: drei oder vier Sätze für Kinder der 4. Klasse. Nutze einen der drei Tricks aus dem Merkkasten.</p>",
        bausteine: [
          { name: "neugierig machen", was: "Frage, Vergleich oder überraschende Information", ki: "die Einleitung beginnt mit einer Frage an die Leser, einem Vergleich mit etwas Bekanntem oder einer überraschenden Information" },
          { name: "Thema nennen", was: "Feldhamster – und dass er selten oder bedroht ist", ki: "es wird klar, dass es um den Feldhamster geht und dass er selten geworden oder bedroht ist" },
          { name: "für die 4. Klasse", was: "kurze Sätze, einfache Wörter", ki: "überwiegend kurze Sätze, keine unerklärten Fachwörter; großzügig bewerten" },
          { name: "noch keine Einzelheiten", was: "Zahlen und Gründe kommen im Hauptteil", ki: "die Einleitung zählt nicht schon viele Einzelheiten aus dem Sachtext auf (höchstens ein oder zwei Fakten zum Neugierigmachen sind in Ordnung)" }],
        starter: ["Kennt ihr …?", "Hast du schon einmal …?", "Wusstet ihr, dass …?", "Früher …, heute …", "In diesem Text erfahrt ihr, …"],
        muster: "Kennt ihr Hamster? Vielleicht habt ihr sogar einen zu Hause im Käfig. Aber wusstet ihr, dass es auch wilde Hamster gibt, die auf unseren Feldern leben? Der Feldhamster ist heute sehr selten geworden. In diesem Text erfahrt ihr, wie er lebt und warum er in Gefahr ist.",
        hilfen: ["Beginne mit einer Frage an die Leser: „Kennt ihr …?“ oder „Hast du schon einmal …?“",
          "Sage im zweiten oder dritten Satz, worum es geht: um den Feldhamster, der heute sehr selten ist.",
          "Ende mit einem Satz, der zum Weiterlesen einlädt: „In diesem Text erfahrt ihr, …“"],
        loesung: "<p>Zum Beispiel: „Kennt ihr Hamster? Vielleicht habt ihr sogar einen zu Hause im Käfig. Aber wusstet ihr, dass es auch wilde Hamster gibt, die auf unseren Feldern leben? Der Feldhamster ist heute sehr selten geworden. In diesem Text erfahrt ihr, wie er lebt und warum er in Gefahr ist.“</p>" },
      { art: "zusammen", tag: "Dein Ergebnis", titel: "So beginnt dein Text", lead: "Hier stehen deine Überschriften und deine Einleitung zusammen. Lies sie halblaut vor: Würdest du als Kind der 4. Klasse weiterlesen wollen?",
        aus: ["ueberschrift", "einleitung"], leer: "Hier erscheinen deine Überschriften und deine Einleitung, sobald du sie oben geschrieben hast." },
      { art: "merke", kopf: "Checkliste für die Probe", html: "<ul><li>Passt meine Überschrift zum Thema und macht sie neugierig?</li><li>Spricht meine Einleitung die Leser an?</li><li>Wird klar, worum es im Text geht?</li><li>Habe ich die Einzelheiten für den Hauptteil aufgehoben?</li><li>Verstehen Kinder der 4. Klasse jeden Satz?</li></ul>" }
    ] }
  ],
  weiter: { href: "sach_09.html", titel: "Probentraining 3: Einfach schreiben für die 4. Klasse", text: "Super – dein Text hat einen starken Anfang. Im nächsten Probentraining lernst du, einen schweren Sachtext so umzuschreiben, dass Kinder der 4. Klasse ihn verstehen." }
});
