/* Deutsch 7 (7M und 7R): die sechs Themenbereiche, ihre Module und Proben an einer Stelle.
 * Genutzt von der Übersicht (index.html mit uebersicht.js), den Modulseiten (../NT/modul-basis.js mit d7-kit.js für
 * Erzählen, Sachtexte, Literatur; de-modul.js, app.js für Argumentieren; Grammatik/themen.js, Rechtschreibung/themen.js)
 * und der Verwaltung (nt7-verwaltung.js in proben-verwalten.html).
 * Aufbau und Logik wie 7M/NT/themen.js:
 *   Thema  = Themenbereich (Erzählen, Sachtexte, Argumentieren, Literatur und Medien, Grammatik, Rechtschreibung)
 *            proben = Nummern der Proben dieses Bereichs (1 bis 9). Jede Probe gibt es auf dem Server viermal:
 *                     d7-p<nr>-r-a, -r-b, -m-a, -m-b (R7/M7, Variante A und Nachschreiber-Variante B) – außer
 *                     Probe 9 „Einen Aufruf schreiben“ (seit 06.11.2026): nur M7, nur d7-p9-m-a, zählt doppelt;
 *                     Probe 10 „Einen informierenden Text schreiben“ (seit 17.12.2026): d7-p10-r-a und -m-a mit denselben
 *                     Aufgaben (R- und M-Schlüssel nach dem Zug des Kindes), keine Variante B; dazu d7-p10-m-c für M7
 *                     mit denselben Aufgaben und R-Schlüssel
 *            lp     = Lernbereiche des LehrplanPLUS, zu denen der Themenbereich gehört
 *   Modul  = eine Seite in diesem Ordner
 *            id    = Kennung in der Freischaltung; der Lernstand heißt „d7-<id>“
 *            key   = Speicherschlüssel des Fortschritts auf dem Gerät
 *            href  = Datei in 7M/Deutsch
 *            basis, plus = Zahl der Aufgaben (Grammatik und Rechtschreibung; Plus ist für R-Klassen freiwillig)
 *            extra = Kennung des Moduls, zu dem ein Extra-Modul gehört (kleine Wiederholung, z. B. „Präsens“ zu
 *                    „Zeitformen bis Futur II“). Extras hängen in der Übersicht unter ihrem Modul, zählen nicht zum
 *                    Lernfortschritt und werden nur einzeln freigeschaltet – „Alle freischalten“ öffnet sie nicht mit.
 *            extraFrage, extraText = Überschrift und Satz über den Extras eines Moduls
 *            teil  = bei einem Extra ohne eigene Seite (ohne href): Kennung des Teils der Modulseite, den der Schalter
 *                    freigibt (z. B. die Musterlösungen in arg_08.html, Baustein „loesungen“ in d7-kit.js)
 *
 * Freischalten: Die Lehrkraft schaltet je Klasse Themenbereiche oder einzelne Module frei (Verwaltung → Klasse →
 * Deutsch, Server /api/d7/freigabe). Ein Eintrag für das Modul geht vor dem Eintrag seines Themenbereichs; ohne
 * Eintrag ist ein Modul gesperrt. Das ist eine Lernsteuerung, kein Geheimnisschutz.
 *   offen: true  = Modul ist gleich für alle Klassen offen (seit 10.12.2026, die Probentrainings S7 bis S10). Eine
 *                  Sperre des Themenbereichs schließt es nicht; einzeln sperren kann die Lehrkraft es weiterhin.
 * Neues Modul: hier eintragen – dann steht es in Übersicht und Verwaltung.
 */
