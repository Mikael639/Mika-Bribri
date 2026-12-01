// ================================================================
//  LA PLUME ET LES PAPILLONS (repris de la carte des 20 ans)
//  La lettre s'écrit mot par mot, la plume suit l'encre, des papillons
//  voltigent autour. Toucher la lettre l'affiche d'un coup.
// ================================================================
export function ecrireLettre(lettre, aide) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // chaque mot devient un seul élément (léger pour le téléphone) ; le texte complet reste lisible par un lecteur d'écran
  const mots = [];
  const complet = [];
  lettre.querySelectorAll("p").forEach((p) => {
    const texte = p.textContent.replace(/\s+/g, " ").trim();
    complet.push(texte);
    p.textContent = "";
    p.setAttribute("aria-hidden", "true");
    const liste = texte.split(" ");
    liste.forEach((m, i) => {
      const s = document.createElement("span");
      s.className = "ch";
      s.textContent = m;
      if (i === liste.length - 1) s.dataset.fin = "1";
      p.appendChild(s);
      if (i < liste.length - 1) p.appendChild(document.createTextNode(" "));
      mots.push(s);
    });
  });
  const sr = document.createElement("div");
  sr.className = "sr-only";
  sr.textContent = complet.join(" ");
  lettre.appendChild(sr);
  lettre.classList.add("is-prete");

  // ---------- la plume d'oie (pointe dorée, petit cœur rose) ----------
  const plume = document.createElement("div");
  plume.className = "pen";
  plume.setAttribute("aria-hidden", "true");
  plume.innerHTML = dessinPlume();
  lettre.appendChild(plume);

  let pointe = null, n = 0, minuteur = 0, defilementManuel = false, dernierSuivi = 0;

  function placer(leve, ms) {
    if (!pointe) return;
    const l = lettre.getBoundingClientRect(), c = pointe.getBoundingClientRect();
    plume.style.transitionDuration = "0.4s, " + (ms || 70) + "ms";
    plume.style.transform = `translate3d(${(c.right - l.left - 40).toFixed(1)}px,${(c.top + c.height * 0.72 - l.top - 86).toFixed(1)}px,0)`;
    plume.classList.toggle("is-lift", !!leve);
  }
  function rangerPlume() {
    aide.classList.remove("is-on");
    const m = /translate3d\(([-\d.]+)px,\s*([-\d.]+)px/.exec(plume.style.transform || "");
    plume.style.transitionDuration = "";
    if (m) plume.style.transform = `translate(${+m[1] + 60}px,${+m[2] - 40}px) rotate(12deg)`;
    plume.classList.add("is-leaving");
    plume.classList.remove("is-on", "is-lift");
  }
  function suivre() {
    const t = Date.now();
    if (defilementManuel || t - dernierSuivi < 900 || !pointe) return;
    const r = pointe.getBoundingClientRect();
    if (r.bottom > innerHeight * 0.7) { dernierSuivi = t; scrollBy({ top: r.bottom - innerHeight * 0.45, behavior: "smooth" }); }
  }
  function etape() {
    if (n >= mots.length) { pointe = null; rangerPlume(); return; }
    const c = mots[n++], mot = c.textContent;
    const duree = 40 + mot.length * 36; // environ 24 lettres par seconde
    c.style.transitionDuration = duree + "ms";
    c.classList.add("on");
    pointe = c;
    const dernier = mot.charAt(mot.length - 1);
    let attente = duree;
    if (c.dataset.fin) attente += 650;
    else if (/[.!?…]/.test(dernier)) attente += 320;
    else if (/[,;:]/.test(dernier)) attente += 150;
    if (n === 1) { plume.classList.add("is-on"); aide.classList.add("is-on"); papillons(); }
    placer(attente >= duree + 300, duree);
    suivre();
    minuteur = setTimeout(etape, attente);
  }
  function toutAfficher() {
    clearTimeout(minuteur);
    mots.forEach((m) => { m.style.transitionDuration = "0ms"; m.classList.add("on"); });
    n = mots.length; pointe = null; rangerPlume();
  }

  // ---------- les papillons ----------
  function papillons() {
    const couleurs = [["#FF8FBE", "#FFD0E2"], ["#7FE0B4", "#D2F7E6"], ["#F2C46D", "#FFE7B5"], ["#FF8FBE", "#FFD0E2"]];
    const vols = couleurs.map(([a, b], i) => {
      const el = document.createElement("div");
      el.className = "papillon";
      el.setAttribute("aria-hidden", "true");
      const aile = `<path d="M20 18C14 2 1 0 2 10c0 8 10 11 18 8z" fill="${a}"/><path d="M20 19C12 21 5 28 9 32c4 3 10-4 11-13z" fill="${b}"/>`;
      el.innerHTML = `<svg viewBox="0 0 40 36"><g class="aile">${aile}</g><g transform="translate(40 0) scale(-1 1)"><g class="aile">${aile}</g></g><ellipse cx="20" cy="19" rx="1.4" ry="9" fill="#3A1D40"/><path d="M20 11q-3-6-6-7M20 11q3-6 6-7" stroke="#F6E8D6" stroke-width=".8" fill="none"/></svg>`;
      el.style.setProperty("--taille", 24 + ((i * 7) % 12) + "px");
      el.style.setProperty("--retard", -i * 0.13 + "s");
      lettre.appendChild(el);
      return { el, cote: i % 2 ? 1 : -1, phase: i * 1.7, vitesse: 0.5 + i * 0.12, decalage: (i - 1.5) * 70, y: 0 };
    });
    let hauteurPlume = 0;
    const voler = (ms) => {
      if (!lettre.isConnected) return;
      const t = ms / 1000, largeur = lettre.clientWidth;
      if (pointe) hauteurPlume = pointe.offsetTop;
      vols.forEach((v) => {
        v.y += (hauteurPlume + v.decalage - v.y) * 0.02;
        const bord = v.cote < 0 ? 4 : largeur - 34;
        const x = bord + Math.sin(t * v.vitesse + v.phase) * 22 - v.cote * Math.max(0, Math.sin(t * 0.23 + v.phase)) * largeur * 0.12;
        const y = v.y + Math.sin(t * v.vitesse * 1.9 + v.phase) * 26;
        const penche = Math.cos(t * v.vitesse + v.phase) * 18;
        v.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${penche.toFixed(1)}deg)`;
        v.el.style.opacity = "1";
      });
      requestAnimationFrame(voler);
    };
    requestAnimationFrame(voler);
  }

  // ---------- démarrage ----------
  if (reduce || !("IntersectionObserver" in window)) { toutAfficher(); return; }
  ["touchstart", "wheel", "keydown"].forEach((e) => addEventListener(e, () => { if (n > 0 && n < mots.length) defilementManuel = true; }, { passive: true }));
  addEventListener("resize", () => { if (n > 0 && n < mots.length) placer(false); });
  lettre.addEventListener("click", () => { if (n > 0 && n < mots.length) toutAfficher(); });
  const guet = new IntersectionObserver((es) => {
    if (es[0].isIntersecting) { guet.disconnect(); minuteur = setTimeout(etape, 600); }
  }, { threshold: 0, rootMargin: "0px 0px -30% 0px" });
  guet.observe(lettre);
}

function dessinPlume() {
  const bez = (t) => {
    const P = [[40, 76], [28, 52], [40, 20], [54, -6]], u = 1 - t;
    const pos = (k) => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k];
    const der = (k) => 3 * u * u * (P[1][k] - P[0][k]) + 6 * u * t * (P[2][k] - P[1][k]) + 3 * t * t * (P[3][k] - P[2][k]);
    const x = pos(0), y = pos(1), dx = der(0), dy = der(1), l = Math.hypot(dx, dy);
    return { x, y, tx: dx / l, ty: dy / l, nx: -dy / l, ny: dx / l };
  };
  const T0 = 0.2, N = 34, W = 17, G = [], D = [];
  let barbes = "";
  const largeur = (t, cote) => { const k = (t - T0) / (1 - T0); return W * (cote > 0 ? 1 : 0.62) * Math.sin(Math.PI * Math.pow(k, 0.72)) * (0.85 + 0.15 * Math.cos(k * 9)) || 0; };
  const pt = (q) => q[0].toFixed(1) + "," + q[1].toFixed(1);
  for (let i = 0; i <= N; i++) {
    const t = T0 + ((1 - T0) * i) / N, p = bez(t);
    G.push([p.x + p.nx * largeur(t, 1), p.y + p.ny * largeur(t, 1)]);
    D.push([p.x - p.nx * largeur(t, -1), p.y - p.ny * largeur(t, -1)]);
    if (i > 1 && i < N) barbes += "M" + pt([p.x, p.y]) + "L" + pt([G[i][0] + p.tx * 3.2, G[i][1] + p.ty * 3.2]) + "M" + pt([p.x, p.y]) + "L" + pt([D[i][0] + p.tx * 3.2, D[i][1] + p.ty * 3.2]);
  }
  const contour = "M" + G.map(pt).join("L") + "L" + D.slice().reverse().map(pt).join("L") + "Z";
  const tige = "M40,80 C28,52 40,20 54,-6";
  return `<svg viewBox="0 0 96 90"><defs>
    <linearGradient id="qVane" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#7A4B30"/><stop offset="0.5" stop-color="#C99A6E"/><stop offset="1" stop-color="#F6E8D6"/></linearGradient>
    <linearGradient id="qGold" x1="0" x2="1"><stop offset="0" stop-color="#9C6B17"/><stop offset="0.5" stop-color="#FBE29A"/><stop offset="1" stop-color="#8F5F12"/></linearGradient></defs>
    <g transform="rotate(30 40 86)">
      <path d="${contour}" fill="url(#qVane)" stroke="#6B4226" stroke-width="0.7" stroke-linejoin="round"/>
      <path d="${barbes}" fill="none" stroke="#5A3A2A" stroke-width="0.45" stroke-linecap="round" opacity="0.6"/>
      <path d="${tige}" fill="none" stroke="#F3E3CF" stroke-width="1.9" stroke-linecap="round"/>
      <path d="${tige}" fill="none" stroke="#8A5A3A" stroke-width="0.4" opacity="0.8"/>
      <path transform="translate(42.5 28) scale(.55)" d="M0 9C0 9-10 2-10-3C-10-7-7-9-4.5-9-2.5-9-1-8 0-6 1-8 2.5-9 4.5-9 7-9 10-7 10-3 10 2 0 9 0 9Z" fill="#FF8FBE"/>
      <path d="M35.5,74 L44.5,74 C44,78 42,82 40,86 C38,82 36,78 35.5,74 Z" fill="url(#qGold)" stroke="#7A520F" stroke-width="0.4"/>
      <path d="M40,85.5 L40,77" stroke="#4E3408" stroke-width="0.6"/><circle cx="40" cy="76.4" r="1" fill="#4E3408"/>
    </g></svg>`;
}
