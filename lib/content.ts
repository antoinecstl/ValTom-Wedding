/**
 * Tout le contenu du site est ici : modifiez ce fichier pour mettre à jour
 * les textes, les liens et les hébergements sans toucher aux composants.
 */

export const wedding = {
  bride: "Valentine",
  groom: "Thomas",
  // Heure de Paris (UTC+2 en septembre)
  dateISO: "2027-09-11T15:30:00+02:00",
  dateLabel: "Samedi 11 septembre 2027",
  weekendLabel: "11 & 12 septembre 2027",
  venue: {
    name: "Château Les Hauts",
    street: "7 avenue de la Libération",
    city: "50530 Saint-Jean-le-Thomas",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Ch%C3%A2teau+Les+Hauts%2C+7+avenue+de+la+Lib%C3%A9ration%2C+50530+Saint-Jean-le-Thomas",
    wazeUrl: "https://waze.com/ul?q=7%20avenue%20de%20la%20Lib%C3%A9ration%2C%2050530%20Saint-Jean-le-Thomas&navigate=yes",
    website: "http://www.chateauleshauts.com/",
  },
};

export const links = {
  /** Liste de mariage + cagnotte en ligne */
  giftList: "https://www.ungrandjour.com/fr/mariage-valentine-thomas",
  /** Album « avant » : nos photos à nous, à consulter avant le mariage. Laisser vide tant que le lien n'existe pas. */
  photosBefore: "https://drive.google.com/drive/folders/1xRt814FupEGUhdG_GUeiD-L2N37CpbEl",
  /** Album partagé pour déposer vos photos du week-end. Laisser vide tant que le lien n'existe pas. */
  photosWedding: "https://drive.google.com/drive/folders/1ZovIhLy1L0EALdHmQhNCCqSw9tX_hSxR",
};

export type ProgrammeItem = {
  time: string;
  title: string;
  text: string;
  /** Moment auquel cet élément correspond dans le formulaire de réponse */
  rsvpKey?: RsvpEventKey;
};

export const programme: { day: string; date: string; items: ProgrammeItem[] }[] = [
  {
    day: "Samedi",
    date: "11 septembre 2027",
    items: [
      {
        time: "15h30",
        title: "Accueil",
        text: "Arrivée au Château Les Hauts. Prenez le temps de vous garer et de vous installer.",
      },
      {
        time: "16h00",
        title: "Cérémonie laïque",
        text: "Le moment où nous échangerons nos vœux, entourés de vous.",
        rsvpKey: "ceremonie",
      },
      {
        time: "17h30",
        title: "Cocktail",
        text: "Premiers toasts, apéritif et photos face à la baie du Mont-Saint-Michel.",
        rsvpKey: "ceremonie",
      },
      {
        time: "20h00",
        title: "Dîner & soirée",
        text: "Le dîner, suivi d’une soirée pour danser jusqu’au bout de la nuit.",
        rsvpKey: "diner",
      },
    ],
  },
  {
    day: "Dimanche",
    date: "12 septembre 2027",
    items: [
      {
        time: "11h45",
        title: "Brunch",
        text: "Un dernier moment ensemble, tout en douceur, pour clore le week-end.",
        rsvpKey: "brunch",
      },
    ],
  },
];

export type RsvpEventKey = "ceremonie" | "diner" | "brunch";

export const rsvpEvents: { key: RsvpEventKey; label: string; when: string }[] = [
  { key: "ceremonie", label: "Cérémonie laïque & cocktail", when: "Samedi · 16h – 20h" },
  { key: "diner", label: "Dîner & soirée", when: "Samedi · à partir de 20h" },
  { key: "brunch", label: "Brunch", when: "Dimanche · 11h45" },
];

export const diets = [
  "Végétarien",
  "Végétalien (vegan)",
  "Sans gluten",
  "Sans lactose",
  "Sans porc",
  "Halal",
  "Casher",
];

export type AccommodationType = "B&B / Hôtel" | "Gîte" | "Camping";

