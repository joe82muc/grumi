/* Deutsch 7 · Sachtexte und Informationen · Probentraining „Einen informierenden Text schreiben“, Teil 3:
   Einen schweren Sachtext für Kinder der 4. Klasse einfacher schreiben (Auftrag vom 10.12.2026, siehe sach-07.js).
   Eigener Text „Die Rückkehr des Luchses“ – absichtlich schwer geschrieben (lange Sätze, Fachwörter, Passiv).
   Gleich offen für alle Klassen (offen: true in themen.js). Der zweite Umschreib-Absatz ist M7-Aufgabe (für 7R freiwillig).
   LehrplanPLUS D7 2.1 (Informationen entnehmen), 3.1 (adressatengerecht schreiben), 3.2 (informierende Texte), 4.2 (Satzbau). */
D7Kit.seite({
  id: "sach-09",
  titel: "Probentraining: Einfach schreiben für die 4. Klasse",
  einleitung: "Manche Sachtexte sind für Erwachsene geschrieben: lange Sätze, viele Fachwörter. Kinder der 4. Klasse verstehen davon wenig. In der Probe sollst du so einen Text für sie umschreiben – einfacher, aber genauso richtig. Heute übst du das mit einem Text über den Luchs.",
  zeit: "etwa 20 Minuten",
  ziele: ["🔍 Ich erkenne, was einen Text schwer macht.", "✂️ Ich zerlege lange Sätze in kurze.", "💬 Ich ersetze oder erkläre schwierige Wörter – und der Inhalt bleibt richtig."],
  haupttext: "sach-luchs",
  glossar: {
    fachwort: ["Fachwort", "Ein Wort, das vor allem Fachleute benutzen, zum Beispiel „Revier“ oder „Population“."],
    passiv: ["Passiv", "Eine Satzform, bei der man oft nicht erfährt, wer etwas tut: „Der Luchs wurde ausgerottet.“ (Von wem?)"],
    aktiv: ["Aktiv", "Eine Satzform, die sagt, wer etwas tut: „Jäger töteten alle Luchse.“"],
    charakteristisch: ["charakteristisch", "typisch – daran erkennt man etwas sofort."],
    pinselohren: ["Pinselohren", "Schwarze Haarbüschel oben an den Ohren des Luchses. Sie sehen aus wie kleine Pinsel."],
    einzelgaenger: ["Einzelgänger", "Ein Tier, das allein lebt und nicht in einer Gruppe."],
    revier: ["Revier", "Das Gebiet, in dem ein Tier lebt und jagt."],
    ausrotten: ["ausrotten", "Alle Tiere einer Art in einem Gebiet töten, bis keines mehr übrig ist."],
    auswildern: ["auswildern", "Tiere in der Natur freilassen, damit sie dort wieder leben."],
    illegal: ["illegal", "verboten, gegen das Gesetz"],
    population: ["Population", "Alle Tiere einer Art, die in einem Gebiet zusammenleben."]
  },
  stationen: [
    { kurz: "Warum schwer?", ober: "Schritt 1: Aufgabe und Text", titel: "Was macht einen Text schwer?", teile: [
      { art: "text", html: "<div class=\"sp-aufgabe\"><b class=\"kopf\">📝 Aufgabe in der Probe</b><p>Die Klasse 4b möchte etwas über den Luchs erfahren. Den Text „Die Rückkehr des Luchses“ finden die Kinder aber viel zu schwer. Schreibe ihn so um, dass Kinder der 4. Klasse ihn verstehen. Der Inhalt muss dabei stimmen.</p></div>" +
        "<ul class=\"sp-weg\" aria-label=\"Die vier Probentrainings\"><li>1 Mindmap</li><li>2 Überschrift und Einleitung</li><li class=\"an\">3 Einfach schreiben</li><li>4 Meinung im Schluss</li></ul>" +
        "<p>Lies den Text. Achte darauf, an welchen Stellen du selbst stockst. Tippe Wörter an, die du nicht kennst.</p>" },
      { art: "lesetext", lesetext: "sach-luchs" },
      { art: "tf", id: "schwer", tag: "Richtig oder falsch?", titel: "Warum ist der Text für die 4. Klasse zu schwer?", lead: "Denk an <button class=\"term\" data-t=\"fachwort\">Fachwörter</button>, Satzlänge und Zahlen.", aussagen: [
        ["Er enthält viele Fachwörter wie „Einzelgänger“, „Revier“ oder „Population“.", true],
        ["Viele Sätze sind sehr lang und haben Nebensätze.", true],
        ["„100 Quadratkilometer“ kann sich ein Kind kaum vorstellen.", true],
        ["Manche Sätze verraten nicht, wer etwas tut: „Der Luchs wurde ausgerottet.“", true],
        ["Der Text ist schwer, weil die Informationen falsch sind.", false],
        ["Der Text ist schwer, weil er keine Absätze hat.", false]],
        hilfen: ["Lies Zeile 14 bis 18 noch einmal: Wie viele Wörter hat der Satz, der mit „Erst nachdem …“ beginnt?"],
        loesung: "<p>Richtig sind die ersten vier Aussagen. Die Informationen stimmen, und Absätze hat der Text auch. Schwer machen ihn die Fachwörter, die langen Sätze, die großen Zahlen und das <button class=\"term\" data-t=\"passiv\">Passiv</button>.</p>" },
      { art: "merke", kopf: "Fünf Regeln: So schreibst du für die 4. Klasse", html: "<ol><li><b>Kurze Sätze:</b> ein Gedanke pro Satz.</li><li><b>Schwierige Wörter ersetzen oder erklären:</b> „Einzelgänger“ → „Luchse leben allein.“</li><li><b>Zahlen anschaulich machen:</b> 100 Quadratkilometer → „größer als 10 000 Fußballfelder“.</li><li><b>Sagen, wer etwas tut</b> (<button class=\"term\" data-t=\"aktiv\">Aktiv</button> statt Passiv): „Jäger töteten alle Luchse.“</li><li><b>Der Inhalt bleibt richtig:</b> Nichts Wichtiges weglassen, nichts dazuerfinden.</li></ol>" +
        "<div class=\"sp-paar\"><div class=\"schwer\"><b>schwer</b><p>Mit einer Schulterhöhe von rund 60 Zentimetern und einem Gewicht von etwa 20 Kilogramm erreicht ein ausgewachsenes Männchen die Größe eines mittelgroßen Hundes.</p></div>" +
        "<div class=\"leicht\"><b>leicht</b><p>Ein erwachsenes Luchs-Männchen ist ungefähr so groß wie ein mittelgroßer Hund. Es wiegt etwa 20 Kilogramm. Das ist so viel wie ein sechsjähriges Kind.</p></div></div>" }
    ] },
    { kurz: "Wörter und Sätze", ober: "Schritt 2: Wörter erklären, Sätze zerlegen", titel: "Aus schwer wird leicht", teile: [
      { art: "paare", id: "woerter", tag: "Zuordnen", titel: "Was heißt das in einfachen Worten?", lead: "Links stehen schwierige Wörter aus dem Text, rechts einfache Erklärungen. Tippe erst links, dann rechts.", paare: [
        ["Pinselohren", "schwarze Haarbüschel oben an den Ohren"],
        ["Einzelgänger", "lebt allein, nicht in einer Gruppe"],
        ["Revier", "das Gebiet, in dem ein Tier lebt und jagt"],
        ["dämmerungsaktiv", "wird am Abend munter, wenn es dunkel wird"],
        ["ausgerottet", "alle Tiere wurden getötet, keines blieb übrig"],
        ["auswildern", "Tiere in der Natur freilassen"],
        ["illegal", "verboten"]],
        hilfen: ["Schau im Text nach, in welchem Satz das Wort steht. Oft hilft der Satz drumherum."] },
      { art: "mc", id: "satz", tag: "Ankreuzen", titel: "Welche Umschreibung ist am besten?", fragen: [
        { q: "Zeile 8 bis 10: „Luchse sind dämmerungs- und nachtaktive Einzelgänger, die ausgedehnte Reviere von oft mehr als 100 Quadratkilometern beanspruchen.“ – Welche Fassung ist für die 4. Klasse am besten?", o: [
          "Luchse sind dämmerungsaktive Einzelgänger mit ausgedehnten Revieren.",
          "Luchse leben allein. Sie werden am Abend munter und jagen in der Nacht. Jeder Luchs braucht ein riesiges Gebiet – größer als 10 000 Fußballfelder.",
          "Luchse leben in großen Rudeln. Sie jagen gemeinsam am Tag."], a: 1,
          e: "Die Fassung mit den Fußballfeldern hat kurze Sätze, keine Fachwörter und einen Vergleich für die große Zahl. „… dämmerungsaktive Einzelgänger …“ ist kürzer, aber genauso schwer. Die Fassung mit den Rudeln ist einfach – aber falsch." },
        { q: "Zeile 14 bis 15: „Im 19. Jahrhundert wurde der Luchs in Deutschland durch intensive Bejagung ausgerottet.“ – Welcher Satz sagt, wer etwas tut?", o: [
          "Der Luchs wurde vor langer Zeit ausgerottet.",
          "Vor mehr als 150 Jahren haben Jäger in Deutschland alle Luchse getötet.",
          "Der Luchs ist in Deutschland einfach verschwunden."], a: 1,
          e: "Nur der Satz mit den Jägern nennt, wer es getan hat. „Einfach verschwunden“ klingt so, als wäre der Luchs von selbst weggegangen – das stimmt nicht." }] },
      { art: "korrigieren", id: "zerlegen", tag: "✨ KI korrigiert", titel: "Zerlege den langen Satz", min: 15, zeilen: 4,
        auftrag: "<p>Zeile 15 bis 18: <i>„Erst nachdem in den 1980er-Jahren im benachbarten Böhmerwald in Tschechien Tiere ausgewildert worden waren, wanderten einzelne Luchse in den Bayerischen Wald ein.“</i></p><p>Schreibe daraus <b>drei oder vier kurze Sätze</b> für Kinder der 4. Klasse.</p>",
        bausteine: [
          { name: "kurze Sätze", was: "ein Gedanke pro Satz", ki: "mindestens drei Sätze, jeder mit höchstens etwa zwölf Wörtern" },
          { name: "einfache Wörter", was: "„ausgewildert“ und „benachbart“ ersetzt oder erklärt", ki: "statt „ausgewildert“ steht freigelassen oder eine Erklärung; „benachbart“ ist ersetzt oder erklärt (z. B. liegt gleich neben dem Bayerischen Wald)" },
          { name: "Inhalt stimmt", was: "1980er-Jahre, Böhmerwald in Tschechien, dann Bayerischer Wald", ki: "die Reihenfolge stimmt: zuerst wurden in den 1980er-Jahren im Böhmerwald in Tschechien Luchse freigelassen, danach kamen einige in den Bayerischen Wald; nichts Falsches dazuerfunden" }],
        starter: ["In den 1980er-Jahren …", "Der Böhmerwald liegt …", "Bald …", "Danach …"],
        muster: "In den 1980er-Jahren ließen Menschen im Böhmerwald in Tschechien Luchse frei. Der Böhmerwald liegt gleich neben dem Bayerischen Wald. Bald wanderten einige Luchse zu uns nach Bayern.",
        hilfen: ["Frage dich: Was passierte zuerst? Was passierte danach? Schreibe für jedes Ereignis einen eigenen Satz.",
          "„auswildern“ heißt „in der Natur freilassen“. „benachbart“ heißt: Der Böhmerwald liegt gleich neben dem Bayerischen Wald.",
          "Satz 1: Wann und wo wurden Luchse freigelassen? Satz 2: Wo liegt der Böhmerwald? Satz 3: Wohin wanderten die Luchse dann?"],
        loesung: "<p>Zum Beispiel: „In den 1980er-Jahren ließen Menschen im Böhmerwald in Tschechien Luchse frei. Der Böhmerwald liegt gleich neben dem Bayerischen Wald. Bald wanderten einige Luchse zu uns nach Bayern.“</p>" }
    ] },
    { kurz: "Umschreiben", ober: "Schritt 3: Ganze Absätze umschreiben", titel: "Jetzt schreibst du für die 4. Klasse", teile: [
      { art: "korrigieren", id: "absatz1", tag: "✨ KI korrigiert", titel: "Absatz 1: So sieht der Luchs aus", min: 35, zeilen: 6,
        auftrag: "<p>Schreibe den <b>ersten Absatz</b> (Zeile 1 bis 7) für Kinder der 4. Klasse um. Denk an die fünf Regeln: kurze Sätze, schwierige Wörter erklären, Größe anschaulich machen – und nichts weglassen.</p>",
        bausteine: [
          { name: "kurze Sätze", was: "ein Gedanke pro Satz", ki: "überwiegend kurze Sätze mit höchstens etwa zwölf bis fünfzehn Wörtern" },
          { name: "schwierige Wörter erklärt", was: "Pinselohren, Backenbart, charakteristisch", ki: "Pinselohren und Backenbart sind erklärt oder mit einfachen Worten beschrieben; „charakteristisch“ ist ersetzt (z. B. typisch, man erkennt ihn an)" },
          { name: "Größe anschaulich", was: "Vergleich mit etwas Bekanntem", ki: "Größe oder Gewicht werden mit etwas Bekanntem verglichen (z. B. mittelgroßer Hund); großzügig bewerten" },
          { name: "Inhalt vollständig und richtig", was: "größte Wildkatze Europas, Ohren, Bart, kurzer Schwanz, Größe, Gewicht", ki: "die wichtigsten Angaben stimmen und fehlen nicht: größte Wildkatze Europas, Pinselohren, Backenbart, kurzer Schwanz mit schwarzer Spitze, Größe etwa wie ein mittelgroßer Hund, etwa 20 kg; ein fehlendes Detail ist in Ordnung, nichts Falsches dazuerfunden" }],
        starter: ["Der Luchs ist …", "Man erkennt ihn an …", "Das sind …", "Ein erwachsenes Männchen ist so groß wie …", "Es wiegt …"],
        muster: "Der Luchs ist die größte Wildkatze in Europa. Man erkennt ihn gut an seinen Ohren: Oben an den Spitzen hat er schwarze Haarbüschel. Sie sehen aus wie kleine Pinsel. Deshalb heißen sie Pinselohren. An den Wangen wächst ihm langes Fell wie ein Bart. Sein Schwanz ist kurz und hat eine schwarze Spitze. Ein erwachsenes Männchen ist ungefähr so groß wie ein mittelgroßer Hund. Es wiegt etwa 20 Kilogramm – so viel wie ein sechsjähriges Kind.",
        hilfen: ["Mach aus dem langen zweiten Satz (Zeile 2 bis 4) drei kurze: einen für die Ohren, einen für den Bart, einen für den Schwanz.",
          "Erkläre Pinselohren so: „Oben an den Ohren hat er schwarze Haarbüschel. Sie sehen aus wie kleine Pinsel.“",
          "Der letzte Satz (Zeile 4 bis 7) wird zu zwei Sätzen: „Ein erwachsenes Männchen ist so groß wie … Es wiegt …“"],
        loesung: "<p>Zum Beispiel: „Der Luchs ist die größte Wildkatze in Europa. Man erkennt ihn gut an seinen Ohren: Oben an den Spitzen hat er schwarze Haarbüschel. Sie sehen aus wie kleine Pinsel. Deshalb heißen sie Pinselohren. An den Wangen wächst ihm langes Fell wie ein Bart. Sein Schwanz ist kurz und hat eine schwarze Spitze. Ein erwachsenes Männchen ist ungefähr so groß wie ein mittelgroßer Hund. Es wiegt etwa 20 Kilogramm – so viel wie ein sechsjähriges Kind.“</p>" },
      { art: "korrigieren", id: "absatz4", m7: true, tag: "✨ KI korrigiert", titel: "Absatz 4: Warum der Luchs in Gefahr ist", min: 30, zeilen: 6,
        auftrag: "<p>Schreibe auch den <b>letzten Absatz</b> (Zeile 20 bis 25) für Kinder der 4. Klasse um. Schwierig sind hier „Bestand“, „illegale Tötungen“, „Siedlungen“ und der letzte Teilsatz.</p>",
        bausteine: [
          { name: "kurze Sätze", was: "ein Gedanke pro Satz", ki: "überwiegend kurze Sätze mit höchstens etwa zwölf bis fünfzehn Wörtern" },
          { name: "schwierige Wörter ersetzt", was: "Bestand, illegal, Siedlungen, genetischer Austausch, Populationen", ki: "die Fachwörter sind durch einfache Wörter ersetzt oder erklärt; „genetischer Austausch zwischen den Populationen“ ist sinngemäß einfach ausgedrückt (z. B. Luchse aus verschiedenen Gebieten treffen sich kaum und bekommen keine gemeinsamen Jungen)" },
          { name: "Inhalt vollständig und richtig", was: "wenige Luchse, stark gefährdet, Straßenverkehr, verbotene Tötung, Autobahnen und Städte im Weg", ki: "es gibt nur wenige Luchse in Deutschland, sie sind stark gefährdet, Gefahren sind Straßenverkehr und illegale Tötungen, Autobahnen und Siedlungen behindern die Ausbreitung; nichts Falsches dazuerfunden" }],
        starter: ["Trotzdem gibt es …", "Viele Luchse sterben …", "Manche Luchse werden …", "Außerdem …", "Darum …"],
        muster: "Trotzdem gibt es in Deutschland nur sehr wenige Luchse. Sie sind stark gefährdet. Viele Luchse werden von Autos überfahren. Manche Menschen töten Luchse, obwohl das verboten ist. Außerdem sind Autobahnen und Städte im Weg. Darum treffen sich Luchse aus verschiedenen Gebieten nur selten und bekommen kaum gemeinsame Junge.",
        hilfen: ["„Bestand“ heißt: wie viele Luchse es gibt. „illegal“ heißt: verboten. „Siedlungen“ sind Dörfer und Städte.",
          "Der letzte Teilsatz bedeutet: Luchse aus verschiedenen Gebieten können sich kaum treffen und bekommen deshalb keine gemeinsamen Jungen."],
        loesung: "<p>Zum Beispiel: „Trotzdem gibt es in Deutschland nur sehr wenige Luchse. Sie sind stark gefährdet. Viele Luchse werden von Autos überfahren. Manche Menschen töten Luchse, obwohl das verboten ist. Außerdem sind Autobahnen und Städte im Weg. Darum treffen sich Luchse aus verschiedenen Gebieten nur selten und bekommen kaum gemeinsame Junge.“</p>" },
      { art: "merke", kopf: "Checkliste für die Probe", html: "<ul><li>Sind meine Sätze kurz – ein Gedanke pro Satz?</li><li>Habe ich schwierige Wörter ersetzt oder erklärt?</li><li>Habe ich große Zahlen mit etwas Bekanntem verglichen?</li><li>Erfährt man, wer etwas tut?</li><li>Stimmt der Inhalt noch? Nichts Wichtiges weggelassen, nichts dazuerfunden?</li></ul>" }
    ] }
  ],
  weiter: { href: "sach_10.html", titel: "Probentraining 4: Meine Meinung im Schluss", text: "Klasse – du kannst schwere Texte für jüngere Kinder verständlich machen. Im letzten Probentraining schreibst du einen Schluss mit deiner eigenen Meinung." }
});
