"use strict";

const PUNKTE = { 5: 10, 10: 20, 20: 40 };
const NAMEN = { matte: "Matte", springseil: "Springseil", hanteln: "Kurzhanteln", band: "Widerstandsband", ball: "Ball", stange: "Klimmzugstange" };
const ORTE = ["drinnen", "draussen"];
// Welche Stufen (siehe challenges.js) zu welcher Fitness passen
const FITNESS = {
  1: { name: "Ich fange gerade an", beispiel: "etwa 6 Kniebeugen am Stück", stufen: [1, 2] },
  2: { name: "Ab und zu aktiv", beispiel: "etwa 10 Kniebeugen am Stück", stufen: [1, 2, 3] },
  3: { name: "Regelmäßig im Training", beispiel: "etwa 15 Kniebeugen am Stück", stufen: [2, 3] },
};
const SPEICHER = "kapsel";
const $ = (id) => document.getElementById(id);

// ---------- Speicher ----------
const stand = {
  punkte: 0, serie: 0, letzterTag: null,
  auswahl: { zeit: 5, ausruestung: [], fitness: null },
  eingerichtet: false,
  aktuell: null, zuletzt: null, geuebt: false,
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
// {6|10|15} braucht genau drei Werte
const textOk = (t) => typeof t === "string" && t.trim() !== ""
  && (t.match(/\{[^{}]*\}/g) || []).every((m) => m.split("|").length === 3)
  && !/[{}]/.test(t.replace(/\{[^{}]*\}/g, ""));
// Timer-Zeiten müssen in allen drei Fitnessstufen eine Zahl über 0 ergeben
const zeitOk = (w) => w === undefined || (textOk(String(w)) && [1, 2, 3].every((s) => Number(menge(String(w), s)) > 0));
const timerOk = (c) => c.timer === undefined || (typeof c.timer === "object" && c.timer !== null
  && [c.timer.runden, c.timer.pause, c.timer.aufwaermen].every(zeitOk)
  && (Array.isArray(c.timer.uebung) ? c.timer.uebung.length === c.uebungen.length && c.timer.uebung.every((w) => w !== undefined && zeitOk(w)) : zeitOk(c.timer.uebung)));
const gueltig = alle.filter((c) => c && c.titel && PUNKTE[c.zeit]
  && Array.isArray(c.uebungen) && c.uebungen.length && [...c.uebungen, c.ablauf, c.aufwaermen ?? "-"].every(textOk)
  && timerOk(c)
  && [1, 2, 3].includes(c.stufe)
  && Array.isArray(c.ort) && c.ort.length && c.ort.every((o) => ORTE.includes(o))
  && Array.isArray(c.ausruestung) && c.ausruestung.every((a) => NAMEN[a]));

if (!alle.length) {
  melden("Die Challenges konnten nicht geladen werden. Vermutlich fehlt in challenges.js ein Komma oder ein Anführungszeichen.");
} else if (gueltig.length < alle.length) {
  const kaputt = alle.filter((c) => !gueltig.includes(c)).map((c) => (c && c.titel) || "ohne Titel");
  melden("Diese Einträge in challenges.js sind fehlerhaft und werden übersprungen: " + kaputt.join(", "));
}

// Setzt aus {6|10|15} den Wert ein, der zur Fitness passt
function menge(text, stufe = stand.auswahl.fitness || 2) {
  return text.replace(/\{([^{}]*)\}/g, (_, werte) => werte.split("|")[stufe - 1]);
}

function passende() {
  const { zeit, ausruestung, fitness } = stand.auswahl;
  const stufen = FITNESS[fitness || 2].stufen;
  return gueltig.filter((c) => c.zeit === zeit && stufen.includes(c.stufe)
    && c.ausruestung.every((a) => ausruestung.includes(a)));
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
// Kurz getippt statt gehalten: der Text in der Scheibe erklärt es
function erklaere(id, hilfe, normal) {
  const e = $(id);
  e.textContent = hilfe;
  clearTimeout(e.uhr);
  e.uhr = setTimeout(() => { if (e.textContent === hilfe) e.textContent = normal; }, 1800);
}
halteKnopf($("halten"), {
  beiAbbruch: () => erklaere("hinweis", "Länger halten", "Halten"),
  beiFertig: () => {
    const topf = passende();
    if (!topf.length) {
      if (gueltig.length) melden("Dafür gibt es noch keine Challenge.");
      return;
    }
    const andere = topf.filter((c) => c.titel !== stand.zuletzt);
    const wahl = andere.length ? andere : topf;
    stand.aktuell = wahl[Math.floor(Math.random() * wahl.length)];
    stand.zuletzt = stand.aktuell.titel;
    stand.uhr = null;
    stand.geuebt = true;
    speichern();
    $("halten").classList.remove("neu");
    return zettelAuf(stand.aktuell);
  },
});

async function schliessen(geschafft) {
  if (!stand.aktuell) return;
  const punkte = PUNKTE[stand.aktuell.zeit];
  if (geschafft) {
    if (stand.letzterTag !== heute()) {
      stand.serie = serieJetzt() + 1;
      stand.letzterTag = heute();
    }
    stand.punkte += punkte;
  }
  stand.aktuell = null;
  stand.uhr = null;
  speichern();
  const tage = serieJetzt();
  await zettelZu(geschafft ? [`+${punkte}`, tage === 1 ? "1 Tag" : `${tage} Tage`] : []);
  zeigeStand();
  $("halten").focus({ preventScroll: true, focusVisible: false });
}
$("andere").addEventListener("click", () => schliessen(false));
uhr.merken = (merk) => { stand.uhr = merk; speichern(); };
$("fertig").addEventListener("click", () => {
  if (zustand() === "start") timerStart();
  else if (zustand() === "laeuft") timerAnhalten();
  else if (zustand() === "pause") timerLaufen();
});
$("ohne").addEventListener("click", () => timerFertig(false));
$("beenden").addEventListener("click", () => timerFertig(false));
$("vonvorn").addEventListener("click", () => { stand.uhr = null; speichern(); timerNeu(uhr.c); });
halteKnopf($("fertig"), {
  darf: () => zustand() === "geschafft",
  beiAbbruch: () => erklaere("fertig-text", "Halten", "Geschafft"),
  beiFertig: () => schliessen(true),
});

// ---------- Zeitwahl auf dem Startbildschirm ----------
const zeitfelder = [...document.querySelectorAll("[name=zeit]")];
function zeigeZeit() { for (const f of zeitfelder) f.checked = Number(f.value) === stand.auswahl.zeit; }
for (const f of zeitfelder) f.addEventListener("change", () => { stand.auswahl.zeit = Number(f.value); speichern(); });

// ---------- Einstieg: zwei Fragen vor der ersten Challenge ----------
const schritte = [...document.querySelectorAll(".schritt")];
let schritt = 0, wechselt = false;
const blende = (element, von, nach, ms) => element.animate(
  [{ opacity: von, transform: von ? "none" : "translateY(14px)" }, { opacity: nach, transform: "none" }],
  { duration: RUHIG ? 1 : ms, easing: "ease-in-out" }).finished;

function zeigeAngaben() {
  const { fitness, ausruestung } = stand.auswahl;
  const setze = (id, an) => $(id).querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", an(b.dataset.wert)));
  setze("f-fit", (w) => Number(w) === fitness);
  setze("f-geraete", (w) => ausruestung.includes(w));
  $("f-geraete-weiter").textContent = ausruestung.length ? "Weiter" : "Nichts davon";
  $("f-geraete-weiter").className = ausruestung.length ? "haupt" : "neben";
}

function zeigeSchritt(n) {
  schritt = n;
  document.body.classList.toggle("ruhig", n > 0); // Bild nur auf dem ersten Bildschirm scharf
  schritte.forEach((s, i) => { s.hidden = i !== n; });
  $("zurueck").style.visibility = n ? "visible" : "hidden";
  document.querySelectorAll(".fortschritt i").forEach((e, i) => e.classList.toggle("an", i < n));
  document.querySelector(".fortschritt").hidden = !n;
  scrollTo(0, 0);
  schritte[n].querySelector("h2").focus({ preventScroll: true });
  return blende(schritte[n], 0, 1, 600);
}

async function geheZu(n) {
  if (wechselt) return;
  wechselt = true;
  await blende(schritte[schritt], 1, 0, 350);
  if (n >= schritte.length || (n === 0 && stand.eingerichtet)) {
    stand.eingerichtet = true;
    speichern();
    zeigeStart();
  } else {
    await zeigeSchritt(n);
  }
  wechselt = false;
}

function oeffneEinstieg(n) {
  document.body.classList.add("fragen");
  $("start").inert = true;
  $("einstieg").hidden = false;
  zeigeAngaben();
  zeigeSchritt(n);
}
function zeigeStart() {
  document.body.classList.remove("fragen");
  document.body.classList.add("ruhig");
  $("einstieg").hidden = true;
  $("start").inert = false;
  zeigeZeit();
  blende($("start"), 0, 1, 900);
}

const knopf = (wert, inhalt) => `<button type="button" data-wert="${wert}">${inhalt}</button>`;
$("f-fit").innerHTML = Object.entries(FITNESS).map(([w, f]) => knopf(w, `<span>${f.name}<small>${f.beispiel}</small></span>`)).join("");
$("f-geraete").innerHTML = Object.entries(NAMEN).map(([w, n]) => knopf(w, `<span>${n}</span>`)).join("");

function waehle(id, setzen, weiter) {
  $(id).addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || wechselt) return;
    setzen(b.dataset.wert);
    speichern();
    zeigeAngaben();
    if (weiter) {
      b.setAttribute("aria-pressed", true);
      geheZu(schritt + 1);
    }
  });
}
waehle("f-fit", (w) => { stand.auswahl.fitness = Number(w); }, true);
waehle("f-geraete", (w) => {
  const a = stand.auswahl.ausruestung;
  stand.auswahl.ausruestung = a.includes(w) ? a.filter((x) => x !== w) : [...a, w];
});
document.querySelectorAll("[data-weiter]").forEach((b) => b.addEventListener("click", () => geheZu(schritt + 1)));
$("zurueck").addEventListener("click", () => geheZu(schritt - 1));
$("einstellen").addEventListener("click", () => oeffneEinstieg(1));

// ---------- Start ----------
document.addEventListener("visibilitychange", () => { if (!document.hidden) zeigeStand(); });
zeigeStand();
$("halten").classList.toggle("neu", !stand.geuebt);
if (stand.erledigt || !stand.aktuell?.uebungen) stand.aktuell = null; // Stand aus älteren Versionen
delete stand.erledigt;
if (stand.eingerichtet) {
  zeigeStart();
  // Eine offene Challenge bleibt nach dem Neuladen sichtbar
  if (stand.aktuell) zettelAuf(stand.aktuell, stand.uhr);
} else {
  stand.aktuell = null;
  oeffneEinstieg(0);
}

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
