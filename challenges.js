/*
  DEINE CHALLENGES
  ================
  Hier kannst du Challenges ändern, löschen oder ergänzen.

  Neue Challenge: einen Block von { bis }, kopieren und anpassen.

    titel        kurzer Name (jeder Name nur einmal)
    text         Anleitung
    zeit         5, 10 oder 20
    stufe        1 = leicht, 2 = mittel, 3 = fordernd
    ort          ["drinnen"], ["draussen"] oder ["drinnen", "draussen"]
                 Nur ["draussen"] zeigt auf dem Zettel den Zusatz "draußen"
    ausruestung  [] = nichts nötig, sonst zum Beispiel ["matte"]
                 Möglich: "matte", "springseil", "hanteln", "band", "ball"
                 Stehen mehrere drin, werden alle gebraucht.

  Achte auf die Kommas am Zeilenende und auf die geraden "Anführungszeichen".
*/
const CHALLENGES = [

  // ---------- 5 Minuten, ohne Ausrüstung ----------
  {
    titel: "Kniebeugen-Leiter",
    text: "Mach 2 Kniebeugen, dann 4, dann 6 und so weiter. Zwischen den Stufen atmest du dreimal tief durch. Wie hoch kommst du in 5 Minuten?",
    zeit: 5, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Hampelmann-Minuten",
    text: "30 Sekunden Hampelmänner, 30 Sekunden locker gehen. 5 Runden.",
    zeit: 5, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Wandsitz",
    text: "Rücken an die Wand, Knie im rechten Winkel. 30 Sekunden halten, 30 Sekunden Pause. 5 Runden.",
    zeit: 5, stufe: 2, ort: ["drinnen"], ausruestung: [],
  },
  {
    titel: "Liegestütze am Tisch",
    text: "Hände auf eine stabile Tischkante, Körper gerade. 8 Liegestütze, dann bis zur nächsten vollen Minute Pause. 5 Runden.",
    zeit: 5, stufe: 1, ort: ["drinnen"], ausruestung: [],
  },
  {
    titel: "Einbein-Balance",
    text: "Steh 30 Sekunden auf dem linken Bein, dann 30 Sekunden auf dem rechten. 5 Runden. Zu leicht? Schließ die Augen.",
    zeit: 5, stufe: 1, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Laternen-Sprint",
    text: "Such dir zwei Punkte mit etwa 30 Metern Abstand. Schnell hin, locker zurückgehen. Wiederhole das 5 Minuten lang.",
    zeit: 5, stufe: 3, ort: ["draussen"], ausruestung: [],
  },
  {
    titel: "Bank-Aufstieg",
    text: "Steig auf eine stabile Bank oder Stufe und wieder herunter. Wechsle jede Minute das führende Bein. 5 Minuten im ruhigen Tempo.",
    zeit: 5, stufe: 1, ort: ["draussen"], ausruestung: [],
  },

  // ---------- 5 Minuten, mit Ausrüstung ----------
  {
    titel: "Plank-Pyramide",
    text: "Halte den Unterarmstütz 20, 30, 40, 30 und 20 Sekunden. Dazwischen jeweils 30 Sekunden Pause.",
    zeit: 5, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["matte"],
  },
  {
    titel: "Seilspring-Intervalle",
    text: "30 Sekunden Seilspringen, 30 Sekunden Pause. 5 Runden. Zähl deine Sprünge in der letzten Runde.",
    zeit: 5, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["springseil"],
  },
  {
    titel: "Bizeps-Countdown",
    text: "10 Curls, dann 9, dann 8 bis hinunter zu 1. Beweg die Hanteln langsam und ohne Schwung.",
    zeit: 5, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["hanteln"],
  },
  {
    titel: "Band-Rudern",
    text: "Setz dich hin und leg das Band um die Füße. Zieh die Ellbogen eng nach hinten. 12 Wiederholungen, 30 Sekunden Pause, bis 5 Minuten um sind.",
    zeit: 5, stufe: 1, ort: ["drinnen", "draussen"], ausruestung: ["band"],
  },
  {
    titel: "Ball in der Luft",
    text: "Halte den Ball mit Fuß, Knie oder Händen in der Luft. Wie viele Berührungen schaffst du am Stück? Du hast 5 Minuten.",
    zeit: 5, stufe: 1, ort: ["draussen"], ausruestung: ["ball"],
  },

  // ---------- 10 Minuten, ohne Ausrüstung ----------
  {
    titel: "Jede Minute neu",
    text: "Mach in ungeraden Minuten 10 Kniebeugen und in geraden 6 Liegestütze, gern auf den Knien. Der Rest der Minute ist Pause. 10 Minuten.",
    zeit: 10, stufe: 3, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Schattenboxen",
    text: "2 Minuten boxen, 30 Sekunden Pause. 4 Runden. Bleib auf den Fußballen und halt die Hände oben.",
    zeit: 10, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Drei-Lieder-Tanz",
    text: "Mach drei Lieder an, die dich mitreißen, und tanz sie komplett durch. Stillstehen gilt nicht.",
    zeit: 10, stufe: 1, ort: ["drinnen"], ausruestung: [],
  },
  {
    titel: "Leiser Zirkel",
    text: "Je 40 Sekunden, dann 20 Sekunden Pause: Kniebeugen, Ausfallschritte, Wandsitz, Wadenheben, Knieheben. 2 Runden, ganz ohne Springen.",
    zeit: 10, stufe: 2, ort: ["drinnen"], ausruestung: [],
  },
  {
    titel: "Treppen-Zehner",
    text: "Geh eine Treppe zügig hoch und langsam wieder runter, 10 Minuten lang. Nutz das Geländer, wenn du müde wirst.",
    zeit: 10, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Minuten-Wechsel",
    text: "1 Minute locker laufen, 1 Minute zügig gehen. 5 Durchgänge.",
    zeit: 10, stufe: 1, ort: ["draussen"], ausruestung: [],
  },
  {
    titel: "Ausfallschritt-Weg",
    text: "20 Ausfallschritte vorwärts, dann 1 Minute gehen. Wiederhole das, bis 10 Minuten um sind.",
    zeit: 10, stufe: 3, ort: ["draussen"], ausruestung: [],
  },
  {
    titel: "Parkbank-Zirkel",
    text: "10 Aufstiege, 10 Liegestütze an der Lehne, 10-mal hinsetzen und aufstehen. So viele Runden wie möglich in 10 Minuten, an einer stabilen Bank.",
    zeit: 10, stufe: 3, ort: ["draussen"], ausruestung: [],
  },

  // ---------- 10 Minuten, mit Ausrüstung ----------
  {
    titel: "Rumpf-Runde",
    text: "Je 40 Sekunden, dann 20 Sekunden Pause: Unterarmstütz, Käfer, Schulterbrücke, Seitstütz links, Seitstütz rechts. 2 Runden.",
    zeit: 10, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["matte"],
  },
  {
    titel: "Sonnengrüße",
    text: "10 Minuten Sonnengrüße in deinem Atemtempo. Beginne langsam und wechsle jedes Mal das vordere Bein.",
    zeit: 10, stufe: 1, ort: ["drinnen", "draussen"], ausruestung: ["matte"],
  },
  {
    titel: "500 Sprünge",
    text: "Schaffst du 500 Seilsprünge in 10 Minuten? Teil sie dir ein, zum Beispiel in 10 Sätze zu je 50.",
    zeit: 10, stufe: 3, ort: ["drinnen", "draussen"], ausruestung: ["springseil"],
  },
  {
    titel: "Hantel-Trio",
    text: "10 Kniebeugen mit Hanteln, 10-mal vorgebeugtes Rudern, 8-mal Schulterdrücken. 1 Minute Pause. Wiederhole das 10 Minuten lang.",
    zeit: 10, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["hanteln"],
  },
  {
    titel: "Band-Beine",
    text: "Band über die Knie: 10 Seitschritte nach links, 10 nach rechts, 12 Kniebeugen. 45 Sekunden Pause. Wiederhole das 10 Minuten lang.",
    zeit: 10, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["band"],
  },
  {
    titel: "Dribbel-Slalom",
    text: "Leg 5 Gegenstände in eine Reihe und dribble im Slalom hindurch, mit Hand oder Fuß. Nach jeder Minute wechselst du die Seite.",
    zeit: 10, stufe: 1, ort: ["draussen"], ausruestung: ["ball"],
  },
  {
    titel: "Ball-Rumpfdrehen",
    text: "Sitz auf der Matte, Oberkörper leicht zurückgelehnt. Führ den Ball 30 Sekunden von Seite zu Seite, dann 30 Sekunden Pause. 10 Runden.",
    zeit: 10, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["ball", "matte"],
  },

  // ---------- 20 Minuten, ohne Ausrüstung ----------
  {
    titel: "Großer Zirkel",
    text: "Je 40 Sekunden, dann 20 Sekunden Pause: Kniebeugen, Liegestütze, Knieheben, Ausfallschritte, Hampelmänner. 4 Runden.",
    zeit: 20, stufe: 3, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Kartenstapel",
    text: "Zieh 20 Minuten lang Spielkarten. Herz: Kniebeugen, Karo: Liegestütze, Pik: Hampelmänner, Kreuz: Ausfallschritte. Der Kartenwert ist die Anzahl, Bilder zählen 10. Ohne Karten nimmst du Zufallszahlen am Handy.",
    zeit: 20, stufe: 3, ort: ["drinnen"], ausruestung: [],
  },
  {
    titel: "Wohnzimmer-Marsch",
    text: "Marschier 20 Minuten auf der Stelle, zum Beispiel bei einer Serie. In jeder vierten Minute ziehst du die Knie so hoch wie möglich.",
    zeit: 20, stufe: 1, ort: ["drinnen"], ausruestung: [],
  },
  {
    titel: "Beweglich im Stehen",
    text: "Geh 20 Minuten langsam von oben nach unten durch: Nacken, Schultern, Rücken, Hüfte, Beine, Füße. Je Bereich gut 3 Minuten kreisen und dehnen.",
    zeit: 20, stufe: 1, ort: ["drinnen", "draussen"], ausruestung: [],
  },
  {
    titel: "Lockerer Dauerlauf",
    text: "Lauf 20 Minuten so langsam, dass du dich noch unterhalten könntest. Gehpausen sind erlaubt.",
    zeit: 20, stufe: 2, ort: ["draussen"], ausruestung: [],
  },
  {
    titel: "Neue Wege",
    text: "Geh 20 Minuten zügig und bieg an jeder Kreuzung dort ab, wo du am seltensten warst.",
    zeit: 20, stufe: 1, ort: ["draussen"], ausruestung: [],
  },
  {
    titel: "Hügel-Runde",
    text: "Such dir eine Steigung. Zügig hoch, locker runter, 14 Minuten lang. Davor und danach je 3 Minuten gemütlich gehen.",
    zeit: 20, stufe: 3, ort: ["draussen"], ausruestung: [],
  },

  // ---------- 20 Minuten, mit Ausrüstung ----------
  {
    titel: "Yoga-Fluss",
    text: "5 Minuten Sonnengrüße, 5 Minuten Krieger-Haltungen, 5 Minuten Dehnen am Boden, 5 Minuten ruhig liegen und atmen.",
    zeit: 20, stufe: 1, ort: ["drinnen", "draussen"], ausruestung: ["matte"],
  },
  {
    titel: "Seil und Kraft",
    text: "1 Minute Seilspringen, 1 Minute Kniebeugen, 1 Minute Liegestütze, 1 Minute Pause. 5 Runden.",
    zeit: 20, stufe: 3, ort: ["drinnen", "draussen"], ausruestung: ["springseil"],
  },
  {
    titel: "Hantel-Ganzkörper",
    text: "Je 10-mal: Kniebeuge, Rudern, Schulterdrücken, Kreuzheben, Curls. 90 Sekunden Pause. Wiederhole das 20 Minuten lang.",
    zeit: 20, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["hanteln"],
  },
  {
    titel: "Hanteln und Matte",
    text: "10-mal Brustdrücken im Liegen, 12-mal Schulterbrücke, 10-mal Rudern, 30 Sekunden Unterarmstütz. 1 Minute Pause. Wiederhole das 20 Minuten lang.",
    zeit: 20, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["hanteln", "matte"],
  },
  {
    titel: "Band-Ganzkörper",
    text: "Je 12-mal: Rudern, Kniebeuge, Schulterdrücken, Band auseinanderziehen. 1 Minute Pause. Wiederhole das 20 Minuten lang.",
    zeit: 20, stufe: 2, ort: ["drinnen", "draussen"], ausruestung: ["band"],
  },
  {
    titel: "Treffer-Jagd",
    text: "Such dir ein Ziel: Korb, Tor oder eine freie Wand. 20 Minuten werfen oder schießen, nach jedem Versuch holst du den Ball im Laufschritt.",
    zeit: 20, stufe: 2, ort: ["draussen"], ausruestung: ["ball"],
  },

];
