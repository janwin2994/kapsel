"use strict";
// Timer für die offene Challenge. Die Zeiten stehen in challenges.js unter "timer".

const VORLAUF = 5; // Sekunden zum Bereitmachen
const istPause = (text) => /\bPause$/.test(text);

// Macht aus einer Challenge eine Liste von Abschnitten: { art, zeile, runde, dauer }
function plan(c) {
  const t = c.timer || {};
  const sek = (wert) => Number(menge(String(wert)));
  const warm = t.aufwaermen ? sek(t.aufwaermen) : 0;
  const gesamt = c.zeit * 60 - warm;
  const liste = [];
  if (!t.uebung) {
    liste.push({ art: "gesamt", zeile: -1, runde: 1, dauer: gesamt });
  } else {
    // Ohne "runden" geht es so lange von vorn los, bis die Zeit um ist
    const runden = t.runden ? sek(t.runden) : Infinity;
    let rest = t.runden ? Infinity : gesamt;
    for (let r = 1; r <= runden && rest > 0; r++) {
      for (let i = 0; i < c.uebungen.length && rest > 0; i++) {
        const dauer = Math.min(sek(Array.isArray(t.uebung) ? t.uebung[i] : t.uebung), rest);
        rest -= dauer;
        liste.push({ art: istPause(c.uebungen[i]) ? "pause" : "uebung", zeile: i, runde: r, dauer });
        if (t.pause) liste.push({ art: "pause", zeile: -1, runde: r, dauer: sek(t.pause) });
      }
    }
    // Nach der letzten Übung braucht es keine Pause mehr
    while (liste.at(-1).art === "pause") liste.pop();
  }
  if (warm) liste.unshift({ art: "warm", zeile: -1, runde: 0, dauer: warm });
  liste.unshift({ art: "bereit", zeile: -1, runde: 0, dauer: VORLAUF });
  let ab = 0;
  for (const p of liste) { p.ab = ab; ab += p.dauer; }
  return liste;
}