export type Accommodation = {
  type: AccommodationType;
  name: string;
  /** Distance à pied depuis le château, en mètres (0 = sur place) */
  distance: number | null;
  url: string;
  /** Nombre de couchages (null = variable) */
  capacity: number | null;
  note?: string;
};

export const accommodations: Accommodation[] = [
  // B&B, hôtels
  { type: "B&B / Hôtel", name: "Appart’hôtel de la Baie", distance: 210, url: "https://www.appart-hotel-delabaie.fr", capacity: 31 },
  { type: "B&B / Hôtel", name: "Villa Montgommery", distance: 120, url: "https://villamontgommery.com", capacity: 18 },
  {
    type: "B&B / Hôtel",
    name: "Villa Sans Façon",
    distance: 640,
    url: "https://www.saintjeanlethomas.com/Villa-Sans-Facon-2-chambres-d-hotes-2-pers-Baie-du-Mont-Saint-Michel-Saint-Jean-le-Thomas_a810.html",
    capacity: 4,
  },
  {
    type: "B&B / Hôtel",
    name: "Chez Sabine Cari-Bonnot",
    distance: 40,
    url: "https://www.saintjeanlethomas.com/sabine-cari-bonnot-apt-2-pers-baie-du-mont-saint-michel-saint-jean-le-thomas_a268.html",
    capacity: 2,
  },
  { type: "B&B / Hôtel", name: "Villa Les Dunes", distance: 660, url: "https://www.booking.com/hotel/fr/villa-les-dunes.fr.html", capacity: 14 },
  { type: "B&B / Hôtel", name: "Casa Adam’s", distance: 210, url: "https://www.casa-adams.com", capacity: 12, note: "1 chambre PMR" },
  { type: "B&B / Hôtel", name: "À l’abri des vents", distance: 210, url: "https://www.alabridesvents.com", capacity: 5 },

  // Gîtes
  {
    type: "Gîte",
    name: "Baie du Mont-Saint-Michel",
    distance: 180,
    url: "https://www.booking.com/hotel/fr/baie-du-mont-saint-michel.fr.html",
    capacity: 7,
  },
  { type: "Gîte", name: "La Bertichière", distance: 360, url: "https://lafeuilleraie.e-monsite.com", capacity: 4 },
  {
    type: "Gîte",
    name: "Le Port Saint-Jean",
    distance: 530,
    url: "https://www.saintjeanlethomas.com/le-port-saint-jean-villa-1-4-pers-baie-du-mont-saint-michel-saint-jean-le-thomas_a1280.html",
    capacity: 4,
  },
  {
    type: "Gîte",
    name: "Appartement Marsais",
    distance: 690,
    url: "https://www.saintjeanlethomas.com/m-mme-marsais-apt-2-4-pers-baie-du-mont-saint-michel-saint-jean-le-thomas_a119.html",
    capacity: 4,
  },
  {
    type: "Gîte",
    name: "La Parenthèse",
    distance: 350,
    url: "https://www.booking.com/hotel/fr/la-parenthese-mont-saint-michel.fr.html",
    capacity: 6,
  },
  { type: "Gîte", name: "Côté Dune", distance: 700, url: "https://www.airbnb.com/l/svwcfcpt", capacity: 8 },
  { type: "Gîte", name: "Manava Villa", distance: 740, url: "https://manava-villa.com/", capacity: 12 },
  {
    type: "Gîte",
    name: "Le Pré Belliard",
    distance: 700,
    url: "https://www.saintjeanlethomas.com/le-pre-belliard-gite-1-6-pers-de-grand-confort-en-baie-du-mt-st-michel_a26.html",
    capacity: 6,
  },
  {
    type: "Gîte",
    name: "Maison à 50 m de la plage",
    distance: 650,
    url: "https://www.booking.com/hotel/fr/maison-a-50-m-de-la-plage-saint-jean-le-thomas.fr.html",
    capacity: 8,
  },
  {
    type: "Gîte",
    name: "Les Genêts d’Or",
    distance: 750,
    url: "https://www.booking.com/hotel/fr/les-genets-d-or-saint-jean-le-thomas.fr.html",
    capacity: 7,
  },
  {
    type: "Gîte",
    name: "Appartement proche de la baie",
    distance: 400,
    url: "https://www.airbnb.fr/rooms/1322449932244401730",
    capacity: 5,
  },
  {
    type: "Gîte",
    name: "Appartement bord de mer",
    distance: 700,
    url: "https://www.airbnb.fr/rooms/1184480002468618711",
    capacity: 4,
    note: "2 à 4 personnes",
  },
  {
    type: "Gîte",
    name: "L’Étoile de la Mer",
    distance: 610,
    url: "http://etoiledelamer.org/fr/",
    capacity: 112,
    note: "17 chambres doubles, 6 individuelles, 15 familiales (4 à 5 pers.)",
  },
  { type: "Gîte", name: "Ma cabane à la plage", distance: 900, url: "https://www.macabanealaplage.com/", capacity: 2 },
  {
    type: "Gîte",
    name: "Cabane de plage « D’amour et d’eau fraîche »",
    distance: 900,
    url: "https://www.airbnb.fr/rooms/914360223641410379",
    capacity: 4,
  },
  { type: "Gîte", name: "Chez DamDam", distance: 1000, url: "https://chezdamdam.com/", capacity: 20, note: "Ouverture début 2027" },
  {
    type: "Gîte",
    name: "Autres logements sur Airbnb",
    distance: null,
    url: "https://www.airbnb.fr/s/saint~jean~le~thomas--france/homes",
    capacity: null,
    note: "Liste complémentaire",
  },

  // Camping
  {
    type: "Camping",
    name: "Camping municipal · emplacements de passage",
    distance: 900,
    url: "https://www.saintjeanlethomas.com/camping-municipal-de-saint-jean-le-thomas-_a192.html",
    capacity: 53,
    note: "23 emplacements",
  },
  {
    type: "Camping",
    name: "Camping · bungalows et mobil-homes à louer",
    distance: 900,
    url: "https://www.leboncoin.fr/carte/locations_saisonnieres?lat=48.73161&lng=-1.52202&holidays_real_estate_type=bungalow%2Ccabane%2Ccaravane%2Cchalet",
    capacity: 31,
    note: "Emplacements fixes",
  },
];

