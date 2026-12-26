"use strict";
// Gedrückt halten füllt den Ring. Danach teilt sich die Scheibe und gibt die Challenge frei.

const HALTEN = 1100; // so lange muss gehalten werden, in Millisekunden
// Dauer der Übergänge in Millisekunden
const TEMPO = { innehalten: 300, fahrt: 1400, zurueck: 900, lob: 1100 };
const RUHIG = matchMedia("(prefers-reduced-motion: reduce)").matches;

function halteKnopf(knopf, { beiFertig, beiAbbruch, darf = () => true }) {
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
    if (bild || gesperrt || !darf()) return;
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
    if (gesperrt || !darf()) return;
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
  knopf.addEventListener("keydown", (e) => { if (taste(e) && darf()) { e.preventDefault(); if (!e.repeat) los(); } });
  knopf.addEventListener("keyup", (e) => { if (taste(e) && darf()) { e.preventDefault(); loslassen(); } });
  // Vorlese-Programme können nicht halten und lösen nur einen Klick ohne Zeiger aus
  knopf.addEventListener("click", (e) => { if (e.detail === 0 && !bild) fertig(); });
  knopf.addEventListener("contextmenu", (e) => e.preventDefault());
}

// ---------- Challenge im Vollbild ----------
const element = (id) => document.getElementById(id);
const warte = (ms) => new Promise((r) => setTimeout(r, ms));

// "10 Aufstiege" wird zu großer Zahl und Text, "Gerade Minute: 6 Liegestütze" bekommt eine Zusatzzeile
function zeileFuer(text) {
  const li = document.createElement("li");
  let zusatz = "", m = text.match(/^([^:]+): (\d+ [^,]+)$/);
  if (m) [, zusatz, text] = m;
  m = text.match(/^(\d+)(-mal)? (.+)$/);
  const neu = (klasse, inhalt) => { const s = document.createElement("span"); s.className = klasse; s.textContent = inhalt; return s; };
  if (m) {
    const rest = m[2] ? m[3][0].toUpperCase() + m[3].slice(1) : m[3];
    li.append(neu("zahl", m[1]), document.createTextNode(" "));
    const w = neu("wort", rest);
    if (zusatz) w.append(neu("zusatz", zusatz));
    li.append(w);
  } else {
    li.append(neu("wort allein", text));
  }
  if (istPause(text)) li.classList.add("pause");
  return li;
}

// Die Scheibe fährt von der Mitte nach unten und deckt dabei die Übungen auf
function fahrt(dauer, rueckwaerts) {
  const knopf = element("fertig"), blatt = element("blatt");
  const von = element("halten").getBoundingClientRect(), nach = knopf.getBoundingClientRect(), b = blatt.getBoundingClientRect();
  const y0 = von.top + von.height / 2, y1 = nach.top + nach.height / 2;
  const dx = von.left + von.width / 2 - (nach.left + nach.width / 2);
  const zeit = { duration: RUHIG ? 1 : dauer, easing: "cubic-bezier(.55, 0, .2, 1)", fill: "both", direction: rueckwaerts ? "reverse" : "normal" };
  return [
    knopf.animate([{ transform: `translate(${dx}px, ${y0 - y1}px) scale(${von.width / nach.width})` }, { transform: "none" }], zeit),
    element("fertig-text").animate([{ opacity: 0 }, { opacity: 0, offset: .5 }, { opacity: 1 }], zeit),
    document.querySelector(".links").animate([{ opacity: 0 }, { opacity: 0, offset: .7 }, { opacity: 1 }], zeit),
    blatt.animate([
      { opacity: 0, clipPath: `inset(0 -40px ${b.bottom - y0}px -40px)` }, { opacity: 1, offset: .35 },
      { opacity: 1, clipPath: `inset(0 -40px ${b.bottom - y1}px -40px)` }], zeit),
  ];
}

async function zettelAuf(c, uhrstand) {
  const geraet = c.ausruestung.map((a) => NAMEN[a]).join(" und ");
  element("z-info").textContent =
    `${c.zeit} Minuten${c.ort.includes("drinnen") ? "" : " draußen"}${geraet ? ", " + geraet : ""}`;
  element("z-titel").textContent = c.titel;
  element("z-warm").textContent = c.aufwaermen ? "Aufwärmen: " + menge(c.aufwaermen) : "";
  element("z-warm").hidden = !c.aufwaermen;
  const zeilen = c.uebungen.map((u) => zeileFuer(menge(u)));
  element("z-liste").replaceChildren(...zeilen);
  element("z-liste").classList.toggle("ohne-zahl", !zeilen.some((z) => z.querySelector(".zahl")));
  element("z-liste").classList.toggle("viel", zeilen.length > 3);
  element("z-ablauf").textContent = menge(c.ablauf);
  timerNeu(c);
  element("fund").hidden = false;
  element("fund").scrollTop = 0;
  document.querySelector("main").inert = true;
  element("z-titel").focus({ preventScroll: true });
  const laufend = fahrt(TEMPO.fahrt, false);
  await Promise.all(laufend.map((a) => a.finished));
  laufend.forEach((a) => a.cancel());
  if (uhrstand) timerWieder(uhrstand);
}

// lob: Texte, die nacheinander in der Scheibe erscheinen, zum Beispiel "+20" und "4 Tage"
async function zettelZu(lob = []) {
  const text = element("fertig-text"), fund = element("fund");
  if (lob.length) fund.classList.add("lob");
  for (const t of lob) {
    text.textContent = t;
    text.animate([{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "none" }], { duration: RUHIG ? 1 : 300, easing: "ease-out" });
    await warte(TEMPO.lob);
  }
  fund.scrollTop = 0;
  const laufend = fahrt(TEMPO.zurueck, true);
  await Promise.all(laufend.map((a) => a.finished));
  fund.hidden = true;
  fund.classList.remove("lob");
  laufend.forEach((a) => a.cancel());
  document.querySelector("main").inert = false;
}
