export const IMG = "https://madagascartouring.com/wp-content/uploads/2019/";
export const TEL = "+261348500982";
export const MAIL = "madagascartouring@gmail.com";

export const THEMES = [
  ["Balnéaire et baleines", "Plages, farniente et observation des baleines.", "03/circuit1.jpg"],
  ["Aventure", "Descentes de rivières et pistes de l’Ouest.", "03/circuit2.jpg"],
  ["Trekking", "Marcher au rythme des villages et des massifs.", "03/circuit4.jpg"],
  ["Nature et découverte", "Lémuriens, forêts et paysages endémiques.", "03/Photo-circuit-nature-et-découverte-500x729.jpg"],
  ["Circuits spécialisés", "Photographie et autres voyages à thème.", "03/circuits-spécialisés-500x729.jpg"],
  ["Transit à Antananarivo", "Transferts et visites de la capitale.", "03/Photo_101-500x704.jpg"],
];

const EXCLUDED_COMMON = [
  "Vols internationaux et domestiques",
  "Visa et assurance voyage",
  "Repas non mentionnés au programme et boissons",
  "Dépenses personnelles et pourboires",
];
const EXCLUDED_ROAD = [...EXCLUDED_COMMON, "Activités optionnelles hors programme"];
const EXCLUDED_ISLAND = [
  ...EXCLUDED_COMMON,
  "Véhicule privé / location de voiture (non proposé sur ce circuit)",
  "Excursions maritimes selon météo et opérateurs agréés",
];

const INCLUDED_ROAD = [
  "Véhicule privé avec chauffeur-guide (selon nombre de participants)",
  "Carburant, péages et frais de route",
  "Hébergements selon la durée, petit-déjeuner inclus",
  "Guides locaux et droits d’entrée aux sites prévus",
  "Assistance Madagascar Touring pendant le séjour",
];
const INCLUDED_ISLAND = [
  "Transferts locaux aéroport / hôtel par prestataires agréés",
  "Hébergements selon la durée, petit-déjeuner inclus",
  "Excursions prévues au programme avec opérateurs agréés",
  "Coordination et assistance Madagascar Touring",
];

export const CARS = [
  ["Peugeot 406", "Voiture légère", 5, "Toutes options"],
  ["Hyundai Terracan", "4×4", 7, "Toutes options"],
  ["Toyota LC HDJ100", "4×4", 9, "Toutes options"],
  ["Gazkar Gazelle", "4×4", 12, "4 roues motrices, climatisation"],
  ["Hyundai Grand Starex", "Minibus", 12, "Climatisation"],
  ["Bus Forland aménagé", "Bus 4×4", 18, "4 roues motrices, prise 220 V"],
  ["Hyundai County", "Bus", 25, "Climatisation"],
];

export const OFFER_NOTICE =
  "Offre indicative : dates, tarifs et prestations à confirmer par accord écrit des hôtels, transporteurs, guides, parcs et compagnies aériennes. Le jour de départ et le jour de retour sont comptés inclusivement.";