// ---------- Töne ----------
let klang = null;
// iPhones erlauben Töne erst nach einer Berührung
function klangFrei() {
  try {
    if (!klang) {
      if (navigator.audioSession) navigator.audioSession.type = "ambient"; // Musik läuft weiter
      klang = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (klang.state !== "running") klang.resume();
  } catch { /* kein Ton möglich */ }
}
for (const n of ["pointerup", "touchend", "keyup"]) document.addEventListener(n, klangFrei, { passive: true });

function ton(hoehe, laenge, spaeter = 0) {
  if (!klang || klang.state !== "running") return;
  const t = klang.currentTime + spaeter, o = klang.createOscillator(), g = klang.createGain();
  o.frequency.value = hoehe;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(.35, t + .01);
  g.gain.setValueAtTime(.35, t + laenge - .04);
  g.gain.linearRampToValueAtTime(0, t + laenge);
  o.connect(g).connect(klang.destination);
  o.start(t);
  o.stop(t + laenge);
}

// ---------- Bildschirm anlassen ----------
let wachhalter = null;
async function wach(an) {
  try {
    if (an && !wachhalter && !document.hidden) {
      wachhalter = await navigator.wakeLock.request("screen");
      wachhalter.addEventListener("release", () => { wachhalter = null; });
      if (!uhr.takt) wach(false); // inzwischen angehalten
    } else if (!an && wachhalter) {
      await wachhalter.release();
    }
  } catch { /* nicht unterstützt */ }
}

// ---------- Uhr ----------
// Gerechnet wird mit der echten Uhrzeit. So stimmt die Zeit auch, wenn das Handy kurz gesperrt war.
const uhr = { c: null, plan: [], basis: 0, angehalten: null, takt: 0, abschnitt: -1, sekunde: -1, merken: () => {} };
const el = (id) => document.getElementById(id);

// Zustände: start, laeuft, pause, geschafft
function setzeZustand(z) {
  el("fund").dataset.zustand = z;
  if (z !== "laeuft") {
    el("fertig-text").textContent = { start: "Start", pause: "Weiter", geschafft: "Geschafft" }[z];
  }
  el("fertig").setAttribute("aria-label", {
    start: "Timer starten", laeuft: "Timer anhalten", pause: "Timer fortsetzen", geschafft: "Gedrückt halten, wenn du es geschafft hast",
  }[z]);
}
const zustand = () => el("fund").dataset.zustand;

function anzeigeLeeren() {
  clearInterval(uhr.takt);
  uhr.takt = 0;
  uhr.abschnitt = -1;
  uhr.sekunde = -1;
  wach(false);
  const fund = el("fund"), ring = fund.querySelector(".ring");
  delete fund.dataset.abschnitt;
  ring.style.transition = "none";
  ring.style.strokeDashoffset = 101;
  el("t-status").textContent = "";
  el("z-warm").classList.remove("aktiv");
  for (const li of el("z-liste").children) li.classList.remove("aktiv", "gleich");
}

function timerNeu(c) {
  anzeigeLeeren();
  uhr.c = c;
  uhr.plan = plan(c);
  uhr.angehalten = null;
  setzeZustand("start");
}

function timerStart() {
  uhr.basis = Date.now();
  uhr.angehalten = null;
  timerLaufen();
}
function timerLaufen() {
  if (uhr.angehalten !== null) uhr.basis += Date.now() - uhr.angehalten;
  uhr.angehalten = null;
  uhr.sekunde = -1;
  setzeZustand("laeuft");
  clearInterval(uhr.takt);
  uhr.takt = setInterval(zeigeUhr, 100);
  wach(true);
  zeigeUhr();
  uhr.merken({ basis: uhr.basis, angehalten: null });
}
function timerAnhalten() {
  uhr.angehalten = Date.now();
  clearInterval(uhr.takt);
  uhr.takt = 0;
  wach(false);
  setzeZustand("pause");
  uhr.merken({ basis: uhr.basis, angehalten: uhr.angehalten });
}
// Zeit um, vorzeitig beendet oder ohne Timer trainiert
function timerFertig(mitTon) {
  anzeigeLeeren();
  setzeZustand("geschafft");
  uhr.merken({ fertig: true });
  if (mitTon) {
    for (const s of [0, .22, .44]) ton(1050, s === .44 ? .5 : .14, s);
    navigator.vibrate?.([120, 80, 120, 80, 300]);
  }
}
// Nach dem Neuladen der Seite dort weitermachen, wo die Uhr steht
function timerWieder(merk) {
  if (merk.fertig) { timerFertig(false); return; }
  uhr.basis = merk.basis;
  uhr.angehalten = merk.angehalten;
  if (merk.angehalten === null) { timerLaufen(); return; }
  zeigeUhr();
  setzeZustand("pause");
}

function zeigeUhr() {
  const vorbei = ((uhr.angehalten ?? Date.now()) - uhr.basis) / 1000;
  const n = uhr.plan.findIndex((p) => vorbei < p.ab + p.dauer);
  if (n < 0) { timerFertig(true); return; }
  const p = uhr.plan[n], rest = p.ab + p.dauer - vorbei, sekunde = Math.ceil(rest);

  const ring = el("fertig").querySelector(".ring");
  ring.style.transition = "none";
  ring.style.strokeDashoffset = 101 - rest / p.dauer * 101;

  if (n !== uhr.abschnitt) {
    const wechsel = uhr.abschnitt >= 0;
    uhr.abschnitt = n;
    zeigeAbschnitt(p, n);
    if (wechsel) {
      ton(p.art === "pause" ? 520 : 1050, .4);
      navigator.vibrate?.(p.art === "pause" ? 120 : 300);
    }
  }
  if (sekunde !== uhr.sekunde) {
    uhr.sekunde = sekunde;
    if (sekunde <= 3 && uhr.takt) ton(780, .09);
    const text = p.dauer > 60 || sekunde >= 60 ? `${Math.floor(sekunde / 60)}:${String(sekunde % 60).padStart(2, "0")}` : String(sekunde);
    el("fertig-text").textContent = text;
    el("fertig-text").classList.toggle("lang", text.length > 2);
  }
}

function zeigeAbschnitt(p, n) {
  const zeilen = [...el("z-liste").children], runden = uhr.plan.at(-1).runde;
  // Bei einer eingeschobenen Pause wird die nächste Übung schon angedeutet
  const danach = uhr.plan.slice(n + 1).find((q) => q.art === "uebung");
  const gleich = p.zeile < 0 && p.art !== "gesamt" && danach ? danach.zeile : -1;
  zeilen.forEach((li, i) => {
    li.classList.toggle("aktiv", i === p.zeile);
    li.classList.toggle("gleich", i === gleich);
  });
  el("z-warm").classList.toggle("aktiv", p.art === "warm");
  el("fund").dataset.abschnitt = p.art;
  const name = (q) => menge(uhr.c.uebungen[q.zeile]);
  const runde = runden > 1 ? `Runde ${p.runde} von ${runden}` : "";
  el("t-status").textContent = {
    bereit: "Mach dich bereit",
    warm: "Aufwärmen",
    gesamt: "",
    pause: p.zeile < 0 && danach ? `Pause, gleich ${name(danach)}` : runde || "Pause",
    uebung: runde || (danach ? `Danach: ${name(danach)}` : "Letzte Übung"),
  }[p.art];
}

document.addEventListener("visibilitychange", () => { if (!document.hidden && uhr.takt) { wach(true); zeigeUhr(); } });
