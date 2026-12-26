# Kapsel

Zeit wählen, Ring gedrückt halten, Challenge machen. Fitness und Ausrüstung fragt die App beim ersten Start ab, ändern geht über das Symbol oben rechts.
Reines HTML, CSS und JavaScript, ohne Server und Konto. Punkte und Serie liegen nur im Browser.

## Challenges ändern

1. `challenges.js` auf GitHub öffnen und auf den Stift klicken.
2. Einen Block von `{` bis `},` ändern oder kopieren. Die Felder sind oben in der Datei erklärt.
   `{6|10|15} Kniebeugen` zeigt je nach Fitness 6, 10 oder 15 an.
3. **Commit changes** klicken. Nach wenigen Minuten ist die Änderung online.

## Punkte und Serie

5 Min. = 10, 10 Min. = 20, 20 Min. = 40 Punkte (Zeile `PUNKTE` in `app.js`).
Haltedauer und Tempo der Übergänge stehen in `halten.js` (`HALTEN` und `TEMPO`).

## Timer

Die Zeiten stehen bei jeder Challenge unter `timer` in `challenges.js`, die Logik in `timer.js`.
Pausieren mit einem Tipp auf die Scheibe. Die Töne sind stumm, wenn das Handy stumm geschaltet ist.

## Schrift

Gidole, eine freie DIN-Schrift (SIL Open Font License, siehe `schrift/LICENSE.txt`).

## Hintergrundbild

`bilder/hintergrund.jpg` durch ein eigenes Bild mit demselben Namen ersetzen (Hochformat, am besten unter 400 KB).
Wie stark es abgedunkelt wird, steht in `style.css` (`--abdunkeln` für den Startbildschirm, `--abdunkeln-ruhig` und `--weichzeichnen` für alles danach).
Die Serie zählt Tage in Folge mit mindestens einer geschafften Challenge.

## Lokal starten

`python3 -m http.server` im Projektordner, dann http://localhost:8000 öffnen.
