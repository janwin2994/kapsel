"use strict";

const PUNKTE = { 5: 10, 10: 20, 20: 40 };
const NAMEN = { matte: "Matte", springseil: "Springseil", hanteln: "Kurzhanteln", band: "Widerstandsband", ball: "Ball" };
const ORTE = ["drinnen", "draussen"];
const SPEICHER = "sportwuerfel";
const $ = (id) => document.getElementById(id);

// ---------- Speicher ----------
const stand = {
  punkte: 0, serie: 0, letzterTag: null,
  auswahl: { zeit: 5, ausruestung: [] },
  aktuell: null, farbe: FARBEN[0], zuletzt: null, geuebt: false,
};
try { Object.assign(stand, JSON.parse(localStorage.getItem(SPEICHER))); } catch { /* leer oder gesperrt */ }

function speichern() {
  try { localStorage.setItem(SPEICHER, JSON.stringify(stand)); }
  catch { melden("Dein Browser erlaubt kein Speichern. Punkte und Serie gehen beim Schließen verloren."); }
}

// ---------- Serie ----------
// Kalendertag in Ortszeit als fortlaufende Zahl, unabhängig von Sommer- und Winterzeit
function heute() {
  const d = new Date();
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
}
function serieJetzt() {
  return stand.letzterTag !== null && heute() - stand.letzterTag <= 1 ? stand.serie : 0;
}

// ---------- Challenges prüfen ----------
function melden(text) { $("meldung").textContent = text; $("meldung").hidden = !text; }

const alle = typeof CHALLENGES === "undefined" ? [] : CHALLENGES;
const gueltig = alle.filter((c) => c && c.titel && c.text && PUNKTE[c.zeit]
  && Array.isArray(c.ort) && c.ort.length && c.ort.every((o) => ORTE.includes(o))
  && Array.isArray(c.ausruestung) && c.ausruestung.every((a) => NAMEN[a]));

if (!alle.length) {
  melden("Die Challenges konnten nicht geladen werden. Vermutlich fehlt in challenges.js ein Komma oder ein Anführungszeichen.");
} else if (gueltig.length < alle.length) {
  const kaputt = alle.filter((c) => !gueltig.includes(c)).map((c) => (c && c.titel) || "ohne Titel");
  melden("Diese Einträge in challenges.js sind fehlerhaft und werden übersprungen: " + kaputt.join(", "));
}

function passende() {
  const { zeit, ausruestung } = stand.auswahl;
  return gueltig.filter((c) => c.zeit === zeit && c.ausruestung.every((a) => ausruestung.includes(a)));
}

// ---------- Anzeige ----------
function zeigeStand() {
  const serie = serieJetzt();
  const teile = [];
  if (serie) teile.push(serie === 1 ? "1 Tag" : `${serie} Tage`);
  if (stand.punkte) teile.push(`${stand.punkte} Punkte`);
  $("stand").textContent = teile.join(", ");
}

// ---------- Ziehen ----------
kugel($("kugel"), {
  beiAbbruch: () => $("hinweis").classList.remove("weg"),
  beiFertig: (farbe) => {
    const topf = passende();
    if (!topf.length) {
      if (gueltig.length) melden("Dafür gibt es noch keine Challenge.");
      return;
    }
    const andere = topf.filter((c) => c.titel !== stand.zuletzt);
    const wahl = andere.length ? andere : topf;
    stand.aktuell = wahl[Math.floor(Math.random() * wahl.length)];
    stand.zuletzt = stand.aktuell.titel;
    stand.farbe = farbe;
    stand.geuebt = true;
    speichern();
    $("hinweis").classList.add("weg");
    return zettelAuf(farbe, stand.aktuell);
  },
});

function schliessen() {
  stand.aktuell = null;
  speichern();
  zettelZu();
  zeigeStand();
  $("kugel").focus({ preventScroll: true, focusVisible: false });
}

$("andere").addEventListener("click", () => { if (stand.aktuell) schliessen(); });

$("geschafft").addEventListener("click", () => {
  if (!stand.aktuell) return;
  if (stand.letzterTag !== heute()) {
    stand.serie = serieJetzt() + 1;
    stand.letzterTag = heute();
  }
  stand.punkte += PUNKTE[stand.aktuell.zeit];
  schliessen();
});

// ---------- Auswahl ----------
for (const feld of document.querySelectorAll("[name=zeit]")) {
  feld.checked = Number(feld.value) === stand.auswahl.zeit;
  feld.addEventListener("change", () => { stand.auswahl.zeit = Number(feld.value); speichern(); });
}

$("a-liste").innerHTML = Object.entries(NAMEN).map(([wert, name]) =>
  `<label><input type="checkbox" value="${wert}"><span>${name}</span></label>`).join("");
const geraete = [...$("a-liste").querySelectorAll("input")];
for (const feld of geraete) {
  feld.checked = stand.auswahl.ausruestung.includes(feld.value);
  feld.addEventListener("change", () => {
    stand.auswahl.ausruestung = geraete.filter((g) => g.checked).map((g) => g.value);
    speichern();
  });
}
$("einstellen").addEventListener("click", () => $("ausruestung").showModal());
$("ausruestung").addEventListener("click", (e) => { if (e.target === $("ausruestung")) $("ausruestung").close(); });

document.addEventListener("visibilitychange", () => { if (!document.hidden) zeigeStand(); });

zeigeStand();
$("hinweis").classList.toggle("weg", stand.geuebt);
// Eine offene Challenge bleibt nach dem Neuladen sichtbar
if (stand.erledigt) stand.aktuell = null; // Stand aus der ersten Version
delete stand.erledigt;
if (stand.aktuell) zettelAuf(stand.farbe, stand.aktuell);

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