// Coordonnées géographiques [nom, longitude, latitude] des étapes de la carte.
export const PLACES = {
  tana: ["Antananarivo", 47.5079, -18.8792],
  antsirabe: ["Antsirabe", 47.0333, -19.8667],
  betafo: ["Betafo", 46.8517, -19.8333],
  ampefy: ["Ampefy", 46.75, -19.25],
  analavory: ["Geysers d’Analavory", 46.6833, -19.3],
  andasibe: ["Andasibe", 48.4219, -18.9447],
  mantadia: ["Mantadia", 48.43, -18.79],
  toamasina: ["Tamatave", 49.41, -18.15],
  pangalanes: ["Canal des Pangalanes", 49.47, -19.05],
  saintemarie: ["Île Sainte-Marie", 49.82, -16.88],
  baleines: ["Zone baleines", 50.02, -16.95],
  nosybe: ["Nosy Be", 49.3139, -13.3333],
  komba: ["Nosy Komba", 49.37, -13.45],
  tanikely: ["Nosy Tanikely", 49.47, -13.48],
  diego: ["Diego-Suarez", 49.2929, -12.2735],
  ambre: ["Montagne d’Ambre", 49.15, -12.5],
  mahajanga: ["Mahajanga", 46.319, -15.7167],
  morondava: ["Morondava", 44.2828, -20.2882],
  baobabs: ["Allée des Baobabs", 44.26, -20.25],
  bekopaka: ["Bekopaka", 44.82, -19.12],
  tsingy: ["Tsingy de Bemaraha", 44.72, -18.98],
  fianarantsoa: ["Fianarantsoa", 47.0833, -21.45],
  isalo: ["Isalo / Ranohira", 47.4, -23.22],
  tulear: ["Tuléar", 43.672, -23.349],
  toliara: ["Toliara", 43.672, -23.349],
  anakao: ["Anakao", 43.66, -23.95],
  fortdauphin: ["Fort-Dauphin", 47.0086, -25.029],
  nahampoana: ["Nahampoana", 47.22, -25.05],
};

