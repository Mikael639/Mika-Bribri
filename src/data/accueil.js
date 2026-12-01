// ================================================================
//  LA SCÈNE DE L'ACCUEIL : la vidéo « on se retrouve », une par saison
//  Les fichiers vont dans public/accueil/. S'il n'y a pas de vidéo,
//  l'accueil garde sa tête d'affiche habituelle.
//  - large     : la vidéo 16:9 (ordinateur)
//  - portrait  : la vidéo 9:16 (téléphone)
//  - image     : facultatif, image fixe de secours (avant que la vidéo charge)
//  - retrouvailles : la seconde où ils se rejoignent → le titre apparaît
// ================================================================
export const scenes = {
  hiver: {
    large: "/accueil/hiver-16x9.mp4",
    portrait: "/accueil/hiver-9x16.mp4",
    image: "/accueil/hiver.jpg",
    imagePortrait: "/accueil/hiver-9x16.jpg",
    retrouvailles: 6.5,
  },
};

export const titreAccueil = "Notre coin";
export const phraseAccueil = "Peu importe la distance, on se retrouve toujours ici.";
