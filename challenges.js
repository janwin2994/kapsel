/*
  DEINE CHALLENGES
  ================
  Hier kannst du Challenges ändern, löschen oder ergänzen.

  Neue Challenge: einen Block von { bis }, kopieren und anpassen.

    titel        kurzer Name (jeder Name nur einmal)
    aufwaermen   kurzer Hinweis zum Aufwärmen, Zeile weglassen wenn nicht nötig
    uebungen     eine Zeile pro Übung
    ablauf       Runden, Pausen und Hinweise
    timer        Zeiten in Sekunden. Ohne diese Zeile zählt die Gesamtzeit herunter.
                   uebung      [30, 60] = eine Zeit pro Zeile in "uebungen",
                               60 = gleiche Zeit für alle
                   pause       Pause nach jeder Übung, falls sie nicht als Zeile dasteht
                   runden      ohne diese Angabe läuft es, bis die Zeit um ist
                   aufwaermen  Zeit für das Aufwärmen
                 Mengen nach Fitness gehen auch hier: "{20|30|40}"
    zeit         5, 10 oder 20
    stufe        1 = leicht, 2 = mittel, 3 = fordernd
    ort          ["drinnen"], ["draussen"] oder ["drinnen", "draussen"]
                 Nur ["draussen"] zeigt auf dem Zettel den Zusatz "draußen"
    ausruestung  [] = nichts nötig, sonst zum Beispiel ["matte"]
                 Möglich: "matte", "springseil", "hanteln", "band", "ball", "stange"
                 Stehen mehrere drin, werden alle gebraucht.

  Mengen nach Fitness: {6|10|15} Kniebeugen
    6 = fängt gerade an, 10 = ab und zu aktiv, 15 = regelmäßig im Training.
    Es müssen immer genau drei Werte sein. Ohne Klammern gilt der Text für alle.

  Achte auf die Kommas am Zeilenende und auf die geraden "Anführungszeichen".
*/
const CHALLENGES = [

  // ---------- 5 Minuten, ohne Ausrüstung ----------
  {
    titel: "Kniebeugen-Leiter",
    uebungen: [
      "2 Kniebeugen, dann 4, dann 6 …",
    ],
    ablauf: "Zwischen den Stufen {5|3|2} tiefe Atemzüge. Wie weit kommst du in 5 Minuten?",
    zeit: 5, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Hampelmann-Minuten",
    aufwaermen: "1 Minute Fußgelenke und Schultern kreisen",
    uebungen: [
      "{20|30|40} Sekunden Hampelmänner",
      "{40|30|20} Sekunden locker gehen",
    ],
    ablauf: "4 Runden.",
    timer: { aufwaermen: 60, runden: 4, uebung: ["{20|30|40}", "{40|30|20}"] },
    zeit: 5, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Wandsitz",
    uebungen: [
      "{20|30|45} Sekunden Wandsitz",
      "{40|30|15} Sekunden Pause",
    ],
    ablauf: "5 Runden. Rücken an die Wand, Knie höchstens im rechten Winkel.",
    timer: { runden: 5, uebung: ["{20|30|45}", "{40|30|15}"] },
    zeit: 5, stufe: 2, ort: ["drinnen"], ausruestung: [],
  },
  {
    titel: "Liegestütze am Tisch",
    uebungen: [
      "{5|8|12} Liegestütze an der Tischkante",
    ],
    ablauf: "Jede volle Minute neu starten, 5 Runden. Der Tisch muss fest stehen.",
    timer: { runden: 5, uebung: [60] },
    zeit: 5, stufe: 1, ort: ["drinnen"], ausruestung: [],
  },
  {
    titel: "Plank am Tisch",
    uebungen: [
      "{15|25|40} Sekunden Unterarmstütz an der Tischkante",
      "{45|35|20} Sekunden Pause",
    ],
    ablauf: "5 Runden. Körper gerade, Bauch fest. Der Tisch muss fest stehen.",
    timer: { runden: 5, uebung: ["{15|25|40}", "{45|35|20}"] },
    zeit: 5, stufe: 1, ort: ["drinnen"], ausruestung: [],
  },
  {
    titel: "Bergsteiger",
    uebungen: [
      "{20|30|40} Sekunden Bergsteiger",
      "{40|30|20} Sekunden Pause",
    ],
    ablauf: "5 Runden. Hände unter die Schultern, Knie abwechselnd zur Brust ziehen.",
    timer: { runden: 5, uebung: ["{20|30|40}", "{40|30|20}"] },
    zeit: 5, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Dips an der Bank",
    uebungen: [
      "{5|8|12} Dips an Bank oder Stuhl",
    ],
    ablauf: "Jede volle Minute neu starten, 5 Runden. Nur so tief, wie es den Schultern guttut. Bank oder Stuhl müssen fest stehen.",
    timer: { runden: 5, uebung: [60] },
    zeit: 5, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Einbein-Balance",
    uebungen: [
      "30 Sekunden links",
      "30 Sekunden rechts",
    ],
    ablauf: "5 Runden. {Halt dich fest, wenn du wackelst|Kreuz die Arme vor der Brust|Schließ die Augen, mit einer Wand in Reichweite}.",
    timer: { runden: 5, uebung: [30, 30] },
    zeit: 5, stufe: 1, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Schreibtisch-Pause",
    uebungen: [
      "Aufstehen und lang strecken",
      "Schultern kreisen",
      "Oberkörper drehen",
      "Handgelenke dehnen",
      "Fersen heben und senken",
    ],
    ablauf: "Je 1 Minute.",
    timer: { runden: 1, uebung: 60 },
    zeit: 5, stufe: 1, ort: ["drinnen"], ausruestung: [],
  },
  {
    titel: "Hüfte öffnen",
    uebungen: [
      "1 Minute Hüfte kreisen",
      "1 Minute tiefer Ausfallschritt links",
      "1 Minute tiefer Ausfallschritt rechts",
      "2 Minuten tiefe Hocke",
    ],
    ablauf: "Halt dich in der Hocke gern irgendwo fest.",
    timer: { runden: 1, uebung: [60, 60, 60, 120] },
    zeit: 5, stufe: 1, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Nacken und Schultern",
    uebungen: [
      "Schultern kreisen",
      "Kopf sanft nach links neigen",
      "Kopf sanft nach rechts neigen",
      "Brust am Türrahmen dehnen",
      "Arme ausschütteln",
    ],
    ablauf: "Je 1 Minute. Nur sanft, ohne am Kopf zu ziehen.",
    timer: { runden: 1, uebung: 60 },
    zeit: 5, stufe: 1, ort: ["drinnen"], ausruestung: [],
  },
  {
    titel: "Laternen-Sprint",
    aufwaermen: "2 Minuten locker traben",
    uebungen: [
      "{20|30|40} Meter schnell laufen",
      "Locker zurückgehen",
    ],
    ablauf: "3 Minuten im Wechsel. Werde von Lauf zu Lauf schneller.",
    timer: { aufwaermen: 120 },
    zeit: 5, stufe: 3, ort: ["draussen"], ausruestung: [],
  },
  {
    titel: "Bank-Aufstieg",
    uebungen: [
      "1 Minute Aufstiege, links zuerst",
      "1 Minute Aufstiege, rechts zuerst",
    ],
    ablauf: "5 Minuten im Wechsel, {ganz ruhig|gleichmäßig|zügig}. Bank oder Stufe müssen fest stehen.",
    timer: { uebung: [60, 60] },
    zeit: 5, stufe: 1, ort: ["draussen"], ausruestung: [],
  },

  // ---------- 5 Minuten, mit Ausrüstung ----------
  {
    titel: "Plank-Pyramide",
    uebungen: [
      "{10|20|30} Sekunden Unterarmstütz",
      "{20|30|45} Sekunden Unterarmstütz",
      "{30|40|60} Sekunden Unterarmstütz",
      "{20|30|45} Sekunden Unterarmstütz",
      "{10|20|30} Sekunden Unterarmstütz",
    ],
    ablauf: "Dazwischen {40|30|20} Sekunden Pause.",
    timer: { runden: 1, uebung: ["{10|20|30}", "{20|30|45}", "{30|40|60}", "{20|30|45}", "{10|20|30}"], pause: "{40|30|20}" },
    zeit: 5, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["matte"],
  },
  {
    titel: "Seilspring-Intervalle",
    aufwaermen: "1 Minute Fußgelenke kreisen und locker federn",
    uebungen: [
      "{20|30|40} Sekunden Seilspringen",
      "{40|30|20} Sekunden Pause",
    ],
    ablauf: "4 Runden.",
    timer: { aufwaermen: 60, runden: 4, uebung: ["{20|30|40}", "{40|30|20}"] },
    zeit: 5, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["springseil"],
  },
  {
    titel: "Bizeps-Countdown",
    uebungen: [
      "{8|10|12} Curls, dann immer einer weniger",
    ],
    ablauf: "Zwischen den Sätzen kurz absetzen. Langsam und ohne Schwung.",
    zeit: 5, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["hanteln"],
  },
  {
    titel: "Band-Rudern",
    uebungen: [
      "{10|12|15}-mal rudern",
      "30 Sekunden Pause",
    ],
    ablauf: "5 Minuten lang. Im Sitzen, Band um die Füße, Ellbogen eng am Körper.",
    zeit: 5, stufe: 1, ort: ["drinnen", "draussen"], ausruestung: ["band"],
  },
  {
    titel: "Aushängen",
    uebungen: [
      "{10|20|40} Sekunden an der Stange hängen",
      "{50|40|20} Sekunden Pause",
    ],
    ablauf: "5 Runden. {Die Füße dürfen am Boden bleiben|Zieh die Schultern leicht nach unten|Zieh die Schultern leicht nach unten}.",
    timer: { runden: 5, uebung: ["{10|20|40}", "{50|40|20}"] },
    zeit: 5, stufe: 1, ort: ["drinnen", "draussen"], ausruestung: ["stange"],
  },
  {
    titel: "Ball in der Luft",
    uebungen: [
      "Ball mit Fuß, Knie oder Hand hochhalten",
    ],
    ablauf: "5 Minuten. Wie viele Berührungen schaffst du am Stück?",
    zeit: 5, stufe: 1, ort: ["draussen"], ausruestung: ["ball"],
  },

  // ---------- 10 Minuten, ohne Ausrüstung ----------
  {
    titel: "Jede Minute neu",
    uebungen: [
      "Ungerade Minute: {6|10|15} Kniebeugen",
      "Gerade Minute: {4|6|10} Liegestütze",
    ],
    ablauf: "10 Minuten. Der Rest jeder Minute ist Pause. Liegestütze gehen auch auf den Knien.",
    timer: { runden: 5, uebung: [60, 60] },
    zeit: 10, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Liegestütz-Leiter",
    uebungen: [
      "1 Liegestütz, dann 2, dann 3 …",
    ],
    ablauf: "Nach {3|5|8} wieder von vorn. Dazwischen {20|15|10} Sekunden Pause. 10 Minuten lang, gern auf den Knien.",
    zeit: 10, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Rumpf im Stehen",
    uebungen: [
      "Knie zum anderen Ellbogen",
      "Seitlich beugen",
      "Oberkörper drehen",
      "Knie hoch im Marsch",
      "Arme kreisen, Bauch fest",
    ],
    ablauf: "{30|40|45} Sekunden Übung, {30|20|15} Sekunden Pause. 2 Runden.",
    timer: { runden: 2, uebung: "{30|40|45}", pause: "{30|20|15}" },
    zeit: 10, stufe: 1, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Schattenboxen",
    uebungen: [
      "{1 Minute|2 Minuten|3 Minuten} boxen",
      "{60|30|20} Sekunden Pause",
    ],
    ablauf: "{5|4|3} Runden. Hände oben, locker auf den Fußballen.",
    timer: { runden: "{5|4|3}", uebung: ["{60|120|180}", "{60|30|20}"] },
    zeit: 10, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Drei-Lieder-Tanz",
    uebungen: [
      "3 Lieder durchtanzen",
    ],
    ablauf: "Stillstehen gilt nicht.",
    zeit: 10, stufe: 1, ort: ["drinnen"], ausruestung: [],
  },
  {
    titel: "Leiser Zirkel",
    uebungen: [
      "Kniebeugen",
      "Ausfallschritte",
      "Wandsitz",
      "Wadenheben",
      "Knieheben",
    ],
    ablauf: "{30|40|45} Sekunden Übung, {30|20|15} Sekunden Pause. 2 Runden, ganz ohne Springen.",
    timer: { runden: 2, uebung: "{30|40|45}", pause: "{30|20|15}" },
    zeit: 10, stufe: 2, ort: ["drinnen"], ausruestung: [],
  },
  {
    titel: "Treppen-Zehner",
    uebungen: [
      "Zügig die Treppe hoch",
      "Langsam wieder runter",
    ],
    ablauf: "10 Minuten, {mit Pause nach jedem Mal|möglichst ohne Pause|jedes zweite Mal zwei Stufen auf einmal}. Hand ans Geländer.",
    zeit: 10, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Minuten-Wechsel",
    uebungen: [
      "{1 Minute|3 Minuten|4 Minuten} locker laufen",
      "{1 Minute|2 Minuten|1 Minute} zügig gehen",
    ],
    ablauf: "{5|2|2} Runden.",
    timer: { runden: "{5|2|2}", uebung: ["{60|180|240}", "{60|120|60}"] },
    zeit: 10, stufe: 1, ort: ["draussen"], ausruestung: [],
  },
  {
    titel: "Ausfallschritt-Weg",
    uebungen: [
      "{10|16|24} Ausfallschritte vorwärts",
      "1 Minute gehen",
    ],
    ablauf: "10 Minuten im Wechsel.",
    zeit: 10, stufe: 3, ort: ["draussen"], ausruestung: [],
  },
  {
    titel: "Parkbank-Zirkel",
    uebungen: [
      "{6|10|15} Aufstiege",
      "{5|10|15} Liegestütze an der Lehne",
      "{6|10|15}-mal hinsetzen und aufstehen",
    ],
    ablauf: "So viele Runden wie möglich in 10 Minuten. Die Bank muss fest stehen.",
    zeit: 10, stufe: 2, ort: ["draussen"], ausruestung: [],
  },

  // ---------- 10 Minuten, mit Ausrüstung ----------
  {
    titel: "Rumpf-Runde",
    uebungen: [
      "Unterarmstütz",
      "Käfer",
      "Schulterbrücke",
      "Seitstütz links",
      "Seitstütz rechts",
    ],
    ablauf: "{30|40|45} Sekunden Übung, {30|20|15} Sekunden Pause. 2 Runden.",
    timer: { runden: 2, uebung: "{30|40|45}", pause: "{30|20|15}" },
    zeit: 10, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["matte"],
  },
  {
    titel: "Sonnengrüße",
    uebungen: [
      "Sonnengrüße im Atemtempo",
    ],
    ablauf: "10 Minuten. Beginn langsam und wechsle jedes Mal das vordere Bein.",
    zeit: 10, stufe: 1, ort: ["drinnen", "draussen"], ausruestung: ["matte"],
  },
  {
    titel: "Sprung-Konto",
    aufwaermen: "1 Minute locker federn",
    uebungen: [
      "{200|300|500} Seilsprünge",
    ],
    ablauf: "Teil sie dir frei ein. Du hast 9 Minuten.",
    timer: { aufwaermen: 60 },
    zeit: 10, stufe: 3, ort: ["drinnen", "draussen"], ausruestung: ["springseil"],
  },
  {
    titel: "Knieheben im Hang",
    uebungen: [
      "{4|8|12}-mal Knie zur Brust heben",
      "1 Minute Pause",
    ],
    ablauf: "10 Minuten im Wechsel. Langsam und ohne Schwung.",
    zeit: 10, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["stange"],
  },
  {
    titel: "Klimmzug rückwärts",
    aufwaermen: "1 Minute Schultern kreisen, kurz aushängen",
    uebungen: [
      "{2|3|5}-mal langsam ablassen, je {3|4|5} Sekunden",
      "90 Sekunden Pause",
    ],
    ablauf: "9 Minuten im Wechsel. Start oben an der Stange, hoch kommst du mit einem Sprung oder von einer Bank.",
    timer: { aufwaermen: 60 },
    zeit: 10, stufe: 3, ort: ["drinnen", "draussen"], ausruestung: ["stange"],
  },
  {
    titel: "Hantel-Trio",
    uebungen: [
      "{8|10|12} Kniebeugen mit Hanteln",
      "{8|10|12}-mal vorgebeugt rudern",
      "{6|8|10}-mal Schulterdrücken",
    ],
    ablauf: "1 Minute Pause, dann von vorn. 10 Minuten lang.",
    zeit: 10, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["hanteln"],
  },
  {
    titel: "Band-Beine",
    uebungen: [
      "{8|10|15} Seitschritte nach links",
      "{8|10|15} Seitschritte nach rechts",
      "{8|12|15} Kniebeugen",
    ],
    ablauf: "Band über den Knien. 45 Sekunden Pause, dann von vorn. 10 Minuten lang.",
    zeit: 10, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["band"],
  },
  {
    titel: "Dribbel-Slalom",
    uebungen: [
      "Im Slalom um 5 Gegenstände dribbeln",
    ],
    ablauf: "10 Minuten mit Hand oder Fuß. Wechsle jede Minute die Seite.",
    timer: { runden: 10, uebung: [60] },
    zeit: 10, stufe: 1, ort: ["draussen"], ausruestung: ["ball"],
  },
  {
    titel: "Ball-Rumpfdrehen",
    uebungen: [
      "{20|30|40} Sekunden Ball von Seite zu Seite führen",
      "{40|30|20} Sekunden Pause",
    ],
    ablauf: "10 Runden. Im Sitzen, leicht zurückgelehnt, Rücken gerade.",
    timer: { runden: 10, uebung: ["{20|30|40}", "{40|30|20}"] },
    zeit: 10, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["ball", "matte"],
  },

  // ---------- 20 Minuten, ohne Ausrüstung ----------
  {
    titel: "Großer Zirkel",
    aufwaermen: "die erste Runde ganz locker",
    uebungen: [
      "Kniebeugen",
      "Liegestütze",
      "Knieheben",
      "Ausfallschritte",
      "Hampelmänner",
    ],
    ablauf: "{30|40|45} Sekunden Übung, {30|20|15} Sekunden Pause. 4 Runden.",
    timer: { runden: 4, uebung: "{30|40|45}", pause: "{30|20|15}" },
    zeit: 20, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Arme und Rumpf",
    uebungen: [
      "{5|8|12} Liegestütze",
      "{20|30|45} Sekunden Unterarmstütz",
      "{10|16|24} Bergsteiger",
      "{8|12|20}-mal im Stütz an die Schultern tippen",
    ],
    ablauf: "1 Minute Pause, dann von vorn. 20 Minuten lang. {Alles geht auch an einer festen Tischkante|Liegestütze gehen auch auf den Knien|Halt die Hüfte ruhig}.",
    zeit: 20, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Kartenstapel",
    aufwaermen: "die ersten 4 Karten ganz locker",
    uebungen: [
      "Herz: Kniebeugen",
      "Karo: Liegestütze",
      "Pik: Hampelmänner",
      "Kreuz: Ausfallschritte",
    ],
    ablauf: "Zieh 20 Minuten Karten. Der Wert ist die Anzahl, Bilder und Asse zählen {6|10|12}.",
    zeit: 20, stufe: 3, ort: ["drinnen"], ausruestung: [],
  },
  {
    titel: "Wohnzimmer-Marsch",
    uebungen: [
      "3 Minuten auf der Stelle marschieren",
      "1 Minute Knie hoch",
    ],
    ablauf: "5 Runden, zum Beispiel bei einer Serie.",
    timer: { runden: 5, uebung: [180, 60] },
    zeit: 20, stufe: 1, ort: ["drinnen"], ausruestung: [],
  },
  {
    titel: "Beweglich im Stehen",
    uebungen: [
      "Nacken",
      "Schultern",
      "Rücken",
      "Hüfte",
      "Beine",
      "Füße",
    ],
    ablauf: "Je gut 3 Minuten kreisen und sanft dehnen.",
    timer: { runden: 1, uebung: 200 },
    zeit: 20, stufe: 1, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Lockerer Dauerlauf",
    uebungen: [
      "{2 Minuten locker laufen|10 Minuten locker hin|15 Minuten locker laufen}",
      "{2 Minuten gehen|10 Minuten locker zurück|5 Minuten zügiger laufen}",
    ],
    ablauf: "{5 Runden. ||}Beim lockeren Laufen solltest du dich noch unterhalten können.",
    timer: { runden: "{5|1|1}", uebung: ["{120|600|900}", "{120|600|300}"] },
    zeit: 20, stufe: 2, ort: ["draussen"], ausruestung: [],
  },
  {
    titel: "Neue Wege",
    uebungen: [
      "20 Minuten zügig gehen",
    ],
    ablauf: "Bieg an jeder Kreuzung dort ab, wo du am seltensten warst.",
    zeit: 20, stufe: 1, ort: ["draussen"], ausruestung: [],
  },
  {
    titel: "Hügel-Runde",
    aufwaermen: "4 Minuten locker einlaufen",
    uebungen: [
      "12 Minuten Hügel, zügig hoch und locker runter",
      "4 Minuten gemütlich gehen",
    ],
    ablauf: "Such dir eine Steigung, die du in etwa einer Minute hochkommst.",
    timer: { aufwaermen: 240, runden: 1, uebung: [720, 240] },
    zeit: 20, stufe: 3, ort: ["draussen"], ausruestung: [],
  },

  // ---------- 20 Minuten, mit Ausrüstung ----------
  {
    titel: "Yoga-Fluss",
    uebungen: [
      "Sonnengrüße",
      "Krieger-Haltungen",
      "Dehnen am Boden",
      "Ruhig liegen und atmen",
    ],
    ablauf: "Je 5 Minuten.",
    timer: { runden: 1, uebung: 300 },
    zeit: 20, stufe: 1, ort: ["drinnen", "draussen"], ausruestung: ["matte"],
  },
  {
    titel: "Seil und Kraft",
    aufwaermen: "die erste Runde ganz locker",
    uebungen: [
      "1 Minute Seilspringen",
      "{10|15|25} Kniebeugen",
      "{5|8|12} Liegestütze",
      "1 Minute Pause",
    ],
    ablauf: "20 Minuten im Wechsel.",
    zeit: 20, stufe: 3, ort: ["drinnen", "draussen"], ausruestung: ["springseil"],
  },
  {
    titel: "Hantel-Ganzkörper",
    aufwaermen: "die erste Runde mit wenig Gewicht",
    uebungen: [
      "Kniebeuge",
      "Rudern",
      "Schulterdrücken",
      "Kreuzheben",
      "Curls",
    ],
    ablauf: "Je {8|10|12}-mal, dann 90 Sekunden Pause. 20 Minuten lang.",
    zeit: 20, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["hanteln"],
  },
  {
    titel: "Hanteln und Matte",
    aufwaermen: "die erste Runde mit wenig Gewicht",
    uebungen: [
      "{8|10|12}-mal Brustdrücken im Liegen",
      "{10|12|15}-mal Schulterbrücke",
      "{8|10|12}-mal Rudern",
      "{20|30|45} Sekunden Unterarmstütz",
    ],
    ablauf: "1 Minute Pause, dann von vorn. 20 Minuten lang.",
    zeit: 20, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["hanteln", "matte"],
  },
  {
    titel: "Band-Ganzkörper",
    uebungen: [
      "Rudern",
      "Kniebeuge",
      "Schulterdrücken",
      "Band auseinanderziehen",
    ],
    ablauf: "Je {10|12|15}-mal, dann 1 Minute Pause. 20 Minuten lang.",
    zeit: 20, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["band"],
  },
  {
    titel: "Treffer-Jagd",
    uebungen: [
      "Auf ein Ziel werfen oder schießen",
      "Den Ball im Laufschritt holen",
    ],
    ablauf: "20 Minuten. Als Ziel taugt ein Korb, ein Tor oder eine freie Wand.",
    zeit: 20, stufe: 2, ort: ["draussen"], ausruestung: ["ball"],
  },

];
