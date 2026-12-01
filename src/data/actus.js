import { chapitres } from "./chapitres.js";
// ================================================================
//  À LA UNE : les petites actus de notre coin (c'est toi qui les écris)
//  - date    : le jour où l'actu apparaît (heure du Mali)
//  - jusqua  : facultatif, le jour où elle disparaît
//  - titre, texte : ce qu'elle lit
//  - lien    : facultatif, une page à ouvrir
//  Les rendez-vous (Avent, Noël…) s'ajoutent tout seuls, pas besoin de les écrire ici.
// ================================================================
export const actus = [
  {
    date: "2026-11-27T00:00:00+00:00",
    titre: "Notre coin fait peau neuve",
    texte: "Bienvenue dans notre nouvel espace. Ici, tu trouveras nos surprises, notre histoire et nos petites nouvelles.",
  },
];

// ================================================================
//  NOTRE HISTOIRE : tout s'écrit dans chapitres.js ; les chapitres datés sont repris sur l'accueil
// ================================================================
export const histoire = chapitres.filter((c) => c.date).map((c) => ({
  date: c.date,
  titre: c.titre,
  texte: (c.texte || [])[0] || "",
  affiche: c.image ? c.image.replace("-1280.", "-640.") : (c.photos || [])[0],
  lien: "/histoire/#" + c.id,
}));
