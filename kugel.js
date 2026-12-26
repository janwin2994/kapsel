"use strict";
// Glaskugel mit Kapseln. Gedrückt halten füllt den Ring, danach fällt eine Kapsel heraus.

const HALTEN = 1100; // so lange muss gehalten werden, in Millisekunden
const FARBEN = ["#f2a27e", "#f3d38a", "#e77f73", "#f3ead6", "#9cc7a4"];
const RUHIG = matchMedia("(prefers-reduced-motion: reduce)").matches;

function kapselBild(r, farbe) {
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.innerHTML = `<circle r="${r}" fill="#fff" fill-opacity=".13"/>
    <path d="M${-r} 0a${r} ${r} 0 0 0 ${2 * r} 0z" fill="${farbe}"/>
    <circle r="${r}" fill="none" stroke="#fff" stroke-opacity=".35"/>`;
  return g;
}

function kugel(knopf, { beiFertig, beiAbbruch }) {
  knopf.innerHTML = `<svg viewBox="0 0 240 240" aria-hidden="true">
    <circle class="glas" cx="120" cy="120" r="104"/><g class="kapseln"></g>
    <path class="glanz" d="M46 82a84 84 0 0 1 36-37"/>
    <circle class="spur" cx="120" cy="120" r="115"/>
    <circle class="ring" cx="120" cy="120" r="115" pathLength="100" transform="rotate(-90 120 120)"/></svg>`;
  const ring = knopf.querySelector(".ring");
  const ebene = knopf.querySelector(".kapseln");
  const R = 16.5, RAND = 103 - R;

  // ---------- Physik: Kapseln fallen, stoßen sich ab und bleiben im Glas ----------
  let kapseln = [], schritte = 0, laeuft = false, kraft = 0;
  function neu(x, y, i) {
    const farbe = FARBEN[i % FARBEN.length], bild = kapselBild(R, farbe);
    ebene.append(bild);
    kapseln.push({ x, y, px: x, py: y, w: Math.random() * 360, farbe, bild });
  }
  function schritt() {
    for (const a of kapseln) {
      const vx = (a.x - a.px) * .985, vy = (a.y - a.py) * .985;
      a.px = a.x; a.py = a.y;
      // Beim Halten zieht ein Wirbel die Kapseln im Kreis
      a.x += vx - (a.y - 120) * kraft * .004;
      a.y += vy + (a.x - 120) * kraft * .004 + .2;
      a.w += vx * 2.6;
    }
    for (let n = 0; n < 5; n++) {
      for (let i = 0; i < kapseln.length; i++) for (let j = i + 1; j < kapseln.length; j++) {
        const a = kapseln[i], b = kapseln[j], dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || .01, nah = 2 * R - d;
        if (nah > 0) { const s = nah / d / 2; a.x -= dx * s; a.y -= dy * s; b.x += dx * s; b.y += dy * s; }
      }
      for (const a of kapseln) {
        const dx = a.x - 120, dy = a.y - 120, d = Math.hypot(dx, dy);
        if (d > RAND) { a.x = 120 + dx / d * RAND; a.y = 120 + dy / d * RAND; }
      }
    }
  }
  function male() {
    for (const a of kapseln) a.bild.setAttribute("transform", `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${a.w.toFixed(1)})`);
  }
  function bewege(anzahl) {
    if (RUHIG) { for (let i = 0; i < anzahl; i++) schritt(); male(); return; }
    schritte = Math.max(schritte, anzahl);
    if (laeuft) return;
    laeuft = true;
    let vorher = performance.now(), rest = 0;
    requestAnimationFrame(function bild(jetzt) {
      rest = Math.min(rest + jetzt - vorher, 50); vorher = jetzt;
      while (rest >= 16) { schritt(); rest -= 16; schritte--; }
      male();
      if (schritte > 0) requestAnimationFrame(bild); else laeuft = false;
    });
  }
  for (let i = 0; i < 18; i++) neu(56 + (i % 5) * 32 + Math.random() * 3, 60 + Math.floor(i / 5) * 34, i);
  for (let i = 0; i < 400; i++) schritt();
  male();

  // ---------- Gedrückt halten ----------
  let start = 0, bild = 0, gesperrt = false, naechste = 18;
  function takt(jetzt) {
    const p = Math.min(Math.max(jetzt - start, 0) / HALTEN, 1);
    ring.style.strokeDashoffset = 101 - p * 101;
    knopf.style.transform = `scale(${1 - p * .05})`;
    if (!RUHIG) { kraft = p; bewege(200); }
    if (p < 1) bild = requestAnimationFrame(takt);
    else { stopp(); ziehe(); }
  }
  function los() {
    if (bild || gesperrt) return;
    start = performance.now();
    ring.style.transition = "none";
    bild = requestAnimationFrame(takt);
  }
  function stopp() {
    cancelAnimationFrame(bild);
    bild = 0; kraft = 0;
    ring.style.transition = "stroke-dashoffset .3s";
    ring.style.strokeDashoffset = 101;
    knopf.style.transform = "";
  }
  function loslassen() {
    if (!bild) return;
    stopp();
    beiAbbruch?.();
  }
  async function ziehe() {
    if (gesperrt) return;
    gesperrt = true;
    navigator.vibrate?.(30);
    const a = kapseln.reduce((p, q) => (q.y > p.y ? q : p));
    kapseln = kapseln.filter((k) => k !== a);
    // Die unterste Kapsel fällt durch das Glas nach unten
    await a.bild.animate(
      [{ transform: `translate(${a.x}px, ${a.y}px)` }, { transform: `translate(120px, 290px) rotate(90deg)`, opacity: 1, offset: .9 }, { transform: "translate(120px, 300px) rotate(90deg)", opacity: 0 }],
      { duration: RUHIG ? 1 : 420, easing: "ease-in", fill: "forwards" }).finished;
    a.bild.remove();
    neu(120, 34, naechste++);
    bewege(220);
    await beiFertig(a.farbe);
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
  knopf.addEventListener("click", (e) => { if (e.detail === 0 && !bild) ziehe(); });
  knopf.addEventListener("contextmenu", (e) => e.preventDefault());
}

// ---------- Zettel: Kapsel klappt auf und gibt die Challenge frei ----------
function zettelAuf(farbe, c) {
  const fund = document.getElementById("fund"), zettel = document.getElementById("zettel");
  const zusatz = [...c.ausruestung.map((a) => NAMEN[a])].join(" und ");
  document.getElementById("z-info").textContent =
    `${c.zeit} Minuten${c.ort.includes("drinnen") ? "" : " draußen"}${zusatz ? ", " + zusatz : ""}`;
  document.getElementById("z-titel").textContent = c.titel;
  document.getElementById("z-text").textContent = c.text;
  fund.style.setProperty("--farbe", farbe);
  fund.hidden = false;
  document.querySelector("main").inert = true;
  document.getElementById("z-titel").focus({ preventScroll: true });

  const zeit = { duration: RUHIG ? 1 : 750, easing: "ease-out" };
  const h = zettel.offsetHeight / 2;
  const klappe = (s) => [{ transform: `translateY(${s * h + 160}px) scale(.4)` }, { transform: `translateY(${s * h}px)`, offset: .5 }, { transform: "none" }];
  fund.querySelector(".oben").animate(klappe(1), zeit);
  fund.querySelector(".unten").animate(klappe(-1), zeit);
  return zettel.animate([{ transform: "scaleY(0)", opacity: 0 }, { transform: "scaleY(0)", opacity: 0, offset: .5 }, { transform: "none", opacity: 1 }], zeit).finished;
}
function zettelZu() {
  document.getElementById("fund").hidden = true;
  document.querySelector("main").inert = false;
}
