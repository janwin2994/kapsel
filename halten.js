"use strict";
// Gedrückt halten füllt den Ring. Danach teilt sich die Scheibe und gibt die Challenge frei.

const HALTEN = 1100; // so lange muss gehalten werden, in Millisekunden
// Dauer der Übergänge in Millisekunden
const TEMPO = { innehalten: 300, oeffnen: 1400, schliessen: 800 };
const RUHIG = matchMedia("(prefers-reduced-motion: reduce)").matches;

function halteKnopf(knopf, { beiFertig, beiAbbruch }) {
  const ring = knopf.querySelector(".ring"), scheibe = knopf.querySelector(".scheibe");
  let start = 0, bild = 0, gesperrt = false;

  function takt(jetzt) {
    const p = Math.min(Math.max(jetzt - start, 0) / HALTEN, 1);
    ring.style.strokeDashoffset = 101 - p * 101;
    scheibe.style.transform = `scale(${1 - p * .08})`;
    if (p < 1) bild = requestAnimationFrame(takt);
    else fertig();
  }
  function los() {
    if (bild || gesperrt) return;
    start = performance.now();
    ring.style.transition = "none";
    knopf.classList.add("aktiv");
    bild = requestAnimationFrame(takt);
  }
  function stopp() {
    cancelAnimationFrame(bild);
    bild = 0;
    knopf.classList.remove("aktiv");
    ring.style.transition = "stroke-dashoffset .4s";
    ring.style.strokeDashoffset = 101;
    scheibe.style.transform = "";
  }
  function loslassen() {
    if (!bild) return;
    stopp();
    beiAbbruch?.();
  }
  async function fertig() {
    if (gesperrt) return;
    gesperrt = true;
    cancelAnimationFrame(bild);
    bild = 0;
    navigator.vibrate?.(30);
    // Der volle Ring bleibt kurz stehen
    ring.style.strokeDashoffset = 0;
    await new Promise((r) => setTimeout(r, RUHIG ? 1 : TEMPO.innehalten));
    const offen = beiFertig();
    stopp();
    await offen;
    gesperrt = false;
  }

  knopf.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    knopf.setPointerCapture(e.pointerId);
    los();
  });
  for (const n of ["pointerup", "pointercancel", "blur"]) knopf.addEventListener(n, loslassen);
  const taste = (e) => e.key === " " || e.key === "Enter";
  knopf.addEventListener("keydown", (e) => { if (taste(e)) { e.preventDefault(); if (!e.repeat) los(); } });
  knopf.addEventListener("keyup", (e) => { if (taste(e)) { e.preventDefault(); loslassen(); } });
  // Vorlese-Programme können nicht halten und lösen nur einen Klick ohne Zeiger aus
  knopf.addEventListener("click", (e) => { if (e.detail === 0 && !bild) fertig(); });
  knopf.addEventListener("contextmenu", (e) => e.preventDefault());
}

// ---------- Zettel ----------
const element = (id) => document.getElementById(id);

function zettelAuf(c) {
  const fund = element("fund"), zettel = element("zettel");
  const geraet = c.ausruestung.map((a) => NAMEN[a]).join(" und ");
  element("z-info").textContent =
    `${c.zeit} Minuten${c.ort.includes("drinnen") ? "" : " draußen"}${geraet ? ", " + geraet : ""}`;
  element("z-titel").textContent = c.titel;
  element("z-warm").textContent = c.aufwaermen ? "Aufwärmen: " + menge(c.aufwaermen) : "";
  element("z-warm").hidden = !c.aufwaermen;
  element("z-liste").replaceChildren(...c.uebungen.map((u) => {
    const zeile = document.createElement("li");
    zeile.textContent = menge(u);
    return zeile;
  }));
  element("z-ablauf").textContent = menge(c.ablauf);
  const s = document.querySelector(".scheibe").getBoundingClientRect();
  fund.hidden = false;
  document.querySelector("main").inert = true;
  element("z-titel").focus({ preventScroll: true });

  // Die beiden Hälften liegen genau auf der Scheibe und gleiten von dort auseinander
  const z = zettel.getBoundingClientRect();
  const dy = s.top + s.height / 2 - (z.top + z.height / 2);
  const zeit = { duration: RUHIG ? 1 : TEMPO.oeffnen, easing: "cubic-bezier(.6, 0, .2, 1)", fill: "both" };
  for (const [klasse, seite] of [[".oben", -1], [".unten", 1]]) {
    const h = fund.querySelector(klasse);
    Object.assign(h.style, { width: `${s.width}px`, height: `${s.height / 2}px`, left: `${s.left}px`, top: `${s.top + (seite > 0 ? s.height / 2 : 0)}px` });
    h.animate([{ transform: "none", opacity: 1 }, { opacity: 1, offset: .35 }, { opacity: 0, offset: .8 }, { transform: `translateY(${seite * z.height / 2 - dy}px)`, opacity: 0 }], zeit);
  }
  return zettel.animate(
    [{ transform: `translateY(${dy}px) scale(.5, 0)`, opacity: 0 }, { opacity: 1, offset: .3 }, { transform: "none", opacity: 1 }],
    { ...zeit, fill: "backwards" }).finished;
}

async function zettelZu(geschafft) {
  const zeit = { duration: RUHIG ? 1 : TEMPO.schliessen, easing: "cubic-bezier(.5, 0, .7, .4)", fill: "forwards" };
  const weg = element("zettel").animate(
    [{ transform: "none", opacity: 1 }, { transform: `translateY(${geschafft ? -90 : 50}px) scale(.94)`, opacity: 0 }], zeit);
  await weg.finished;
  element("fund").hidden = true;
  weg.cancel();
  document.querySelector("main").inert = false;
}