(function (global) {
  "use strict";

  var THEMEN = [
    {
      id: "erzaehlen", nr: "01", titel: "Erzählen und kreativ schreiben", kurz: "Erzählen", icon: "✏️", proben: [1],
      lp: "Schreiben (D7 3.2, 3.3) · Sprechen und Zuhören (D7 1.2)",
      text: "Von der ersten Idee bis zur fertigen Erzählung: planen, spannend aufbauen, lebendig schreiben und den eigenen Text überarbeiten – mit dem Schreibtrainer.",
      module: [
        { id: "erz-01", kz: "E1", titel: "Ideen finden und planen", href: "erz_01.html", key: "grumi-d7-erz-01-v1", tab: "Planen",
          text: "Woher kommen gute Ideen? Einfälle sammeln, mit W-Fragen ordnen und einen Schreibplan anlegen, bevor der erste Satz steht.",
          tags: ["Ideenstern", "Schreibplan", "🎧 Hörtext: Interview"] },
        { id: "erz-02", kz: "E2", titel: "Einleitung, Hauptteil, Schluss", href: "erz_02.html", key: "grumi-d7-erz-02-v1", tab: "Aufbau",
          text: "Wie eine Erzählung gebaut ist: Die Einleitung führt hin, der Hauptteil erzählt Schritt für Schritt, der Schluss rundet ab.",
          tags: ["Aufbau", "Erzählschritte ordnen", "✨ Schreibtrainer"] },
        { id: "erz-03", kz: "E3", titel: "Spannung und Höhepunkt", href: "erz_03.html", key: "grumi-d7-erz-03-v1", tab: "Aufbau",
          text: "Spannung aufbauen, verzögern und auf den Höhepunkt zusteuern – so bleibt deine Leserin bis zum Schluss dabei.",
          tags: ["Spannungskurve", "Höhepunkt ausgestalten", "✨ Schreibtrainer"] },
        { id: "erz-04", kz: "E4", titel: "Gefühle, Gedanken, wörtliche Rede", href: "erz_04.html", key: "grumi-d7-erz-04-v1", tab: "Sprache",
          text: "Figuren werden lebendig, wenn man erfährt, was sie fühlen, denken und sagen. Mit den Zeichen der wörtlichen Rede.",
          tags: ["Zeigen statt behaupten", "Redezeichen", "✨ Schreibtrainer"] },
        { id: "erz-05", kz: "E5", titel: "Lebendig schreiben", href: "erz_05.html", key: "grumi-d7-erz-05-v1", tab: "Sprache",
          text: "Abwechslungsreiche Satzanfänge, treffende Verben und passende Adjektive machen aus einem braven Text eine gute Erzählung.",
          tags: ["Satzanfänge", "Verben und Adjektive", "⚔️ Duell gegen die KI"] },
        { id: "erz-06", kz: "E6", titel: "Schreibwerkstatt: überarbeiten", href: "erz_06.html", key: "grumi-d7-erz-06-v1", tab: "Schreiben",
          text: "Einen Text mit der Checkliste prüfen, gezielt verbessern und eine eigene Erzählung schreiben. Die KI gibt Rückmeldung, du verbesserst selbst.",
          tags: ["Checkliste", "✨ Schreibtrainer", "👥 Tischduell"] }
      ]
    },
    {
      id: "sachtexte", nr: "02", titel: "Sachtexte und Informationen", kurz: "Sachtexte", icon: "🔎", proben: [2, 3, 10],
      lp: "Lesen – mit Texten und weiteren Medien umgehen (D7 2.1, 2.3) · Schreiben (D7 3.2)",
      text: "Texte gezielt lesen, Wichtiges finden, Aussagen mit Zeilenangaben belegen, zusammenfassen und Diagramme, Tabellen und Formulare verstehen.",
      module: [
        { id: "sach-01", kz: "S1", titel: "Sachtexte gezielt lesen", href: "sach_01.html", key: "grumi-d7-sach-01-v1", tab: "Lesen",
          text: "Erst überfliegen, dann genau lesen: Abschnitte erkennen, Überschriften finden, W-Fragen stellen und unbekannte Wörter aus dem Zusammenhang klären.",
          tags: ["Lesestrategie", "Textstellen antippen", "Zeilennummern"] },
        { id: "sach-02", kz: "S2", titel: "Das Wichtige finden", href: "sach_02.html", key: "grumi-d7-sach-02-v1", tab: "Lesen",
          text: "Schlüsselwörter markieren, Wichtiges von Einzelheiten trennen und die Kernaussage eines Textes in einem Satz sagen.",
          tags: ["Schlüsselwörter", "Kernaussage", "⚔️ Duell gegen die KI"] },
        { id: "sach-03", kz: "S3", titel: "Mit dem Text belegen", href: "sach_03.html", key: "grumi-d7-sach-03-v1", tab: "Belegen",
          text: "Aussagen mit Textstellen beweisen: die Stelle finden, die Zeilen angeben, kurz zitieren und das Zitat erklären.",
          tags: ["Zeilenangaben", "Zitate", "⚔️ Duell gegen die KI"] },
        { id: "sach-04", kz: "S4", titel: "Zusammenfassen", href: "sach_04.html", key: "grumi-d7-sach-04-v1", tab: "Schreiben",
          text: "Aus einem langen Text wird ein kurzer: Stichpunkte sammeln, ordnen und eine sachliche Zusammenfassung schreiben.",
          tags: ["Stichpunkte", "Zusammenfassung", "✨ Schreibtrainer"] },
        { id: "sach-05", kz: "S5", titel: "Diagramme, Tabellen, Formulare", href: "sach_05.html", key: "grumi-d7-sach-05-v1", tab: "Lesen",
          text: "Nicht jeder Text besteht aus Sätzen: Diagramme und Tabellen auswerten, Aussagen dazu formulieren und ein Formular richtig ausfüllen.",
          tags: ["Diagramm lesen", "Tabelle", "Formular ausfüllen"] },
        { id: "sach-06", kz: "S6", titel: "Texte vergleichen", href: "sach_06.html", key: "grumi-d7-sach-06-v1", tab: "Vergleichen",
          text: "Zwei Texte, ein Thema: Was will der Text – informieren oder auffordern? Texte vergleichen, eine Radionachricht verstehen.",
          tags: ["Absicht erkennen", "🎧 Hörtext: Nachricht", "👥 Tischduell"] },
        // Probentraining „Einen informierenden Text schreiben“ (Wunsch der Lehrkraft vom 10.12.2026): vier kleine Module
        // zur Probenvorbereitung mit eigenen Sachtexten (Igel, Feldhamster, Luchs) – gleich offen für alle Klassen
        { id: "sach-07", kz: "S7", titel: "Probentraining: Eine Mindmap erstellen", href: "sach_07.html", key: "grumi-d7-sach-07-v1", tab: "Probe üben", offen: true,
          text: "Sachtext und Grafik über den Igel lesen und die Informationen in einer Mindmap ordnen – mit Hilfen Schritt für Schritt.",
          tags: ["🧠 Mindmap mit Hilfen", "📊 Grafik lesen", "📓 Heft-Eintrag"] },
        { id: "sach-08", kz: "S8", titel: "Probentraining: Überschrift und Einleitung", href: "sach_08.html", key: "grumi-d7-sach-08-v1", tab: "Probe üben", offen: true,
          text: "Für Kinder der 4. Klasse über den Feldhamster schreiben: eine Überschrift, die neugierig macht, und eine Einleitung, die zum Weiterlesen einlädt.",
          tags: ["👀 für die 4. Klasse", "🏷️ Überschrift", "✨ KI korrigiert"] },
        { id: "sach-09", kz: "S9", titel: "Probentraining: Einfach schreiben für die 4. Klasse", href: "sach_09.html", key: "grumi-d7-sach-09-v1", tab: "Probe üben", offen: true,
          text: "Ein schwerer Sachtext über den Luchs wird leicht: kurze Sätze, schwierige Wörter erklären, Zahlen anschaulich machen – und der Inhalt bleibt richtig.",
          tags: ["✂️ Sätze zerlegen", "💬 Wörter erklären", "✨ KI korrigiert"] },
        { id: "sach-10", kz: "S10", titel: "Probentraining: Meine Meinung im Schluss", href: "sach_10.html", key: "grumi-d7-sach-10-v1", tab: "Probe üben", offen: true,
          text: "Tatsache oder Meinung? Einen Schluss mit Zusammenfassung, eigener Meinung, Begründung und Tipp für die 4. Klasse schreiben.",
          tags: ["⚖️ Tatsache oder Meinung", "💬 Ich finde …, weil …", "✨ KI korrigiert"] },
        // Seit 17.12.2026 (Wunsch der Lehrkraft: „modul wie die struktur dieser probe informierender text zum lernen. nur
        // anderer text“): die neun Aufgaben von Probe 10 in derselben Reihenfolge, mit Weißstorch-Text, Hilfen und KI
        { id: "sach-11", kz: "S11", titel: "Probentraining: Die ganze Probe üben", href: "sach_11.html", key: "grumi-d7-sach-11-v1", tab: "Probe üben", offen: true,
          text: "Die Probe „Einen informierenden Text schreiben“ einmal ganz üben – mit denselben Aufgaben, aber über den Weißstorch: Informationen entnehmen, Mindmap, Text für die 5. Klasse mit Meinung im Schluss.",
          tags: ["📝 wie in der Probe", "🧠 Mindmap", "✨ KI korrigiert"] }
      ]
    },
    {
      id: "argumentieren", nr: "03", titel: "Argumentieren und diskutieren", kurz: "Argumentieren", icon: "🗣️", proben: [4, 9],
      lp: "Sprechen und Zuhören (D7 1.2, 1.3) · Schreiben (D7 3.2)",
      text: "Meinungen begründen, auf andere eingehen, fair streiten und überzeugen – vom einzelnen Argument bis zur ganzen Diskussion.",
      module: [
        { id: "argumentationstrainer", kz: "A1", titel: "Argumentations-Führerschein", href: "argumentationstrainer.html", tab: "Grundkurs", grund: true, trainer: true,
          text: "In vier Stufen vom einzelnen Argument zur freien Argumentation: Argument bauen, zwei Seiten sehen, Argument-Duell und eigener Text. Ab zwei Sternen geht es weiter.",
          tags: ["8 Streitfragen", "✨ KI-Feedback", "Führerschein"] },
        { id: "argumente-formulieren", kz: "A2", titel: "Argumente formulieren", href: "argumente-formulieren.html", key: "grumi-de7-argumente-formulieren-v1", tab: "Sprache",
          text: "Radtour mit Übernachtung – ja oder nein? Pro und Kontra sortieren, Behauptung, Begründung und Beispiel markieren, mit Konjunktionen auf andere eingehen.",
          tags: ["Markieren", "✨ KI prüft Freitexte", "⚔️ Duell gegen die KI"] },
        { id: "angemessen-ausdruecken", kz: "A3", titel: "Sich angemessen ausdrücken", href: "angemessen-ausdruecken.html", key: "grumi-de7-angemessen-ausdruecken-v1", tab: "Sprache",
          text: "Kränkende Sätze erkennen und freundlicher sagen, unsachliche Stellen im Streitgespräch finden, Ich-Botschaften statt Du-Botschaften.",
          tags: ["Ich-Botschaften", "✨ KI prüft Freitexte", "🧯 Streit-Entschärfer-Duell"] },
        { id: "ueberzeugend-argumentieren", kz: "A4", titel: "Überzeugend argumentieren", href: "ueberzeugend-argumentieren.html", key: "grumi-de7-ueberzeugend-argumentieren-v1", tab: "Anwenden",
          text: "Tag ohne Technik oder Übernachtung im Schulhaus: Pro- und Kontra-Argumente notieren, Einwände entkräften, Text ausformulieren, Körpersprache, Feedback.",
          tags: ["Checkliste", "✨ KI prüft Freitexte", "⚔️ Duell gegen die KI"] },
        { id: "sachlich-diskutieren", kz: "A5", titel: "Sachlich diskutieren", href: "sachlich-diskutieren.html", key: "grumi-de7-sachlich-diskutieren-v1", tab: "Anwenden",
          text: "Wer entscheidet, was wir lesen? Diskussion vorbereiten, mit dem Beobachtungsbogen arbeiten, Diskussionsleitung, Diskussion mit KI-Mitschülern und Auswertung.",
          tags: ["Beobachtungsbogen", "✨ KI prüft Freitexte", "🗣️ KI-Diskussion"] },
        { id: "tisch-duell", kz: "A6", titel: "Tisch-Duell zu zweit", href: "tisch-duell.html", key: "grumi-de7-tisch-duell-v1", tab: "Partnerarbeit",
          text: "Zwei an einem Tisch, jeder am eigenen iPad: Einer ist dafür, einer dagegen. Ihr schickt euch abwechselnd Argumente – die KI prüft jeden Beitrag, bevor er beim Partner ankommt.",
          tags: ["👥 Zu zweit am Tisch", "✨ KI prüft jeden Beitrag", "⚔️ Pro gegen Kontra"] },
        // Steht vor „Stellungnahme und Leserbrief“ (Wunsch vom 12.10.2026); das Kürzel A8 ist das nächste freie
        { id: "arg-08", kz: "A8", titel: "Der Leserbrief – Schritt für Schritt", href: "arg_08.html", key: "grumi-d7-arg-08-v1", tab: "Schreiben",
          text: "Was ist ein Leserbrief? Erst der Eintrag für dein Regelheft, dann ein Beispiel – und dein eigener Brief in kleinen Schritten: Anrede, Argumente für deine Seite, Schluss.",
          tags: ["📓 Regelheft-Eintrag", "Behauptung · Begründung · Beispiel", "✨ KI korrigiert deinen Text"] },
        { id: "arg-07", kz: "A7", titel: "Stellungnahme und Leserbrief", href: "arg_07.html", key: "grumi-d7-arg-07-v1", tab: "Schreiben",
          text: "Schulhund – ja oder nein? Einen Leserbrief untersuchen, die Bausteine eines Arguments erkennen, einen Einwand entkräften und selbst Stellung nehmen.",
          tags: ["Bausteine eines Arguments", "Einwand entkräften", "✨ Schreibtrainer"] },
        // Leserbrief-Werkstatt (Wunsch vom 19.10.2026): eigenen Leserbrief zu den vier Arbeitsblättern selbst überarbeiten, die
        // KI prüft Schritt für Schritt. Steht am Ende, damit sich die Nummern der anderen Module nicht verschieben (Kürzel A10).
        { id: "arg-09", kz: "A10", titel: "Leserbrief-Werkstatt: Ich verbessere meinen Brief", href: "arg_09.html", key: "grumi-d7-arg-09-v1", tab: "Überarbeiten",
          text: "Dein Leserbrief zu einem der vier Arbeitsblätter ist fertig? Tippe ihn ab und verbessere ihn in fünf Schritten selbst: Aufbau, zwei Argumente, Verknüpfungen, Rechtschreibung.",
          tags: ["📄 Vier Arbeitsblätter", "✨ KI zeigt, was fehlt", "✏️ Du verbesserst selbst"] },
        // Einen Aufruf schreiben (Wunsch vom 19.10.2026, Ablauf wie im Deutschbuch, eigene Texte; Kürzel A11)
        { id: "arg-10", kz: "A11", titel: "Einen Aufruf schreiben", href: "arg_10.html", key: "grumi-d7-arg-10-v1", tab: "Schreiben",
          text: "Jeder Tropfen zählt! Einen Aufruf untersuchen, Ideen zum Papiersparen in einer Mindmap ordnen, Aufforderungssätze formulieren und einen eigenen Aufruf schreiben – mit Regelheft-Eintrag und Hausaufgabe.",
          tags: ["📓 Regelheft-Eintrag", "✨ KI-Rückmeldung und Tipps", "🏠 Hausaufgabe"] },
        // Probentraining zum Aufruf (Wunsch vom 27.10.2026 für die M7: Ablauf wie im Deutschbuch, eigener Artikel, Tabellen nach
        // den Lösungen der Lehrkraft, Tipps in Stufen und Musterlösungen; Kürzel A12)
        { id: "arg-11", kz: "A12", titel: "Probentraining: Ein Aufruf gegen Müll", href: "arg_11.html", key: "grumi-d7-arg-11-v1", tab: "Probe üben",
          text: "Für die M7: die Aufgabe verstehen, einen Internetartikel über Müll auswerten, Informationen in einer Tabelle ordnen und einen Aufruf für die Schülerzeitung schreiben – mit Tipps Schritt für Schritt und Musterlösungen.",
          tags: ["📋 Tabelle mit Musterlösung", "💡 Tipps Schritt für Schritt", "✨ Schreibtrainer"] },
        // Zusatz zu „Der Leserbrief – Schritt für Schritt“ ohne eigene Seite: zwei Musterlösungen (Dafür / Dagegen) in
        // arg_08.html, Station 3 – die Lehrkraft schaltet sie je Klasse einzeln frei (Wunsch vom 14.10.2026)
        { id: "arg-08-loesung", kz: "A9", extra: "arg-08", teil: "loesungen", titel: "Musterlösungen zum Leserbrief (Dafür / Dagegen)",
          text: "Zwei fertige Leserbriefe zum Schulhof am Nachmittag – einer dafür, einer dagegen." }
      ]
    },
    {
      id: "literatur", nr: "04", titel: "Literatur und Medien", kurz: "Literatur", icon: "📖", proben: [5],
      lp: "Lesen – mit Texten und weiteren Medien umgehen (D7 2.2, 2.4) · Sprechen und Zuhören (D7 1.1, 1.4)",
      text: "Geschichten und Gedichte verstehen, Figuren beschreiben, Deutungen am Text belegen, genau zuhören und Buch, Hörspiel und Film vergleichen.",
      module: [
        { id: "lit-01", kz: "L1", titel: "Erzähltexte und Kurzgeschichte", href: "lit_01.html", key: "grumi-d7-lit-01-v1", tab: "Lesen",
          text: "Wer erzählt hier, was passiert und wie endet es? Die Handlung einer kurzen Geschichte erfassen und die Merkmale einer Kurzgeschichte erkennen.",
          tags: ["Handlung", "Erzähler", "Merkmale"] },
        { id: "lit-02", kz: "L2", titel: "Figuren und ihre Beziehungen", href: "lit_02.html", key: "grumi-d7-lit-02-v1", tab: "Figuren",
          text: "Figuren beschreiben: Was tun sie, was sagen sie, was fühlen sie? Eigenschaften am Text belegen und Beziehungen zwischen Figuren erklären.",
          tags: ["Charakterisierung", "Textbelege", "⚔️ Duell gegen die KI"] },
        { id: "lit-03", kz: "L3", titel: "Gedichte", href: "lit_03.html", key: "grumi-d7-lit-03-v1", tab: "Lyrik",
          text: "Strophe, Vers und Reim, sprachliche Bilder und Stimmung: Gedichte untersuchen, vortragen und selbst weiterschreiben.",
          tags: ["Reim und Bild", "Vortragen", "👥 Tischduell"] },
        { id: "lit-04", kz: "L4", titel: "Zuhören: Hörtexte und Hörspiel", href: "lit_04.html", key: "grumi-d7-lit-04-v1", tab: "Zuhören",
          text: "Genau zuhören und Notizen machen: ein Gespräch, eine kurze Geschichte und eine Hörspielszene mit Geräuschen.",
          tags: ["🎧 Drei Hörtexte", "Notizen", "Hörspiel"] },
        { id: "lit-05", kz: "L5", titel: "Jugendbuch und szenisches Spiel", href: "lit_05.html", key: "grumi-d7-lit-05-v1", tab: "Buch",
          text: "Dein eigenes Jugendbuch untersuchen: Lesetagebuch, Figurenkarte, Brief an eine Figur – und aus einer Stelle eine Spielszene machen.",
          tags: ["Lesetagebuch", "Rollenkarte", "✨ Schreibtrainer"] },
        { id: "lit-06", kz: "L6", titel: "Film und Medien vergleichen", href: "lit_06.html", key: "grumi-d7-lit-06-v1", tab: "Medien",
          text: "Wie erzählt ein Film? Kamera, Ton und Schnitt verstehen, Buch, Hörspiel und Film vergleichen, erfunden und wirklich unterscheiden.",
          tags: ["Kamera-Einstellungen", "Medienvergleich", "Echt oder erfunden?"] }
      ]
    },
    {
      id: "grammatik", nr: "05", titel: "Grammatik und Sprache", kurz: "Grammatik", icon: "✍️", proben: [6, 7],
      lp: "Sprachgebrauch und Sprache untersuchen und reflektieren (D7 4.2)",
      text: "Sieben Themen nach dem Lehrplan: erst die Merkkästen lesen, dann üben. Basis für alle, Plus für den M-Zug – für R-Klassen freiwillig.",
      module: [
        { id: "gr-01", kz: "G1", titel: "Wortarten und Pronomen", href: "Grammatik/gr_01.html", key: "grumi-d7-gr-01", basis: 6, plus: 4,
          text: "Wortarten wiederholen, Demonstrativ- und Relativpronomen, Relativsätze bilden." },
        { id: "gr-02", kz: "G2", titel: "Zeitformen bis Futur II", href: "Grammatik/gr_02.html", key: "grumi-d7-gr-02", basis: 6, plus: 4,
          text: "Alle sechs Zeitformen bilden und bestimmen – neu: das Futur II.",
          extraFrage: "Du kennst dich noch nicht so gut mit Zeitformen aus?",
          extraText: "Dann wiederhole zuerst – jede Zeitform einzeln, mit kurzer Erklärung und vier Übungen." },
        { id: "gr-03", kz: "G3", titel: "Aktiv und Passiv", href: "Grammatik/gr_03.html", key: "grumi-d7-gr-03", basis: 6, plus: 4,
          text: "Wer handelt, was passiert? Das Passiv bilden und Sätze umformen.",
          extraFrage: "Training zur Probe 6",
          extraText: "Die Aufgaben der Probe „Grammatik I“ zum Trainieren – mit Tipps bei jeder Aufgabe." },
        { id: "gr-04", kz: "G4", titel: "Konjunktiv", href: "Grammatik/gr_04.html", key: "grumi-d7-gr-04", basis: 6, plus: 4,
          text: "Konjunktiv I für die indirekte Rede – im M-Zug auch Konjunktiv II." },
        { id: "gr-05", kz: "G5", titel: "Satzglieder und Kausaladverbiale", href: "Grammatik/gr_05.html", key: "grumi-d7-gr-05", basis: 6, plus: 3,
          text: "Umstellprobe, Satzglieder bestimmen, Adverbiale des Grundes, Satz-Detektiv." },
        { id: "gr-06", kz: "G6", titel: "Satzreihe und Satzgefüge", href: "Grammatik/gr_06.html", key: "grumi-d7-gr-06", basis: 6, plus: 3,
          text: "Haupt- und Nebensatz, Sätze verbinden, Kommas setzen." },
        { id: "gr-07", kz: "G7", titel: "Gliedsätze", href: "Grammatik/gr_07.html", key: "grumi-d7-gr-07", basis: 6, plus: 3,
          text: "Subjektsatz und Objektsatz – im M-Zug auch Adverbialsätze.",
          extraFrage: "Fit in Grammatik? Zeig es im Duell!",
          extraText: "Zusatz für alle sieben Themen: Fehler aufspüren, gegen die KI antreten und zu zweit am Tisch um Punkte spielen." },
        // Zusatz zur Grammatik: Duelle (einzeln freischaltbar, zählt nicht zum Lernfortschritt)
        { id: "gr-duell", kz: "G8", extra: "gr-07", kurz: "Duelle", titel: "Grammatik-Duelle", href: "gr_duell.html", key: "grumi-d7-gr-duell-v1",
          text: "Fehler finden, KI-Duell, Tischduell." },
        // Extra zu Modul 3: Training zur Probe 6 (M7) – Runde 1: genau die elf Aufgaben der M7-Probe „Grammatik I“ mit Tipps
        // (etwa 60 Minuten), Runde 2: dieselben elf Aufgabenarten mit neuen Sätzen (etwa 45 Minuten; Wünsche vom 13.10.2026).
        // Nur einzeln freischaltbar, nur für M-Klassen gedacht. Die Kennung gr-16 hat zwei Ziffern, damit die KI-Prüfung der
        // Grammatikseiten (Server: d7-gr-NN) sie annimmt.
        { id: "gr-16", kz: "G14", extra: "gr-03", kurz: "Training Probe 6", titel: "Training zur Probe 6: Grammatik I (M7)", href: "Grammatik/training_probe6.html", key: "grumi-d7-gr-16", basis: 11, plus: 11,
          text: "Runde 1: die elf Aufgaben der Probe. Runde 2: viele neue Sätze. Mit Tipps." },
        // Extra zu Modul 2: Zeitformen wiederholen (für 7M und 7R gleich, ohne Plus-Teil)
        { id: "zf-praesens", kz: "G9", extra: "gr-02", kurz: "Präsens", titel: "Präsens (Gegenwart)", href: "Grammatik/zf_praesens.html", key: "grumi-d7-zf-praesens", basis: 4,
          text: "Was jetzt passiert oder immer so ist." },
        { id: "zf-praeteritum", kz: "G10", extra: "gr-02", kurz: "Präteritum", titel: "Präteritum (1. Vergangenheit)", href: "Grammatik/zf_praeteritum.html", key: "grumi-d7-zf-praeteritum", basis: 4,
          text: "Schriftlich erzählen: Es war einmal …" },
        { id: "zf-perfekt", kz: "G11", extra: "gr-02", kurz: "Perfekt", titel: "Perfekt (2. Vergangenheit)", href: "Grammatik/zf_perfekt.html", key: "grumi-d7-zf-perfekt", basis: 4,
          text: "Mündlich erzählen: Ich habe … gespielt." },
        { id: "zf-plusquamperfekt", kz: "G12", extra: "gr-02", kurz: "Plusquamperfekt", titel: "Plusquamperfekt (Vorvergangenheit)", href: "Grammatik/zf_plusquamperfekt.html", key: "grumi-d7-zf-plusquamperfekt", basis: 4,
          text: "Was vorher schon passiert war." },
        { id: "zf-futur", kz: "G13", extra: "gr-02", kurz: "Futur I", titel: "Futur I (Zukunft)", href: "Grammatik/zf_futur.html", key: "grumi-d7-zf-futur", basis: 4,
          text: "Was noch kommen wird." }
      ]
    },
    {
      id: "rechtschreibung", nr: "06", titel: "Rechtschreibung und Sprachtraining", kurz: "Rechtschreibung", icon: "📝", proben: [8],
      lp: "Sprachgebrauch und Sprache untersuchen und reflektieren (D7 4.3)",
      text: "Sieben Themen mit Strategien, Regeln und vielen Übungen. Jede Karte zeigt dir ein kurzes Beispiel.",
      module: [
        { id: "rs-01", kz: "R1", titel: "Rechtschreibstrategien", href: "Rechtschreibung/rs_01.html", key: "grumi-d7-rs-01", basis: 6, plus: 3, icon: "🧭",
          bsp: "Hun<b>d</b> → Hun-<b>d</b>e · B<b>äu</b>me ← B<b>au</b>m" },
        { id: "rs-02", kz: "R2", titel: "Groß- und Kleinschreibung", href: "Rechtschreibung/rs_02.html", key: "grumi-d7-rs-02", basis: 6, plus: 3, icon: "🔠",
          bsp: "beim <b>S</b>chwimmen · etwas <b>N</b>eues · <b>a</b>bends" },
        { id: "rs-03", kz: "R3", titel: "Getrennt oder zusammen?", href: "Rechtschreibung/rs_03.html", key: "grumi-d7-rs-03", basis: 5, plus: 2, icon: "🔗",
          bsp: "<b>Rad fahren</b> · <b>mit</b>nehmen · <b>irgend</b>wo" },
        { id: "rs-04", kz: "R4", titel: "s-Laute und das/dass", href: "Rechtschreibung/rs_04.html", key: "grumi-d7-rs-04", basis: 6, plus: 3, icon: "🐍",
          bsp: "Ro<b>s</b>e · Wa<b>ss</b>er · Stra<b>ß</b>e · Ich hoffe, <b>dass</b> …" },
        { id: "rs-05", kz: "R5", titel: "Fremdwörter und Merkwörter", href: "Rechtschreibung/rs_05.html", key: "grumi-d7-rs-05", basis: 6, plus: 3, icon: "🌍",
          bsp: "<b>Th</b>eater · Phy<b>sik</b> · U<b>h</b>r · M<b>ee</b>r" },
        { id: "rs-06", kz: "R6", titel: "Kommasetzung", href: "Rechtschreibung/rs_06.html", key: "grumi-d7-rs-06", basis: 6, plus: 3, icon: "✒️",
          bsp: "Ich weiß<b>,</b> dass du recht hast." },
        { id: "rs-07", kz: "R7", titel: "Worttrennung", href: "Rechtschreibung/rs_07.html", key: "grumi-d7-rs-07", basis: 5, plus: 2, icon: "✂️",
          bsp: "Zu-<b>ck</b>er · Fens-ter · Was-ser" },
        // Individuelles Fehlertraining: zeigt, bei welcher Fehlerart ein Kind unsicher ist, und bietet dazu kurze Übungen an
        { id: "rs-fehler", kz: "R8", titel: "Mein Fehlertraining", href: "rs_fehler.html", key: "grumi-d7-rs-fehler-v1", icon: "🎯",
          bsp: "Wo passieren <b>deine</b> Fehler? Finde es heraus und übe genau das.",
          extraFrage: "Sicher in Rechtschreibung? Zeig es im Duell!",
          extraText: "Zusatz: Fehler aufspüren, gegen die KI antreten und zu zweit am Tisch um Punkte spielen." },
        { id: "rs-duell", kz: "R9", extra: "rs-fehler", kurz: "Duelle", titel: "Rechtschreib-Duelle", href: "rs_duell.html", key: "grumi-d7-rs-duell-v1",
          text: "Fehler finden, KI-Duell, Tischduell." }
      ]
    }
  ];

  var API = (global.location.hostname.slice(-12) === "onrender.com" ? "" : "https://englisch-9.onrender.com");
  var SPEICHER = "grumi-d7-freigabe~";
  var suche = "";
  try { suche = global.location.search || ""; } catch (_e) {}
  // Vorschau für Lehrkräfte (Link aus der Verwaltung): zeigt ein Modul, auch wenn es für die Klasse gesperrt ist
  var VORSCHAU = /[?&]vorschau=1/.test(suche);

  // Feste Kürzel der Module (kz, z. B. „E3“): Buchstabe des Themenbereichs + Nummer. Zu sehen sind sie nur in der
  // Verwaltung der Lehrkraft (Freischalten, Lernfortschritt, Proben) – in den Seiten der Kinder steht kein Kürzel.
  // Ein Kürzel bleibt für immer bei seinem Modul: Neue Module bekommen die nächste freie Nummer ihres Themenbereichs,
  // vergebene Kürzel werden nicht neu verteilt (auch nicht, wenn sich die Reihenfolge ändert).
  //
  // PROBE_INHALT: Proben, die nicht genau die Module ihres Themenbereichs abdecken. Fehlt eine Probe hier, enthält sie
  // alle Module des Themenbereichs, bei dem sie steht (ohne Extra-Module). So steht in der Verwaltung bei jeder Probe,
  // welche Module die Kinder dafür brauchen.
  var PROBE_INHALT = {
    2: ["sach-01", "sach-02", "sach-03"],
    3: ["sach-02", "sach-04", "sach-05"],
    5: ["lit-01", "lit-02"],
    6: ["gr-01", "gr-02", "gr-03"],
    7: ["gr-04", "gr-05", "gr-06", "gr-07"],
    8: ["rs-01", "rs-02", "rs-03", "rs-04", "rs-05", "rs-06"],
    // Probe 9 (M7): Einen Aufruf schreiben – Krötenzaun, Schritt für Schritt (A11 Aufruf, A12 Probentraining Aufruf)
    9: ["arg-10", "arg-11"],
    // Probe 10 (R7 und M7): Einen informierenden Text schreiben – Fledermäuse, für die 5. Klasse (Probentrainings S7 bis S11)
    10: ["sach-07", "sach-08", "sach-09", "sach-10", "sach-11"]
  };
  // testId: „d7-p3-m-a“ oder die Nummer der Probe
  function probeModule(testId) {
    var treffer = /^d7-p(\d+)-/.exec(String(testId || "")), nr = treffer ? Number(treffer[1]) : Number(testId), ids = PROBE_INHALT[nr], liste = [];
    THEMEN.forEach(function (t) {
      var dabei = (t.proben || []).indexOf(nr) >= 0;
      t.module.forEach(function (m) { if (ids ? ids.indexOf(m.id) >= 0 : dabei && !m.extra) liste.push(m); });
    });
    return liste;
  }

  function modulVon(id) {
    for (var i = 0; i < THEMEN.length; i++) for (var j = 0; j < THEMEN[i].module.length; j++) {
      if (THEMEN[i].module[j].id === id) return { modul: THEMEN[i].module[j], thema: THEMEN[i], nr: j + 1 };
    }
    return null;
  }

  // Ist das Modul für diesen Stand offen? stand: { themen, module } vom Server, null = niemand angemeldet
  function offen(modul, thema, stand) {
    if (VORSCHAU) return true;
    // Lehrercode: Der Server meldet „alles“ – dann ist jedes Modul offen, auch Extra-Module
    if (stand && stand.alles) return true;
    var s = stand || {}, m = (s.module || {})[modul.id], t = (s.themen || {})[thema.id];
    // Extra-Module folgen nicht dem Themenbereich: Sie sind nur offen, wenn die Lehrkraft sie einzeln freischaltet
    if (modul.extra) return m === true;
    if (m === true || m === false) return m;
    // Module mit offen: true sind gleich offen – nur ein Eintrag für das Modul selbst (oben) kann sie sperren
    if (modul.offen) return true;
    if (t === true || t === false) return t;
    return false;
  }

  function liesSpeicher(klasse) {
    try { return JSON.parse(global.localStorage.getItem(SPEICHER + klasse) || "null"); } catch (_e) { return null; }
  }
  // Stand der Klasse holen. cb(stand, quelle) kommt bis zu zweimal: sofort aus dem Speicher des Geräts
  // (quelle "speicher"), dann vom Server ("server"). Ohne Anmeldung: cb(null, "gast").
  // Antwortet der Server nicht, bleibt es beim Speicher; fehler(text) meldet das (z. B. „Server wacht auf“).
  var laufend = {};
  function freigabe(anmeldung, cb, fehler) {
    if (!anmeldung || !anmeldung.code) { cb(null, "gast"); return; }
    var alt = liesSpeicher(anmeldung.klasse);
    if (alt) cb(alt, "speicher");
    // Läuft für diesen Code schon eine Abfrage (z. B. Sperre der Seite und Hinweis auf Extra-Module), hängt sich die
    // zweite an: eine Anfrage an den Server, beide bekommen die Antwort
    var code = String(anmeldung.code);
    if (laufend[code]) { laufend[code].push([cb, fehler]); return; }
    var warten = laufend[code] = [];
    var cbAlle = function (stand, quelle) { cb(stand, quelle); warten.forEach(function (w) { w[0](stand, quelle); }); };
    var fehlerAlle = function (text, wachtAuf) { if (fehler) fehler(text, wachtAuf); warten.forEach(function (w) { if (w[1]) w[1](text, wachtAuf); }); };
    var ctl = global.AbortController ? new AbortController() : null;
    var zeit = setTimeout(function () { if (ctl) ctl.abort(); }, 75000);
    var langsam = setTimeout(function () { fehlerAlle("Der Server wacht gerade auf – das kann bis zu einer Minute dauern.", true); }, 6000);
    global.fetch(API + "/api/d7/freigabe", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: anmeldung.code }),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) { return r.json().then(function (d) { d.status = r.status; return d; }); }).then(function (d) {
      if (!d.ok) throw new Error(d.error || "Fehler " + d.status);
      var stand = { themen: d.themen || {}, module: d.module || {}, klasse: d.klasse, zeit: Date.now() };
      if (d.alles) stand.alles = true;
      try { global.localStorage.setItem(SPEICHER + d.klasse, JSON.stringify(stand)); } catch (_e) {}
      cbAlle(stand, "server");
    }).catch(function () {
      fehlerAlle(alt ? "" : "Der Server antwortet gerade nicht. Was freigeschaltet ist, lässt sich nicht prüfen.", false);
    }).then(function () { clearTimeout(zeit); clearTimeout(langsam); delete laufend[code]; });
  }

  /* ---------- Sperre auf einer Modulseite ----------
     Ist das Modul für die Klasse des Kindes nicht offen, verdeckt ein Hinweis den Inhalt. Erst gilt der zuletzt
     bekannte Stand des Geräts, dann der vom Server. Die Seite ruft D7.sperre(id, anmeldung, opt) auf – auch erneut,
     wenn sich die Anmeldung ändert. anmeldung: gültige Code-Anmeldung der Seite ({ code, klasse, zug }) oder null.
     opt: verstecken (CSS-Selektoren des Inhalts), vor (Element, vor dem der Hinweis steht), uebersicht und start
     (Links), anmelden (Funktion: öffnet die Code-Eingabe der Seite). */
  var lauf = 0;
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }
  function sperre(id, anmeldung, opt) {
    var doc = global.document, reg = modulVon(id);
    if (!reg || !doc.body) return;
    opt = opt || {};
    var nr = ++lauf;
    var stil = doc.getElementById("d7-sperre-stil");
    if (!stil) {
      stil = doc.createElement("style"); stil.id = "d7-sperre-stil";
      stil.textContent = (opt.verstecken || "main, .stations, .hero-cta").split(",").map(function (s) { return "body.d7-zu " + s.trim(); }).join(",") + "{display:none!important}" +
        ".d7-sperre{box-sizing:border-box;max-width:640px;margin:26px auto;padding:26px 22px;border:1px solid #ecc7cc;border-radius:20px;background:#fff;color:#2b2226;text-align:center;box-shadow:0 4px 18px rgba(60,20,30,.08);font-family:inherit}" +
        ".d7-sperre .big{font-size:3rem;line-height:1}.d7-sperre h2{margin:10px 0 6px;font-size:1.35rem}.d7-sperre p{margin:0 auto;max-width:46ch;color:#5f5257;line-height:1.5}" +
        ".d7-sperre nav{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:16px}" +
        ".d7-sperre nav a,.d7-sperre nav button{display:inline-block;padding:9px 16px;border:1.5px solid #ecc7cc;border-radius:999px;background:#fff;color:#8e2a37;font:700 .95rem inherit;font-family:inherit;text-decoration:none;cursor:pointer}" +
        ".d7-sperre nav button{background:#b23a48;border-color:#b23a48;color:#fff}" +
        ".d7-sperre-rand{padding:0 16px}" +
        ".d7-vorschau{background:#fff4dc;color:#7a5200;border-bottom:1px solid #f1d9a0;padding:8px 16px;font:700 .92rem system-ui,sans-serif;text-align:center}";
      doc.head.appendChild(stil);
    }
    if (VORSCHAU) {
      if (!doc.getElementById("d7Vorschau")) {
        var v = doc.createElement("div"); v.id = "d7Vorschau"; v.className = "d7-vorschau";
        v.textContent = "👁 Vorschau für Lehrkräfte – ob die Klasse dieses Modul sieht, steht in der Verwaltung.";
        doc.body.insertBefore(v, doc.body.firstChild);
      }
      return;
    }
    // art: "warten" (Stand wird geholt), "fehler" (Server antwortet nicht), sonst gesperrt
    function zeig(zu, text, art) {
      if (nr !== lauf) return;
      var box = doc.getElementById("d7Sperre");
      doc.body.classList.toggle("d7-zu", zu);
      if (!zu) { if (box) box.remove(); return; }
      if (!box) {
        box = doc.createElement("div"); box.id = "d7Sperre"; box.className = "d7-sperre-rand";
        var vor = opt.vor || doc.querySelector("main");
        if (vor && vor.parentNode) vor.parentNode.insertBefore(box, vor); else doc.body.appendChild(box);
      }
      box.innerHTML = '<div class="d7-sperre" role="status"><div class="big" aria-hidden="true">' + (art === "warten" ? "⏳" : art === "fehler" ? "📡" : "🔒") + "</div>" +
        "<h2>" + (art === "warten" ? "Einen Moment …" : art === "fehler" ? "Das lässt sich gerade nicht prüfen" : "„" + esc(reg.modul.titel) + "“ ist noch nicht freigeschaltet") + "</h2>" +
        "<p>" + esc(text) + "</p><nav>" +
        (art === "fehler" ? '<button type="button" data-d7="nochmal">↻ Noch einmal versuchen</button>' : "") +
        (!anmeldung && typeof opt.anmelden === "function" ? '<button type="button" data-d7="an">🔑 Mit Code anmelden</button>' : "") +
        '<a href="' + esc(opt.uebersicht || "index.html") + '">📚 Zur Übersicht Deutsch 7</a><a href="' + esc(opt.start || "../../index.html") + '">🏠 Startseite</a></nav></div>';
      var nochmal = box.querySelector('[data-d7="nochmal"]'), an = box.querySelector('[data-d7="an"]');
      if (nochmal) nochmal.addEventListener("click", function () { global.location.reload(); });
      if (an) an.addEventListener("click", function () { opt.anmelden(); });
    }
    if (!anmeldung || !anmeldung.code) {
      zeig(!offen(reg.modul, reg.thema, null), "Deine Lehrkraft schaltet die Module für deine Klasse frei. Melde dich mit deinem Code an, dann siehst du, was für dich offen ist.");
      return;
    }
    var bekannt = false;
    if (!reg.modul.offen) zeig(true, "Ich sehe nach, ob deine Lehrkraft das für deine Klasse freigeschaltet hat.", "warten");
    freigabe(anmeldung, function (stand) {
      bekannt = true;
      zeig(!offen(reg.modul, reg.thema, stand), "Deine Lehrkraft schaltet das frei, wenn ihr im Unterricht so weit seid. Frag sie, wenn du schon weiterlernen möchtest.");
    }, function (text, wachtAuf) {
      if (!bekannt && !reg.modul.offen) zeig(true, text || "Der Server antwortet gerade nicht. Versuche es gleich noch einmal.", wachtAuf ? "warten" : "fehler");
    });
  }

  // Für die Bausteine von NT 7 (../NT/modul-basis.js): Kennung des Moduls aus seinem Speicherschlüssel
  // („grumi-d7-erz-01-v1“ -> „erz-01“) und Zug des Kindes (M oder R)
  var PREFIX = "grumi-d7-";
  function idAusKey(key) { return String(key || "").replace(/^grumi-d7-/, "").replace(/-v\d+$/, ""); }
  // Zug des Kindes: aus der Anmeldung („7M“/„7R“), sonst aus dem Link der Übersicht (?zug=R) oder dem Tab
  function zug(anmeldung) {
    var z = anmeldung && /^7[MR]$/.test(String(anmeldung.zug || "")) ? anmeldung.zug.slice(1) : "";
    if (!z) { var m = /[?&]zug=([MR])\b/i.exec(suche); if (m) z = m[1].toUpperCase(); }
    try {
      if (z) global.sessionStorage.setItem("grumi-d7-zug", z);
      else z = global.sessionStorage.getItem("grumi-d7-zug") || "";
    } catch (_e) {}
    return z;
  }
  // Kennung einer Probe auf dem Server: Nummer, Zug (R oder M), Variante (A oder B)
  function probeId(nr, z, variante) { return "d7-p" + nr + "-" + String(z || "M").toLowerCase() + "-" + String(variante || "A").toLowerCase(); }

  // Extra-Module eines Moduls (in der Reihenfolge der Liste)
  function extrasVon(id) {
    var reg = modulVon(id);
    return reg ? reg.thema.module.filter(function (m) { return m.extra === id; }) : [];
  }

  global.D7 = {
    THEMEN: THEMEN, probeModule: probeModule, API: API, VORSCHAU: VORSCHAU, modulVon: modulVon, offen: offen, freigabe: freigabe, sperre: sperre, extrasVon: extrasVon,
    idAusKey: idAusKey, zug: zug, probeId: probeId,
    // Angaben für die Bausteine von NT 7 (Seiten mit ../NT/modul-basis.js)
    KURS: "d7", NR: 7, NAME: "Deutsch 7", PREFIX: PREFIX, WORT: "Modul", DAS: "das Modul", ES: "es",
    SPERRE: "Dieses Modul ist noch nicht freigeschaltet", ZURUECK: "📚 Zur Übersicht Deutsch 7",
    // Seit dem 12.10.2026 wie in NT 7: Kind und Lehrkraft können ein Modul neu beginnen (Knopf im Kasten „Dein Stand“
    // jeder Modulseite, in der Verwaltung „↺ zurücksetzen“). Der Server erlaubt es je Kurs (RESET_KURSE). Die
    // Verwaltung vermerkt, wenn das Kind das Modul vorher schon abgeschlossen hatte. Fehlversuche (VERSUCHE) zählt
    // Deutsch 7 nicht.
    RESET: true
  };
  // Seiten, die die NT-7-Bausteine nutzen, finden die Kursliste hier (nicht in der Verwaltung: dort stehen mehrere Listen)
  if (!global.GRUMI_KURS && !/proben-verwalten/.test(global.location.pathname)) global.GRUMI_KURS = global.D7;
})(window);