export const accommodationsSource =
  "https://www.saintjeanlethomas.com/Hebergements-a-Saint-Jean-le-Thomas-et-environs-immediats_a11.html";

export type Parking = {
  name: string;
  hint: string;
  /** Distance à pied jusqu’au château, en mètres (relevé de la mairie) */
  distance: number;
  /** Nombre de places, approximatif */
  spots: number;
  /** Position GPS (OpenStreetMap) */
  lat: number;
  lon: number;
  recommended?: boolean;
};

export const chateauPosition = { lat: 48.73158, lon: -1.52021 };

export const parkings: Parking[] = [
  { name: "Belloir", hint: "près de l’épicerie", distance: 150, spots: 15, lat: 48.73063, lon: -1.52193 },
  { name: "Clémenceau", hint: "derrière l’arrêt de bus", distance: 250, spots: 10, lat: 48.73, lon: -1.51871 },
  {
    name: "Centre-bourg",
    hint: "La Bunelle, terrain multisport",
    distance: 300,
    spots: 80,
    lat: 48.72895,
    lon: -1.523,
    recommended: true,
  },
  { name: "La Cale", hint: "près de la plage", distance: 600, spots: 30, lat: 48.73, lon: -1.52883 },
  { name: "Dubosq", hint: "près de l’église", distance: 600, spots: 80, lat: 48.7303, lon: -1.51287 },
  { name: "Leclerc", hint: "près du cimetière", distance: 800, spots: 50, lat: 48.72729, lon: -1.5135 },
  { name: "Pignochet", hint: "près du camping", distance: 900, spots: 150, lat: 48.72332, lon: -1.52379 },
];

/** Itinéraire Google Maps vers une position GPS */
export const directionsTo = (lat: number, lon: number) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;