// Tracés de la carte par circuit : [départ, arrivée, durée estimée, km, mode, note].
export const ROUTE_MAPS = {
  "Andasibe & Mantadia": {
    total: "≈ 7 h · 325 km",
    legs: [
      ["tana", "andasibe", "3 h", 150, "route", "RN2 goudronnée"],
      ["andasibe", "mantadia", "0 h 30", 15, "piste", "Accès au parc"],
      ["mantadia", "tana", "3 h 30", 160, "route", "Retour par la RN2"],
    ],
  },
  "Morondava & Allée des Baobabs": {
    total: "≈ 21 h · 1 440 km",
    legs: [
      ["tana", "morondava", "10 h", 700, "piste", "Via Miandrivazo"],
      ["morondava", "baobabs", "0 h 30", 20, "piste", "Allée des Baobabs"],
      ["baobabs", "tana", "10 h 30", 720, "piste", "Retour par la RN34 puis la RN7"],
    ],
  },
  "Nosy Be & archipel": {
    total: "≈ 4 h 15 · 1 080 km",
    legs: [
      ["tana", "nosybe", "1 h 15", 520, "vol", "Vol domestique non inclus + transfert"],
      ["nosybe", "komba", "0 h 45", 15, "bateau", "Excursion opérateur agréé"],
      ["komba", "tanikely", "1 h", 25, "bateau", "Selon météo et opérateur"],
      ["tanikely", "tana", "1 h 15", 520, "vol", "Vol domestique non inclus"],
    ],
  },
  "Île Sainte-Marie": {
    total: "≈ 4 h 30 · 900 km",
    legs: [
      ["tana", "saintemarie", "1 h 15", 430, "vol", "Vol domestique non inclus"],
      ["saintemarie", "baleines", "1 h", 20, "bateau", "Observation des baleines (sous réserve)"],
      ["baleines", "saintemarie", "1 h", 20, "bateau", "Retour à l’hôtel"],
      ["saintemarie", "tana", "1 h 15", 430, "vol", "Vol domestique non inclus"],
    ],
  },
  "Route Nationale 7 & Isalo": {
    total: "≈ 16 h · 900 km",
    legs: [
      ["tana", "antsirabe", "3 h 30", 170, "route", "RN7 goudronnée"],
      ["antsirabe", "fianarantsoa", "4 h 30", 230, "route", "RN7 – cols et vignobles"],
      ["fianarantsoa", "isalo", "4 h", 240, "route", "RN7 – Ranohira"],
      ["isalo", "tulear", "4 h", 260, "route", "Descente vers Tuléar"],
    ],
  },
  "Ampefy & Itasy": {
    total: "≈ 4 h 40 · 242 km",
    legs: [
      ["tana", "ampefy", "2 h", 110, "route", "RN1 puis accès Itasy"],
      ["ampefy", "analavory", "0 h 20", 12, "piste", "Geysers d’Analavory"],
      ["analavory", "tana", "2 h 20", 120, "route", "Retour Antananarivo"],
    ],
  },
  "Antsirabe & Betafo": {
    total: "≈ 8 h 30 · 388 km",
    legs: [
      ["tana", "antsirabe", "3 h 30", 170, "route", "RN7 goudronnée"],
      ["antsirabe", "betafo", "0 h 45", 28, "piste", "Lacs et environs de Betafo"],
      ["betafo", "tana", "4 h 15", 190, "route", "Retour par la RN7"],
    ],
  },
  "Tamatave & canal des Pangalanes": {
    total: "≈ 13 h · 700 km",
    legs: [
      ["tana", "toamasina", "5 h 30", 330, "route", "RN2 goudronnée"],
      ["toamasina", "pangalanes", "2 h", 40, "bateau", "Navigation prestataire agréé"],
      ["pangalanes", "tana", "5 h 30", 330, "route", "Retour RN2"],
    ],
  },
  "Diego-Suarez & Montagne d’Ambre": {
    total: "≈ 3 h · 90 km",
    legs: [
      ["diego", "ambre", "1 h 30", 45, "piste", "Accès au parc national"],
      ["ambre", "diego", "1 h 30", 45, "piste", "Retour Diego-Suarez"],
    ],
  },
  "Toliara & Anakao": {
    total: "≈ 2 h 30 · 70 km",
    legs: [
      ["toliara", "anakao", "1 h 15", 35, "bateau", "Traversée opérateur agréé"],
      ["anakao", "toliara", "1 h 15", 35, "bateau", "Retour Toliara"],
    ],
  },
  "Fort-Dauphin & environs": {
    total: "≈ 25 h · 1 485 km",
    legs: [
      ["tana", "fortdauphin", "12 h", 730, "route", "RN7 puis RN13 (ou vol non inclus)"],
      ["fortdauphin", "nahampoana", "1 h", 25, "piste", "Siby / Nahampoana"],
      ["nahampoana", "tana", "12 h", 730, "route", "Retour Antananarivo"],
    ],
  },
  "Tsingy de Bemaraha": {
    total: "≈ 30 h 45 · 1 755 km",
    legs: [
      ["tana", "morondava", "10 h", 700, "piste", "Via Miandrivazo"],
      ["morondava", "bekopaka", "5 h", 180, "pirogue", "Piste + traversée de la Manambolo"],
      ["bekopaka", "tsingy", "0 h 45", 25, "piste", "Parc de Bemaraha"],
      ["tsingy", "tana", "15 h", 850, "piste", "Retour sous réserve d’étude logistique"],
    ],
  },
};

