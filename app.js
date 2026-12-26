"use strict";

const PUNKTE = { 5: 10, 10: 20, 20: 40 };
const NAMEN = { matte: "Matte", springseil: "Springseil", hanteln: "Kurzhanteln", band: "Widerstandsband", ball: "Ball" };
const ORTE = ["drinnen", "draussen"];
const SPEICHER = "sportwuerfel";
const $ = (id) => document.getElementById(id);

// ---------- Speicher ----------
const stand = {
  punkte: 0, serie: 0, letzterTag: null,
  auswahl: { zeit: 5, ort: "drinnen", ausruestung: [] },
  aktuell: null, erledigt: false, zuletzt: null,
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
  const { zeit, ort, ausruestung } = stand.auswahl;
  return gueltig.filter((c) => c.zeit === zeit && c.ort.includes(ort)
    && c.ausruestung.every((a) => ausruestung.includes(a)));
}

// ---------- Anzeige ----------
function zeigeStand() {
  const serie = serieJetzt();
  $("punkte").textContent = stand.punkte;
  $("serie").textContent = serie;
  $("serie-wort").textContent = serie === 1 ? "Tag Serie" : "Tage Serie";
}

function zeigeKarte() {
  const c = stand.aktuell;
  $("karte").hidden = !c;
  $("hinweis").textContent = c ? "" : "Tipp auf den Würfel";
  if (!c) return;
  const geraet = c.ausruestung.map((a) => NAMEN[a]).join(" und ") || "ohne Ausrüstung";
  $("k-info").textContent = `${c.zeit} Minuten, ${geraet}`;
  $("k-titel").textContent = c.titel;
  $("k-text").textContent = c.text;
  $("geschafft").disabled = stand.erledigt;
  $("geschafft").textContent = stand.erledigt
    ? `Geschafft! ${PUNKTE[c.zeit]} Punkte sind notiert`
    : `Geschafft (+${PUNKTE[c.zeit]} Punkte)`;
}

function neuStarten(element, klasse) {
  element.classList.remove(klasse);
  void element.offsetWidth;
  element.classList.add(klasse);
}

// ---------- Würfeln ----------
const DREHUNG = { 1: [0, 0], 2: [-90, 0], 3: [0, -90], 4: [0, 90], 5: [90, 0], 6: [0, 180] };
const ruhig = matchMedia("(prefers-reduced-motion: reduce)");
let winkel = [0, 0];
let wurf = null;

function drehe() {
  const ziel = DREHUNG[1 + Math.floor(Math.random() * 6)];
  // immer mindestens eine volle Umdrehung weiter, damit auch gleiche Augenzahlen rollen
  winkel = winkel.map((w, i) => w + 360 + ((((ziel[i] - w) % 360) + 360) % 360));
  $("koerper").style.transform = `rotateX(${winkel[0]}deg) rotateY(${winkel[1]}deg)`;
}

function wuerfeln() {
  if (wurf) return;
  const topf = passende();
  if (!topf.length) {
    if (gueltig.length) melden("Dafür gibt es noch keine Challenge. Ändere die Auswahl oder ergänze eine in challenges.js.");
    return;
  }
  const andere = topf.filter((c) => c.titel !== stand.zuletzt);
  const wahl = andere.length ? andere : topf;
  const neu = wahl[Math.floor(Math.random() * wahl.length)];

  $("karte").hidden = true;
  $("hinweis").textContent = "Der Würfel rollt …";
  $("wuerfel").scrollIntoView({ block: "nearest", behavior: ruhig.matches ? "auto" : "smooth" });
  drehe();
  neuStarten($("wuerfel"), "rollt");
  wurf = setTimeout(() => {
    wurf = null;
    stand.aktuell = neu;
    stand.zuletzt = neu.titel;
    stand.erledigt = false;
    speichern();
    zeigeKarte();
    neuStarten($("karte"), "rein");
    $("karte").scrollIntoView({ block: "nearest", behavior: ruhig.matches ? "auto" : "smooth" });
  }, ruhig.matches ? 150 : 1250);
}

// ---------- Geschafft ----------
function geschafft() {
  if (!stand.aktuell || stand.erledigt) return;
  if (stand.letzterTag !== heute()) {
    stand.serie = serieJetzt() + 1;
    stand.letzterTag = heute();
  }
  stand.punkte += PUNKTE[stand.aktuell.zeit];
  stand.erledigt = true;
  speichern();
  zeigeStand();
  zeigeKarte();
  document.querySelectorAll(".stand").forEach((e) => neuStarten(e, "neu"));
}

// ---------- Auswahl ----------
const form = $("auswahl");
for (const feld of form.elements) {
  if (feld.name) {
    const wert = stand.auswahl[feld.name];
    feld.checked = Array.isArray(wert) ? wert.includes(feld.value) : String(wert) === feld.value;
  }
}
form.addEventListener("change", () => {
  const daten = new FormData(form);
  stand.auswahl = { zeit: Number(daten.get("zeit")), ort: daten.get("ort"), ausruestung: daten.getAll("ausruestung") };
  // Die alte Challenge passt vielleicht nicht mehr: neu würfeln
  clearTimeout(wurf);
  wurf = null;
  stand.aktuell = null;
  if (gueltig.length === alle.length) melden("");
  speichern();
  zeigeKarte();
});
form.addEventListener("submit", (e) => e.preventDefault());

$("wuerfel").addEventListener("click", wuerfeln);
$("nochmal").addEventListener("click", wuerfeln);
$("geschafft").addEventListener("click", geschafft);
document.addEventListener("visibilitychange", () => { if (!document.hidden) zeigeStand(); });

zeigeStand();
zeigeKarte();

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
