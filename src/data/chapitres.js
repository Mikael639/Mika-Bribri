// ================================================================
//  NOTRE HISTOIRE, CHAPITRE PAR CHAPITRE
//  Pour chaque chapitre :
//   - texte  : tes phrases, une par ligne du tableau, entre guillemets  ["Première phrase.", "Deuxième."]
//   - liste  : facultatif, une petite liste (ex. ce que tu aimes chez elle)
//   - date   : facultatif ("2026-09-05") ; les chapitres datés apparaissent aussi sur l'accueil
//   - image, photos, lien : facultatifs
//  Un chapitre sans texte ni liste affiche « Ce chapitre s'écrit bientôt… ».
//  Rien n'est inventé : les chapitres vides attendent tes souvenirs.
// ================================================================
const P = "/anniversaire-2026/photos/";

export const chapitres = [
  {
    id: "premiers-mots",
    titre: "Les premiers mots",
    image: "/affiches/saint-valentin-1280.webp",
    texte: [], // ← comment vous vous êtes parlé la première fois
  },
  {
    id: "officialise",
    titre: "Le jour où on a officialisé",
    date: "2026-09-05",
    image: "/affiches/officialise-1280.webp",
    texte: ["Le début de nous deux."], // ← à enrichir avec tes mots
  },
  {
    id: "tes-20-ans",
    titre: "Tes 20 ans",
    date: "2026-11-08",
    photos: [P + "02-sourire.jpg", P + "14-bazin-rose.jpg", P + "03-pagne.jpg"],
    texte: ["Ta carte d'anniversaire, avec nos photos et ma lettre."],
    lien: { href: "/anniversaire-2026/index.html", label: "Revoir ta carte" },
  },
  {
    id: "premier-avent",
    titre: "Notre premier calendrier de l'Avent",
    date: "2026-12-01",
    image: "/affiches/avent-1280.webp",
    texte: ["Une case par jour jusqu'à Noël, pour attendre ensemble la naissance de Jésus."],
    lien: { href: "/avent/", label: "Aller à notre sapin" },
  },
  {
    id: "ce-que-j-aime",
    titre: "Ce que j'aime chez toi",
    image: "/histoire/retrouvailles.webp",
    texte: [],
    liste: [], // ← ex. ["Ton rire", "Ta foi", "Tes créations au crochet"]
  },
  {
    id: "nos-reves",
    titre: "Ce qu'on rêve de faire ensemble",
    image: "/affiches/nouvel-an-1280.webp",
    texte: [],
    liste: [], // ← ex. ["Fêter Noël côte à côte", "Se promener à Bamako", "Voir Paris la nuit"]
  },
];