// Données issues du calendrier prévisionnel des départs touristiques 2027
// (provisoire_shcendule _2027.pdf). Format conservé : [nom, thème, région, trajet, offre].
export const CIRCUITS = [
  [
    "Andasibe & Mantadia", "Nature et découverte", "Est",
    "Antananarivo → Andasibe → Mantadia → Antananarivo",
    {
      category: "Circuit national",
      duration: "3 j / 2 n",
      dates: "15–17 mai 2027",
      season: "Début de saison sèche ; sentiers généralement plus confortables.",
      vehicle: {
        status: "included",
        label: "4×4 Toyota LC HDJ100 ou Hyundai Terracan",
        detail: "Chauffeur-guide et carburant inclus. Berline Peugeot 406 possible pour 2 à 3 personnes sur la RN2 goudronnée.",
      },
      included: [...INCLUDED_ROAD, "Droits d’entrée et guide du parc d’Andasibe-Mantadia"],
      excluded: EXCLUDED_ROAD,
      conditions: [],
    },
  ],
  [
    "Morondava & Allée des Baobabs", "Aventure", "Ouest",
    "Antananarivo → Morondava → Allée des Baobabs → Antananarivo",
    {
      category: "Circuit national",
      duration: "5 j / 4 n",
      dates: "12–16 juin 2027",
      season: "Saison sèche, favorable aux déplacements dans l’Ouest et aux pistes.",
      vehicle: {
        status: "included",
        label: "4×4 Toyota LC HDJ100 ou Gazkar Gazelle",
        detail: "Chauffeur-guide expérimenté des pistes de l’Ouest et carburant inclus. Bus Forland aménagé 4×4 pour les groupes nombreux.",
      },
      included: [...INCLUDED_ROAD, "Déplacements sur pistes de l’Ouest et visite de l’Allée des Baobabs"],
      excluded: EXCLUDED_ROAD,
      conditions: ["État des pistes de l’Ouest à reconfirmer avant départ."],
    },
  ],
  [
    "Nosy Be & archipel", "Balnéaire et baleines", "Nord",
    "Antananarivo → Nosy Be → Nosy Komba / Nosy Tanikely → Antananarivo",
    {
      category: "Circuit national",
      duration: "5 j / 4 n",
      dates: "10–14 juillet 2027",
      season: "Période de saison sèche ; excursions maritimes selon météo et opérateur.",
      vehicle: {
        status: "excluded",
        label: "Sans véhicule privé",
        detail: "Transferts locaux et excursions maritimes assurés par des opérateurs agréés. Aucune location de voiture autonome proposée sur l’archipel ; vols domestiques à ajouter au devis.",
      },
      included: [...INCLUDED_ISLAND, "Excursions maritimes prévues selon météo et opérateurs agréés"],
      excluded: EXCLUDED_ISLAND,
      conditions: [
        "Excursions maritimes dépendant de la météo et des opérateurs agréés.",
        "Vols domestiques Antananarivo ↔ Nosy Be non inclus.",
      ],
    },
  ],
  [
    "Île Sainte-Marie", "Balnéaire et baleines", "Est",
    "Antananarivo → Île Sainte-Marie → Antananarivo",
    {
      category: "Circuit national",
      duration: "5 j / 4 n",
      dates: "7–11 août 2027",
      season: "Période d’observation des baleines généralement située entre juillet et septembre ; observation jamais garantie.",
      vehicle: {
        status: "excluded",
        label: "Sans véhicule privé",
        detail: "Transferts sur l’île et excursion baleines avec opérateur agréé. Aucune location de voiture proposée ; vols domestiques non inclus.",
      },
      included: [...INCLUDED_ISLAND, "Excursion d’observation des baleines avec opérateur agréé (sous réserve)"],
      excluded: EXCLUDED_ISLAND,
      conditions: [
        "Observation des baleines jamais garantie.",
        "Liaisons et opérateurs à vérifier avant publication et vente.",
        "Vols domestiques Antananarivo ↔ Île Sainte-Marie non inclus.",
      ],
    },
  ],
  [
    "Route Nationale 7 & Isalo", "Trekking", "Sud",
    "Antananarivo → Antsirabe → Fianarantsoa → Isalo → Tuléar",
    {
      category: "Circuit national",
      duration: "7 j / 6 n",
      dates: "11–17 septembre 2027",
      season: "Saison sèche, favorable aux étapes routières et aux randonnées.",
      vehicle: {
        status: "included",
        label: "4×4 Toyota LC HDJ100 ou Bus Forland aménagé 4×4",
        detail: "Véhicule dimensionné selon le nombre de participants, avec chauffeur-guide, carburant et frais de route inclus.",
      },
      included: [...INCLUDED_ROAD, "Randonnées dans le parc de l’Isalo et étapes de la RN7"],
      excluded: EXCLUDED_ROAD,
      conditions: ["Randonnées adaptées à la météo et au niveau des participants."],
    },
  ],
  [
    "Ampefy & Itasy", "Nature et découverte", "Centre",
    "Antananarivo → Ampefy → Geysers d’Analavory → Antananarivo",
    {
      category: "Circuit national",
      duration: "2 j / 1 n",
      dates: "9–10 octobre 2027",
      season: "Circuit possible toute l’année ; date choisie en fin de saison sèche, accès à vérifier.",
      vehicle: {
        status: "included",
        label: "4×4 Hyundai Terracan ou Peugeot 406",
        detail: "Chauffeur-guide et carburant inclus ; véhicule adapté au nombre de participants et à l’état des accès.",
      },
      included: [...INCLUDED_ROAD, "Visite des geysers d’Analavory, des chutes de la Lily et du lac Itasy"],
      excluded: EXCLUDED_ROAD,
      conditions: ["Accès aux sites à vérifier avant départ."],
    },
  ],
  [
    "Antsirabe & Betafo", "Nature et découverte", "Centre",
    "Antananarivo → Antsirabe → Betafo → Antananarivo",
    {
      category: "Autre offre nationale",
      duration: "3 j / 2 n",
      dates: "22–24 mai 2027",
      season: "Vérifier météo, routes et hébergements.",
      vehicle: {
        status: "included",
        label: "Peugeot 406 ou 4×4 Hyundai Terracan",
        detail: "Chauffeur-guide et carburant inclus, selon le nombre de participants et les conditions de route.",
      },
      included: [...INCLUDED_ROAD, "Découverte d’Antsirabe, des lacs et des environs de Betafo"],
      excluded: EXCLUDED_ROAD,
      conditions: ["Vérifier météo, routes et hébergements avant confirmation."],
    },
  ],
  [
    "Tamatave & canal des Pangalanes", "Nature et découverte", "Est",
    "Antananarivo → Tamatave → Canal des Pangalanes → Antananarivo",
    {
      category: "Autre offre nationale",
      duration: "4 j / 3 n",
      dates: "19–22 juin 2027",
      season: "Côte Est plus humide : confirmer météo, navigation et prestataires.",
      vehicle: {
        status: "excluded",
        label: "Sans véhicule privé",
        detail: "Transfert route et navigation sur le canal assurés par des prestataires agréés. Aucune location de voiture autonome ; vols domestiques non inclus.",
      },
      included: [...INCLUDED_ISLAND, "Navigation sur le canal des Pangalanes avec prestataire agréé"],
      excluded: EXCLUDED_ISLAND,
      conditions: [
        "Côte Est plus humide : confirmer météo, navigation et prestataires.",
        "Vols domestiques Antananarivo ↔ Tamatave non inclus.",
      ],
    },
  ],
  [
    "Diego-Suarez & Montagne d’Ambre", "Nature et découverte", "Nord",
    "Diego-Suarez → Montagne d’Ambre → Diego-Suarez",
    {
      category: "Extension",
      duration: "6 j / 5 n",
      dates: "24–29 juillet 2027",
      season: "Saison sèche ; vérifier les accès aux sites et les transferts.",
      vehicle: {
        status: "included",
        label: "4×4 Toyota LC HDJ100 sur place",
        detail: "Véhicule 4×4 avec chauffeur-guide pour l’accès au parc et aux sites du Nord, carburant inclus. Vol Antananarivo ↔ Diego-Suarez exclu.",
      },
      included: [...INCLUDED_ROAD, "Droits d’entrée et guide du parc national de la Montagne d’Ambre"],
      excluded: EXCLUDED_ROAD,
      conditions: [
        "Vérifier les accès aux sites et les transferts.",
        "Vols domestiques Antananarivo ↔ Diego-Suarez non inclus.",
      ],
    },
  ],
  [
    "Toliara & Anakao", "Balnéaire et baleines", "Sud",
    "Toliara → Anakao → Toliara",
    {
      category: "Extension",
      duration: "5 j / 4 n",
      dates: "21–25 août 2027",
      season: "Période sèche du Sud-Ouest ; sorties en mer selon conditions.",
      vehicle: {
        status: "excluded",
        label: "Sans véhicule privé",
        detail: "Transfert local et traversée vers Anakao opérés par prestataires agréés. Aucune location de voiture proposée ; vols domestiques non inclus.",
      },
      included: [...INCLUDED_ISLAND, "Traversée et sorties en mer selon conditions météo"],
      excluded: EXCLUDED_ISLAND,
      conditions: [
        "Sorties en mer selon conditions météo et opérateurs agréés.",
        "Vols domestiques Antananarivo ↔ Toliara non inclus.",
      ],
    },
  ],
  [
    "Fort-Dauphin & environs", "Balnéaire et baleines", "Sud",
    "Antananarivo → Fort-Dauphin → environs → Antananarivo",
    {
      category: "Extension",
      duration: "6 j / 5 n",
      dates: "25–30 septembre 2027",
      season: "Fin de saison sèche ; confirmer liaisons, routes et hébergements.",
      vehicle: {
        status: "included",
        label: "4×4 Toyota LC HDJ100 ou Gazkar Gazelle",
        detail: "Chauffeur-guide, carburant et frais de route inclus ; liaisons et pistes du Sud à confirmer avant départ.",
      },
      included: [...INCLUDED_ROAD, "Découverte de Fort-Dauphin, Siby, Nahampoana et environs"],
      excluded: EXCLUDED_ROAD,
      conditions: ["Fin de saison sèche : confirmer liaisons, routes et hébergements."],
    },
  ],
  [
    "Tsingy de Bemaraha", "Aventure", "Ouest",
    "Antananarivo → Morondava → Bekopaka → Tsingy de Bemaraha → Antananarivo",
    {
      category: "Extension sous étude",
      duration: "9 jours",
      dates: "16–24 octobre 2027",
      season: "Période sèche généralement plus favorable ; vente uniquement après étude logistique et confirmation des pistes.",
      vehicle: {
        status: "conditional",
        label: "4×4 proposé sous réserve d’étude logistique",
        detail: "4×4 (Gazkar Gazelle / Toyota LC HDJ100 ou Bus Forland 4×4) avec chauffeur-guide des pistes de l’Ouest, carburant et traversées (pirogue / ferry) : intégré au devis uniquement après validation de la fiche de faisabilité.",
      },
      included: [
        ...INCLUDED_ROAD,
        "Traversées de la Manambolo (pirogue / ferry selon état de la rivière)",
        "Guides de parc et droits d’entrée du Tsingy de Bemaraha",
        "Étude logistique, moyens de communication et plan de secours",
      ],
      excluded: EXCLUDED_ROAD,
      conditions: [
        "Vente uniquement après étude logistique et confirmation des pistes.",
        "Fiche de faisabilité obligatoire : accès, carburant, état des pistes, sécurité, communications, hébergements et plan de secours.",
        "Départ adapté ou reporté en cas d’alerte météo, de route impraticable ou de problème de sécurité.",
      ],
    },
  ],
];

export const CIRCUIT_DESC = "Des trajets bien organisés, des vues panoramiques et des étapes pensées pour vous faire vivre Madagascar en toute sérénité.";

export const bg = (file) => {
  const base = file.replace(/-\d+x\d+(?=\.\w+$)/, "");
  const files = [...new Set([base, file])];
  return {
    backgroundImage: `${files.map((f) => `url("${IMG}${f}")`).join(", ")}, linear-gradient(160deg,#0f5c63,#a8452a)`,
  };
};

export const REGIONS = ["Nord", "Sud", "Est", "Ouest", "Centre"];

export const slug = (t) =>
  t
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Actualités : exemples à remplacer par l’agence
export const NEWS = [
  ["Exemple : saison des baleines", "Texte à rédiger par l’agence."],
  ["Exemple : navette des Tsingy", "Texte à rédiger par l’agence."],
];
