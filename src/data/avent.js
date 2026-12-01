// ================================================================
//  LE CALENDRIER DE L'AVENT : une case par jour, du 1er au 24 decembre
//  Chaque case s'ouvre a minuit heure du Mali, le jour de son numero.
//
//  Chaque jour : un verset sur Noël (Louis Segond 1910), puis un petit mot.
//  - verset : le passage biblique      - ref : sa reference
//  - texte  : le petit mot romantique (ecrit a la plume)
//  - photo    : facultatif (ex. photo: "/avent/images/jour-05.webp")
//  - vocal    : facultatif, ton message vocal (ex. vocal: "/avent/vocal/jour-05.m4a")
//  - defi     : facultatif, un petit défi pour elle
//  - question : facultatif, une question ; elle peut te répondre sur WhatsApp
//  - bon      : facultatif, un bon à utiliser (« Bon pour… »)
//  - jeu      : facultatif, une devinette { question, reponses: [...], bravo }
// ================================================================

export const annee = 2026;

export const cases = [
  {
    jour: 1,
    verset: "Lève-toi, sois éclairée, car ta lumière arrive, et la gloire de l’Éternel se lève sur toi.",
    ref: "Ésaïe 60:1",
    texte: "Bienvenue dans ton calendrier de l’Avent. Jusqu’à Noël, chaque jour, une case t’attend ici : une parole de Dieu, et un mot de moi.",
  },
  {
    jour: 2,
    verset: "C’est pourquoi le Seigneur lui-même vous donnera un signe : voici, la jeune fille deviendra enceinte, elle enfantera un fils, et elle lui donnera le nom d’Emmanuel.",
    ref: "Ésaïe 7:14",
    texte: "Dieu a promis, et Il a tenu parole. Moi aussi, je veux être un homme qui tient ses promesses envers toi.",
  },
  {
    jour: 3,
    verset: "Et toi, Bethléhem Éphrata, petite entre les milliers de Juda, de toi sortira pour moi celui qui dominera sur Israël.",
    ref: "Michée 5:1",
    texte: "Dieu choisit souvent ce qui paraît petit pour faire de grandes choses. Notre histoire a commencé par de simples messages… regarde-nous aujourd’hui.",
    defi: "Envoie-moi une photo de ton crochet du moment.",
  },
  {
    jour: 4,
    verset: "L’ange entra chez elle, et dit : Je te salue, toi à qui une grâce a été faite ; le Seigneur est avec toi.",
    ref: "Luc 1:28",
    texte: "Le Seigneur est avec toi, ma princesse. Et moi aussi, même de loin.",
  },
  {
    jour: 5,
    verset: "L’ange lui dit : Ne crains point, Marie ; car tu as trouvé grâce devant Dieu.",
    ref: "Luc 1:30",
    texte: "Il y a trois mois, le 5 septembre, on a officialisé. Joyeux trois mois, mon cœur. Tu es une grâce dans ma vie.",
  },
  {
    jour: 6,
    verset: "Car rien n’est impossible à Dieu.",
    ref: "Luc 1:37",
    texte: "Ni la distance, ni les kilomètres. Rien n’est impossible à Dieu, et je crois en nous.",
    question: "Quel est ton plus beau souvenir de Noël quand tu étais petite ?",
  },
  {
    jour: 7,
    verset: "Marie dit : Je suis la servante du Seigneur ; qu’il me soit fait selon ta parole !",
    ref: "Luc 1:38",
    texte: "J’admire ta foi. Je prie pour qu’on avance toujours ensemble selon Sa volonté.",
  },
  {
    jour: 8,
    verset: "Et Marie dit : Mon âme exalte le Seigneur, et mon esprit se réjouit en Dieu, mon Sauveur.",
    ref: "Luc 1:46-47",
    texte: "Il y a un mois, tu avais 20 ans. Aujourd’hui encore, mon cœur se réjouit de t’avoir.",
  },
  {
    jour: 9,
    verset: "Heureuse celle qui a cru, parce que les choses qui lui ont été dites de la part du Seigneur auront leur accomplissement.",
    ref: "Luc 1:45",
    texte: "Heureuse es-tu, et heureux je suis de t’aimer. M’bi fè kosèbè.",
    bon: "Bon pour un appel vidéo de deux heures, quand tu veux.",
  },
  {
    jour: 10,
    verset: "Elle enfantera un fils, et tu lui donneras le nom de Jésus ; c’est lui qui sauvera son peuple de ses péchés.",
    ref: "Matthieu 1:21",
    texte: "Joseph a fait confiance à Dieu sans tout comprendre. Je veux t’aimer avec cette même confiance.",
  },
  {
    jour: 11,
    verset: "Voici, la vierge sera enceinte, elle enfantera un fils, et on lui donnera le nom d’Emmanuel, ce qui signifie Dieu avec nous.",
    ref: "Matthieu 1:23",
    texte: "Dieu avec nous. Quelle plus belle promesse pour un couple qui s’aime de loin ?",
    jeu: { question: "En quel mois on a officialisé ?", reponses: ["septembre", "sept", "09"], bravo: "Bravo ! Le 5 septembre, mon cœur." },
  },
  {
    jour: 12,
    verset: "Car un enfant nous est né, un fils nous est donné, et la domination reposera sur son épaule ; on l’appellera Admirable, Conseiller, Dieu puissant, Père éternel, Prince de la paix.",
    ref: "Ésaïe 9:5",
    texte: "La moitié du chemin vers Noël. Que le Prince de la paix garde ton cœur, ma princesse.",
  },
  {
    jour: 13,
    verset: "Elle enfanta son fils premier-né. Elle l’emmaillota, et le coucha dans une crèche, parce qu’il n’y avait pas de place pour eux dans l’hôtellerie.",
    ref: "Luc 2:7",
    texte: "Il n’y avait pas de place pour Lui à l’hôtellerie. Dans mon cœur, il y a toute la place pour toi.",
  },
  {
    jour: 14,
    verset: "Mais l’ange leur dit : Ne craignez point ; car je vous annonce une bonne nouvelle, qui sera pour tout le peuple le sujet d’une grande joie.",
    ref: "Luc 2:10",
    texte: "Ma bonne nouvelle à moi, c’est toi. Chaque jour.",
    defi: "Dis-moi trois choses que tu aimes chez nous.",
  },
  {
    jour: 15,
    verset: "C’est qu’aujourd’hui, dans la ville de David, il vous est né un Sauveur, qui est le Christ, le Seigneur.",
    ref: "Luc 2:11",
    texte: "Le plus beau cadeau de Noël, Dieu nous l’a déjà fait. Merci à Lui de t’avoir mise sur mon chemin.",
  },
  {
    jour: 16,
    verset: "Gloire à Dieu dans les lieux très hauts, et paix sur la terre parmi les hommes qu’il agrée !",
    ref: "Luc 2:14",
    texte: "Je prie pour que la paix de Dieu remplisse tes journées, tes nuits et ton cœur.",
    bon: "Bon pour choisir le film qu’on regarde ensemble.",
  },
  {
    jour: 17,
    verset: "Marie gardait toutes ces choses, et les repassait dans son cœur.",
    ref: "Luc 2:19",
    texte: "Comme Marie, je garde chaque moment avec toi dans mon cœur : chaque appel, chaque rire, chaque mot.",
  },
  {
    jour: 18,
    verset: "Où est le roi des Juifs qui vient de naître ? car nous avons vu son étoile en Orient, et nous sommes venus pour l’adorer.",
    ref: "Matthieu 2:2",
    texte: "Les mages ont suivi une étoile sans savoir où elle les mènerait. Moi, j’ai suivi mon cœur, et il m’a mené jusqu’à toi.",
    question: "Si on passait Noël ensemble, on ferait quoi en premier ?",
  },
  {
    jour: 19,
    verset: "Quand ils aperçurent l’étoile, ils furent saisis d’une très grande joie.",
    ref: "Matthieu 2:10",
    texte: "C’est ce que je ressens chaque fois que ton nom s’affiche sur mon téléphone.",
  },
  {
    jour: 20,
    verset: "Ils ouvrirent ensuite leurs trésors, et lui offrirent en présent de l’or, de l’encens et de la myrrhe.",
    ref: "Matthieu 2:11",
    texte: "Je n’ai ni or, ni encens, ni myrrhe. Mais je t’offre mon cœur, mes prières et tout mon amour.",
    jeu: { question: "Quel petit nom je te donne, avec un papillon ?", reponses: ["boo"], bravo: "My Boo 🦋" },
  },
  {
    jour: 21,
    verset: "La lumière luit dans les ténèbres, et les ténèbres ne l’ont point reçue.",
    ref: "Jean 1:5",
    texte: "Aujourd’hui, c’est le jour le plus court de l’année. Mais avec toi, il y a toujours de la lumière.",
  },
  {
    jour: 22,
    verset: "Car Dieu a tant aimé le monde qu’il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu’il ait la vie éternelle.",
    ref: "Jean 3:16",
    texte: "Noël, c’est l’histoire du plus grand amour. Il m’apprend à t’aimer sans compter.",
    bon: "Bon pour un message vocal de moi, sur le sujet de ton choix.",
  },
  {
    jour: 23,
    verset: "Pour nous, nous l’aimons, parce qu’il nous a aimés le premier.",
    ref: "1 Jean 4:19",
    texte: "Si je sais t’aimer, c’est parce que Dieu m’a aimé le premier. Encore un dodo avant Noël.",
  },
  {
    jour: 24,
    verset: "Les bergers se dirent les uns aux autres : Allons jusqu’à Bethléhem, et voyons ce qui est arrivé, ce que le Seigneur nous a fait connaître.",
    ref: "Luc 2:15",
    texte: "C’est la veille de Noël ! Ce soir, à minuit chez toi, viens voir ce qui t’attend dans notre coin. Je t’aime, my Boo.",
  },
];
