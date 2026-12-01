// ================================================================
//  NOS RENDEZ-VOUS
//  Chaque occasion apparait sur la page d'accueil.
//  - date   : quand elle s'ouvre (minuit heure du Mali = +00:00)
//  - href   : l'adresse de la carte
//  - pret   : true quand la carte est terminee ; sinon "Bientot"
//  - accent : la couleur de l'occasion (la base reste chocolat & rose)
// ================================================================
export const occasions = [
  {
    id: "anniversaire-2026",
    icone: "🎂",
    titre: "Tes 20 ans",
    sousTitre: "Le 8 novembre 2026",
    date: "2026-11-08T00:00:00+00:00",
    href: "/anniversaire-2026/index.html",
    affiche: "/anniversaire-2026/photos/14-bazin-rose.jpg",
    pret: true,
    accent: "#FF7EB6",
  },
  {
    id: "avent-2026",
    icone: "🕯️",
    titre: "Le calendrier de l'Avent",
    sousTitre: "Une case à ouvrir chaque jour, du 1er au 24 décembre",
    date: "2026-12-01T00:00:00+00:00",
    fin: "2026-12-25T00:00:00+00:00",
    href: "/avent/",
    pret: true,
    accent: "#3DDC97",
  },
  {
    id: "noel-2026",
    icone: "🎄",
    titre: "Joyeux Noël",
    sousTitre: "Le 25 décembre, on fête la naissance de Jésus",
    date: "2026-12-25T00:00:00+00:00",
    fin: "2027-01-01T00:00:00+00:00",
    heroImage: "noel-sapin", // la tête d'affiche du 25 au 31 décembre
    href: "/noel-2026/",
    pret: true,
    accent: "#3DDC97",
  },
  {
    id: "nouvel-an-2027",
    icone: "🎆",
    titre: "Bonne année 2027",
    sousTitre: "Le 1er janvier, à minuit chez toi",
    date: "2027-01-01T00:00:00+00:00",
    href: "/nouvel-an-2027/",
    pret: false,
    accent: "#F2C46D",
  },
  {
    id: "saint-valentin-2027",
    icone: "💌",
    titre: "Saint-Valentin",
    sousTitre: "Le 14 février",
    date: "2027-02-14T00:00:00+00:00",
    href: "/saint-valentin-2027/",
    pret: false,
    accent: "#FF5C8A",
  },
  {
    id: "anniversaire-2027",
    icone: "🎂",
    titre: "Tes 21 ans",
    sousTitre: "Le 8 novembre 2027",
    date: "2027-11-08T00:00:00+00:00",
    href: "/anniversaire-2027/",
    pret: false,
    accent: "#FF7EB6",
  },
];

// Le jour ou vous avez officialise (pour le compteur "ensemble depuis")
export const debutRelation = "2026-09-05T00:00:00+00:00";

// La question pour entrer (memes reponses que pour l'anniversaire)
export const porte = {
  question: "Quel surnom j'aime beaucoup te donner ?",
  reponses: ["coeur", "bebe", "princesse"],
};
