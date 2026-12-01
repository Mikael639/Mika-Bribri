// ================================================================
//  LES AFFICHES DESSINÉES (en attendant de vraies illustrations)
//  Une petite scène par fête, au format 16:9, dans nos couleurs.
//  Une photo (champ « affiche ») passe toujours avant le dessin.
// ================================================================
const neige = (n, h = 180, seed = 1) =>
  Array.from({ length: n }, (_, i) => {
    const x = (i * 73 + seed * 31) % 320, y = (i * 41 + seed * 17) % h, r = 0.8 + ((i * 7) % 3) * 0.5;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${0.35 + ((i * 13) % 5) / 10}"/>`;
  }).join("");

const svg = (fond, corps) =>
  `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${fond}${corps}</svg>`;

// un ciel en dégradé (couleur du haut → couleur du bas)
const ciel = (a, b) => {
  const id = "c" + (a + b).replace(/#/g, "");
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="180" fill="url(#${id})"/>`;
};

// un sapin décoré, réutilisé
const sapin = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-6" y="62" width="12" height="14" rx="2" fill="#6B4A36"/>
  <path d="M0 22 L40 66 Q0 74 -40 66Z" fill="#1C7B5A"/><path d="M0 4 L32 44 Q0 51 -32 44Z" fill="#24916A"/><path d="M0 -14 L22 20 Q0 26 -22 20Z" fill="#2FA77A"/>
  <path d="M-28 42 Q0 52 28 40 M-36 64 Q0 76 36 62" stroke="#F2C46D" stroke-width="1.6" stroke-dasharray=".1 5" stroke-linecap="round" fill="none"/>
  <circle cx="-12" cy="30" r="3.4" fill="#FF7EB6"/><circle cx="14" cy="36" r="3.4" fill="#F2C46D"/><circle cx="-18" cy="56" r="3.6" fill="#B8A4F0"/><circle cx="20" cy="58" r="3.6" fill="#FF7EB6"/><circle cx="2" cy="12" r="3" fill="#3DDC97"/>
  <path d="M0 -27 l3.5 7.6 8.3.9-6.2 5.6 1.8 8.2L0-9 -7.4-4.7-5.6-12.9-11.8-18.5-3.5-19.4z" fill="#F2C46D"/>
</g>`;

const cadeau = (x, y, w, c, r) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${w * 0.8}" rx="2" fill="${c}"/><rect x="${w / 2 - 2}" width="4" height="${w * 0.8}" fill="${r}"/><rect y="${w * 0.3}" width="${w}" height="4" fill="${r}"/><path d="M${w / 2} 0 q-8 -9 -10 -2 q4 4 10 2 q8 -9 10 -2 q-4 4 -10 2" fill="${r}"/></g>`;

const coeur = (x, y, s, c, o = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C0 9-10 2-10-3C-10-7-7-9-4.5-9-2.5-9-1-8 0-6 1-8 2.5-9 4.5-9 7-9 10-7 10-3 10 2 0 9 0 9Z" fill="${c}" opacity="${o}"/>`;

const papillon = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0 0 C-10 -26 -40 -30 -42 -10 C-44 6 -18 8 0 0Z" fill="#FF7EB6"/><path d="M0 0 C-8 12 -30 26 -34 12 C-36 2 -16 -2 0 0Z" fill="#B8A4F0"/>
  <path d="M0 0 C10 -26 40 -30 42 -10 C44 6 18 8 0 0Z" fill="#3DDC97"/><path d="M0 0 C8 12 30 26 34 12 C36 2 16 -2 0 0Z" fill="#2FA77A"/>
  <circle cx="-24" cy="-12" r="4" fill="#fff" opacity=".55"/><circle cx="24" cy="-12" r="4" fill="#fff" opacity=".55"/>
  <rect x="-2" y="-14" width="4" height="30" rx="2" fill="#2A1F4A"/><path d="M-1 -14 q-6 -10 -10 -12 M1 -14 q6 -10 10 -12" stroke="#2A1F4A" stroke-width="1.5" fill="none" stroke-linecap="round"/>
</g>`;

export const affiches = {
  // Noël : la Nativité. L'étoile de Bethléem au-dessus de l'étable, Marie, Joseph et Jésus dans la crèche
  noel: svg(ciel("#120E2A", "#3A2A55"),
    `${neige(30, 120, 9)}
     <g transform="translate(196 34)">
       <circle r="26" fill="#F2C46D" opacity=".18"/><circle r="12" fill="#F2C46D" opacity=".35"/>
       <path d="M0 -20 L3 -3 L20 0 L3 3 L0 30 L-3 3 L-20 0 L-3 -3Z" fill="#FFF3D6"/>
       <path d="M0 30 L-46 116 M0 30 L46 116" stroke="#F2C46D" stroke-width="1" opacity=".25"/>
     </g>
     <path d="M0 160 Q90 148 180 156 T320 150 V180 H0Z" fill="#2A1F4A"/>
     <!-- l'étable -->
     <g transform="translate(196 116)">
       <path d="M-62 -26 L0 -58 L62 -26" fill="none" stroke="#8A5A3C" stroke-width="7" stroke-linecap="round"/>
       <rect x="-54" y="-28" width="7" height="72" fill="#7A4E34"/><rect x="47" y="-28" width="7" height="72" fill="#7A4E34"/>
       <path d="M-48 -28 L0 -52 L48 -28 V44 H-48Z" fill="#FFC86B" opacity=".22"/>
       <ellipse cx="0" cy="40" rx="56" ry="6" fill="#C9A24A" opacity=".5"/>
       <!-- Marie (voile bleu) -->
       <path d="M-34 40 Q-36 4 -24 -4 Q-12 4 -14 40Z" fill="#5B7BD5"/><circle cx="-24" cy="-8" r="6" fill="#6B4430"/><path d="M-31 -8 Q-24 -20 -17 -8 Q-17 2 -24 4 Q-31 2 -31 -8Z" fill="#7E9BE8"/>
       <!-- Joseph -->
       <path d="M14 40 Q12 0 26 -8 Q40 0 38 40Z" fill="#8A5A3C"/><circle cx="26" cy="-12" r="6.5" fill="#5A3828"/><path d="M42 40 L46 -18" stroke="#C9A24A" stroke-width="2.5" stroke-linecap="round"/>
       <!-- la crèche et Jésus -->
       <circle cx="0" cy="24" r="16" fill="#FFE9A8" opacity=".35"/>
       <path d="M-14 26 L14 26 L10 38 L-10 38Z" fill="#8A5A3C"/><path d="M-14 26 Q0 22 14 26" stroke="#E9C46A" stroke-width="3" fill="none"/>
       <ellipse cx="0" cy="23" rx="8" ry="4" fill="#FFF8EC"/><circle cx="-6" cy="22" r="3" fill="#6B4430"/>
     </g>
     ${sapin(50, 104, .62)}`),

  // Nouvel an : feux d'artifice sur la ville, 2027
  "nouvel-an": svg(ciel("#120E2A", "#2A1F4A"),
    `${neige(18, 120, 3)}
     ${[[70, 52, "#F2C46D"], [250, 44, "#FF7EB6"], [170, 30, "#3DDC97"]].map(([x, y, c]) =>
       `<g transform="translate(${x} ${y})" stroke="${c}" stroke-width="2" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => {
         const a = (i / 12) * Math.PI * 2; return `<line x1="${(Math.cos(a) * 8).toFixed(1)}" y1="${(Math.sin(a) * 8).toFixed(1)}" x2="${(Math.cos(a) * 24).toFixed(1)}" y2="${(Math.sin(a) * 24).toFixed(1)}"/>`;
       }).join("")}<circle r="3" fill="${c}" stroke="none"/></g>`).join("")}
     <path d="M0 180 V138 h22 v-18 h16 v26 h14 v-36 h20 v30 h18 v-14 h16 v22 h20 v-40 h12 v-8 h8 v8 h12 v40 h18 v-24 h20 v18 h16 v-30 h22 v34 h14 v-16 h18 v22 h22 V180Z" fill="#0B0820"/>
     <g fill="#F2C46D" opacity=".8">${Array.from({ length: 22 }, (_, i) => `<rect x="${8 + i * 14}" y="${150 + (i % 3) * 8}" width="3" height="4"/>`).join("")}</g>
     <text x="160" y="118" text-anchor="middle" font-family="Playwrite FR Trad, cursive" font-size="40" fill="#fff" style="filter:drop-shadow(0 0 8px #FF7EB6)">2027</text>`),

  // Saint-Valentin : une lettre scellée d'un cœur, des cœurs qui s'envolent
  "saint-valentin": svg(ciel("#3A1030", "#FF5C8A"),
    `${coeur(54, 46, 1.4, "#FF9FC8", .5)}${coeur(272, 36, 1.8, "#FF7EB6", .45)}${coeur(240, 120, 1, "#fff", .35)}${coeur(80, 132, 1.1, "#F2C46D", .5)}${coeur(118, 26, .8, "#fff", .4)}
     <g transform="translate(160 98) rotate(-6)">
       <rect x="-62" y="-40" width="124" height="80" rx="6" fill="#FFF3F7"/>
       <path d="M-62 -36 L0 8 L62 -36" fill="none" stroke="#F4C6D6" stroke-width="3"/>
       <path d="M-62 40 L-14 2 M62 40 L14 2" stroke="#F4C6D6" stroke-width="2"/>
       <circle cy="6" r="15" fill="#D8335F"/>${coeur(0, 6, 1, "#fff")}
     </g>`),

  // Tes 21 ans : un gâteau, deux bougies, des confettis
  "anniversaire-2027": svg(ciel("#2A1F4A", "#B8A4F0"),
    `${Array.from({ length: 26 }, (_, i) => `<rect x="${(i * 53) % 320}" y="${(i * 29) % 110}" width="4" height="7" rx="1" fill="${["#FF7EB6", "#3DDC97", "#F2C46D", "#B8A4F0"][i % 4]}" transform="rotate(${(i * 37) % 90} ${(i * 53) % 320} ${(i * 29) % 110})" opacity=".85"/>`).join("")}
     <ellipse cx="160" cy="160" rx="80" ry="8" fill="#000" opacity=".2"/>
     <rect x="96" y="118" width="128" height="40" rx="8" fill="#FF7EB6"/><rect x="108" y="88" width="104" height="34" rx="8" fill="#FFE3EE"/>
     <path d="M96 128 q16 10 32 0 t32 0 t32 0 t32 0" fill="none" stroke="#fff" stroke-width="4"/><path d="M108 98 q13 8 26 0 t26 0 t26 0 t26 0" fill="none" stroke="#FF7EB6" stroke-width="3"/>
     <circle cx="130" cy="140" r="3" fill="#3DDC97"/><circle cx="160" cy="144" r="3" fill="#F2C46D"/><circle cx="190" cy="140" r="3" fill="#3DDC97"/>
     <text x="146" y="84" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="26" fill="#F2C46D">2</text>
     <text x="176" y="84" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="26" fill="#3DDC97">1</text>
     <path d="M146 54 q-5 -8 0 -14 q5 6 0 14Z M176 54 q-5 -8 0 -14 q5 6 0 14Z" fill="#FFD27A"/>`),

  // L'Avent : notre sapin, à moitié décoré
  avent: svg(ciel("#1E1838", "#2A1F4A"),
    `${neige(34, 180, 5)}<path d="M0 156 Q100 138 200 152 T320 146 V180 H0Z" fill="#F1EEFB"/>${sapin(132, 58, 1.2)}
     <!-- la petite crèche au pied du sapin, qui attend Noël -->
     <g transform="translate(224 150)">
       <path d="M-26 -14 L0 -30 L26 -14" fill="none" stroke="#8A5A3C" stroke-width="4" stroke-linecap="round"/>
       <rect x="-23" y="-15" width="4" height="22" fill="#7A4E34"/><rect x="19" y="-15" width="4" height="22" fill="#7A4E34"/>
       <path d="M-19 -15 L0 -27 L19 -15 V7 H-19Z" fill="#FFC86B" opacity=".25"/>
       <path d="M-14 7 Q-15 -6 -9 -9 Q-3 -6 -4 7Z" fill="#5B7BD5"/><circle cx="-9" cy="-11" r="2.6" fill="#6B4430"/>
       <path d="M5 7 Q4 -7 11 -10 Q17 -7 16 7Z" fill="#8A5A3C"/><circle cx="11" cy="-12" r="2.8" fill="#5A3828"/>
       <path d="M-5 3 L5 3 L4 7 L-4 7Z" fill="#8A5A3C"/><path d="M-5 3 Q0 1 5 3" stroke="#E9C46A" stroke-width="1.5" fill="none"/>
     </g>
     <g transform="translate(262 150)"><path d="M0 7 V-4" stroke="#FFF3D6" stroke-width="5" stroke-linecap="round"/><path d="M0 -7 q-3 -4 0 -8 q3 4 0 8Z" fill="#FFD27A"/><circle cy="-8" r="7" fill="#FFD27A" opacity=".25"/></g>`),

  // Le jour où on a officialisé : notre papillon et la date
  officialise: svg(ciel("#1E1838", "#FF7EB6"),
    `${neige(22, 180, 7)}${coeur(60, 40, 1, "#FF9FC8", .4)}${coeur(262, 140, 1.2, "#3DDC97", .35)}
     ${papillon(112, 92, 1.25)}
     <text x="230" y="86" text-anchor="middle" font-family="Playwrite FR Trad, cursive" font-size="30" fill="#fff">5.09</text>
     <text x="230" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="11" letter-spacing="3" fill="#F2C46D">2026</text>`),
};

// quelle affiche pour quelle occasion (par le début de son id)
export function afficheDe(id = "") {
  return Object.keys(affiches).find((k) => id.startsWith(k));
}
