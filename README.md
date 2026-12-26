# Sportwürfel

Zeit wählen, Kugel gedrückt halten, Challenge machen. Die Ausrüstung steckt hinter dem Symbol oben rechts.
Reines HTML, CSS und JavaScript, ohne Server und Konto. Punkte und Serie liegen nur im Browser.

## Challenges ändern

1. `challenges.js` auf GitHub öffnen und auf den Stift klicken.
2. Einen Block von `{` bis `},` ändern oder kopieren. Die Felder sind oben in der Datei erklärt.
3. **Commit changes** klicken. Nach wenigen Minuten ist die Änderung online.

## Punkte und Serie

5 Min. = 10, 10 Min. = 20, 20 Min. = 40 Punkte (Zeile `PUNKTE` in `app.js`).
Wie lange gehalten wird, steht in `kugel.js` (Zeile `HALTEN`).
Die Serie zählt Tage in Folge mit mindestens einer geschafften Challenge.

## Lokal starten

`python3 -m http.server` im Projektordner, dann http://localhost:8000 öffnen.
