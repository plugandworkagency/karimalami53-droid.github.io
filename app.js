/**
 * PLUG & WORK AGENCY — APPLICATION JAVASCRIPT
 * Cabinet de commercialisation immobilière — Casablanca
 */

function resolveAsset(url) {
    if (!url) return 'assets/images/logo_masterpiece_didot.png';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return url.replace(/^\//, '');
}

function stripEmojis(str) {
    if (!str) return '';
    return String(str)
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}]/gu, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
}

// Minimalist Lucide-style inline SVG icons (stroke-width="1.5")
const ICONS = {
    area: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M9 21V9"/></svg>',
    bed: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>',
    bath: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M7 19v2"/><path d="M17 19v2"/></svg>',
    car: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>'
};

// --- 1. Base de données des biens & programmes ---
const DEFAULT_PROPERTIES = [
    {
        id: "dar_bouazza",
        category: "villa",
        title: "Villa contemporaine avec piscine",
        subtitle: "Dar Bouazza, Casablanca",
        location: "Dar Bouazza",
        badge: "Mandat exclusif",
        price: 10000000,
        priceDisplay: "10 000 000 DH",
        surfaceHabitable: "540 m² construits",
        surfaceTerrain: "606 m² terrain",
        chambres: 5,
        sdb: 5,
        garage: "3 véhicules",
        description: "Villa d'architecte implantée à Dar Bouazza sur une parcelle de 606 m² développant 540 m² construits. Jardin paysager sans vis-à-vis avec piscine, réceptions traversantes, climatisation centralisée, cuisine équipée et garage couvert pour 3 véhicules.",
        features: ["Piscine privée", "Jardin sans vis-à-vis", "Climatisation centralisée", "Garage 3 véhicules", "Terrain 606 m²", "540 m² construits"],
        images: [
            "assets/properties/dar_bouazza/dar_bouazza_1.jpg",
            "assets/properties/dar_bouazza/dar_bouazza_2.jpg",
            "assets/properties/dar_bouazza/dar_bouazza_3.jpg",
            "assets/properties/dar_bouazza/dar_bouazza_4.jpg",
            "assets/properties/dar_bouazza/dar_bouazza_5.jpg",
            "assets/properties/dar_bouazza/dar_bouazza_6.jpg",
            "assets/properties/dar_bouazza/dar_bouazza_7.jpg",
            "assets/properties/dar_bouazza/dar_bouazza_8.jpg",
            "assets/properties/dar_bouazza/dar_bouazza_9.jpg",
            "assets/properties/dar_bouazza/dar_bouazza_10.jpg",
            "assets/properties/dar_bouazza/dar_bouazza_11.jpg",
            "assets/properties/dar_bouazza/dar_bouazza_12.jpg",
            "assets/properties/dar_bouazza/dar_bouazza_13.jpg",
            "assets/properties/dar_bouazza/dar_bouazza_14.jpg",
            "assets/properties/dar_bouazza/dar_bouazza_15.jpg"
        ],
        imageCaptions: [
            "Façade principale et accès véhicule",
            "Piscine et terrasse solarium sans vis-à-vis",
            "Salon de réception lumineux",
            "Espace salle à manger ouvert",
            "Suite parentale avec balcon",
            "Dressing aménagé sur mesure",
            "Salle de bain en marbre avec baignoire îlot",
            "Cuisine contemporaine avec îlot central",
            "Seconde chambre avec salle d'eau intégrée",
            "Chambre spacieuse sur jardin",
            "Salle d'eau secondaire",
            "Perspective sur le jardin arboré",
            "Terrasse extérieure aménagée",
            "Éclairage architectural en façade",
            "Vue d'ensemble de la parcelle (606 m²)"
        ]
    },
    {
        id: "ain_diab",
        category: "villa",
        title: "Villa de maître — Aïn Diab",
        subtitle: "Aïn Diab / Anfa, Casablanca",
        location: "Aïn Diab",
        badge: "Vendu",
        statusClass: "badge-sold",
        price: 9500000,
        priceDisplay: "Vendu (9 500 000 DH)",
        surfaceHabitable: "480 m²",
        surfaceTerrain: "650 m²",
        chambres: 5,
        sdb: 4,
        garage: "3 véhicules",
        description: "Propriété située dans un secteur résidentiel calme d'Aïn Diab, à proximité de la Corniche. Vendue sous mandat exclusif par Plug & Work Agency. Vous êtes propriétaire à Aïn Diab ou Anfa et envisagez une mise en vente ? Demandez une estimation confidentielle.",
        features: ["Vendu sous mandat exclusif", "Triple réception", "Jardin arboré", "Menuiserie et marbre", "650 m² de terrain"],
        images: [
            "assets/properties/ain_diab/ain_diab_1.jpg",
            "assets/properties/ain_diab/ain_diab_2.jpg",
            "assets/properties/ain_diab/ain_diab_3.jpg",
            "assets/properties/ain_diab/ain_diab_4.jpg",
            "assets/properties/ain_diab/ain_diab_5.jpg",
            "assets/properties/ain_diab/ain_diab_6.jpg",
            "assets/properties/ain_diab/ain_diab_7.jpg",
            "assets/properties/ain_diab/ain_diab_8.jpg",
            "assets/properties/ain_diab/ain_diab_9.jpg",
            "assets/properties/ain_diab/ain_diab_10.jpg"
        ],
        imageCaptions: [
            "Allée d'entrée et façade",
            "Parc paysager et allées privatives",
            "Salons de réception",
            "Espace cheminée et boiseries",
            "Suite principale avec terrasse sur jardin",
            "Salle de bain en marbre blanc",
            "Cuisine dînatoire équipée",
            "Chambre de réception",
            "Piscine et espace extérieur",
            "Vue d'ensemble du domaine (650 m²)"
        ]
    },
    {
        id: "appartement_168m2",
        category: "appartement",
        title: "Appartement avec terrasse — 168 m²",
        subtitle: "Casablanca • Résidence sécurisée",
        location: "Casablanca",
        badge: "Disponible • 168 m²",
        price: 3200000,
        priceDisplay: "3 200 000 DH",
        surfaceHabitable: "168 m²",
        surfaceTerrain: "Terrasse aménagée",
        chambres: 3,
        sdb: 2,
        garage: "1 place titrée",
        description: "Appartement de 168 m² situé au sein d'une résidence sécurisée à Casablanca. Double salon lumineux, 3 chambres dont une suite parentale avec dressing sur mesure, 2 salles de bain dont une vasque en onyx rétroéclairé, couloir de distribution en marbre et terrasse privative sans vis-à-vis. Climatisation réversible intégrée et place de parking titrée en sous-sol.",
        features: [
            "Surface de 168 m²",
            "Double salon lumineux",
            "3 chambres dont suite parentale",
            "Terrasse aménagée sans vis-à-vis",
            "Vasque onyx rétroéclairé et marbre",
            "Place de parking titrée en sous-sol",
            "Climatisation réversible intégrée"
        ],
        images: [
            "assets/properties/appartement_168m2/appt_168m2_2_salon.jpg",
            "assets/properties/appartement_168m2/appt_168m2_1_terrasse.jpg",
            "assets/properties/appartement_168m2/appt_168m2_3_hall.jpg",
            "assets/properties/appartement_168m2/appt_168m2_4_sdb.jpg",
            "assets/properties/appartement_168m2/appt_168m2_5_chambre.jpg"
        ],
        imageCaptions: [
            "Double salon de réception lumineux",
            "Terrasse aménagée exposée plein sud",
            "Hall et galerie de distribution en marbre",
            "Salle de bain avec plan vasque en onyx",
            "Suite parentale avec dressing et climatisation"
        ]
    },
    {
        id: "ben_kaddour_180m2",
        category: "appartement",
        title: "Appartement 180 m² — Rue Ben Kaddour",
        subtitle: "Casablanca • Racine / Triangle d'Or",
        location: "Racine",
        badge: "Disponible • Racine",
        price: 3500000,
        priceDisplay: "3 500 000 DH",
        surfaceHabitable: "180 m²",
        surfaceTerrain: "Balcon sur avenue",
        chambres: 3,
        sdb: 2,
        garage: "1 place titrée",
        description: "Appartement de 180 m² situé rue Abdellatif Ben Kaddour, au cœur du quartier Racine. Il comprend 3 chambres dont une suite parentale avec sol en marbre, 2 salles de bain avec douche à l'italienne, un vaste séjour et un balcon filant offrant une vue dégagée et arborée sur l'avenue. Immeuble sécurisé avec ascenseur et place de parking titrée au sous-sol.",
        features: [
            "Surface de 180 m²",
            "Rue Abdellatif Ben Kaddour",
            "3 chambres dont suite parentale",
            "Balcon avec vue arborée",
            "Douche à l'italienne et vasque suspendue",
            "Parking titré au sous-sol",
            "Immeuble sécurisé avec ascenseur"
        ],
        images: [
            "assets/properties/ben_kaddour_180m2/ben_kaddour_1_vue_balcon.jpg",
            "assets/properties/ben_kaddour_180m2/ben_kaddour_2_suite_parentale.jpg",
            "assets/properties/ben_kaddour_180m2/ben_kaddour_3_sdb_italienne.jpg",
            "assets/properties/ben_kaddour_180m2/ben_kaddour_4_chambre.jpg"
        ],
        imageCaptions: [
            "Balcon privatif sur l'avenue Ben Kaddour",
            "Suite parentale avec sol en marbre",
            "Salle de bain avec douche à l'italienne",
            "Chambre lumineuse avec rangements intégrés"
        ]
    },
    {
        id: "cfc_studio",
        category: "studio",
        title: "Studio neuf — Casablanca Finance City",
        subtitle: "Casablanca Finance City (CFC)",
        location: "CFC",
        badge: "Loué en 48 h",
        statusClass: "badge-rented",
        price: 1250000,
        priceDisplay: "Loué (7 500 DH / mois)",
        surfaceHabitable: "50 m²",
        surfaceTerrain: "50 m²",
        chambres: 1,
        sdb: 1,
        garage: "1 place titrée",
        description: "Studio neuf loué en 48 heures par Plug & Work Agency à Casablanca Finance City (CFC), avec dossier locataire vérifié. Propriétaires à CFC : confiez-nous la mise en location ou l'arbitrage patrimonial de votre actif.",
        features: ["Loué en 48 h", "Sécurité et conciergerie 24/7", "Loyer : 7 500 DH / mois", "Rendement locatif brut 7,5 %"],
        images: [
            "assets/properties/cfc_studio/studio_cfc_1.jpg",
            "assets/properties/cfc_studio/studio_cfc_2.jpg",
            "assets/properties/cfc_studio/studio_cfc_3.jpg",
            "assets/properties/cfc_studio/studio_cfc_4.jpg",
            "assets/properties/cfc_studio/studio_cfc_5.jpg",
            "assets/properties/cfc_studio/studio_cfc_6.jpg",
            "assets/properties/cfc_studio/studio_cfc_7.jpg",
            "assets/properties/cfc_studio/studio_cfc_8.jpg"
        ],
        imageCaptions: [
            "Pièce de vie avec baies vitrées toute hauteur",
            "Cuisine américaine équipée",
            "Espace nuit et dressing sur mesure",
            "Salle d'eau à l'italienne",
            "Terrasse privative sur CFC",
            "Hall d'accueil de la résidence",
            "Espace résidents",
            "Façade de la tour contemporaine"
        ]
    },
    {
        id: "gloria",
        category: "appartement",
        isProgramme: true,
        title: "Résidence Gloria 2",
        subtitle: "Casablanca • Oulad Azzouz (Axe Dar Bouazza)",
        location: "Casablanca (Oulad Azzouz)",
        badge: "Éligible Aide de l'État",
        googleMapsUrl: "https://maps.google.com/?q=33.520374,-7.773057",
        coordinates: { lat: 33.520374, lng: -7.773057 },
        price: 627200,
        priceDisplay: "Dès 627 200 DH (9 800 DH/m²)",
        surfaceHabitable: "64 à 108 m²",
        surfaceTerrain: "Cours privatives jusqu'à 25 m²",
        chambres: "2 ou 3",
        sdb: 2,
        garage: "Parking titré",
        description: "Ensemble résidentiel et commercial commercialisé en exclusivité par Plug & Work Agency à Casablanca — Oulad Azzouz (axe Dar Bouazza / Errahma). 12 lots disponibles au tarif promoteur fixe de 9 800 DH/m². Les appartements F3 de 64 m² à 627 200 DH respectent le plafond de 700 000 DH et sont éligibles à l'Aide Directe au Logement.",
        features: [
            "Secteur Oulad Azzouz (Axe Dar Bouazza)",
            "Tarif promoteur fixe : 9 800 DH/m²",
            "Éligible Aide Directe de l'État (< 700 000 DH)",
            "9 appartements (64 à 108 m²) et 3 commerces",
            "Ascenseur et parking titré en sous-sol",
            "Titres fonciers individuels disponibles"
        ],
        images: [
            "assets/properties/gloria_residence.jpg",
            "assets/properties/gloria/gloria_real_salon_1.jpg",
            "assets/properties/gloria/gloria_real_cuisine.jpg",
            "assets/properties/gloria/gloria_real_suite_parentale.jpg",
            "assets/properties/gloria/gloria_real_sdb_marbre.jpg",
            "assets/properties/gloria/gloria_real_sdb_cabine.jpg",
            "assets/properties/gloria/gloria_real_chambre_2.jpg",
            "assets/properties/gloria/gloria_real_chambre_3.jpg",
            "assets/properties/gloria/gloria_real_hall.jpg",
            "assets/properties/gloria/gloria_real_couloir.jpg",
            "assets/properties/gloria/gloria_real_chambre_vue.jpg",
            "assets/properties/gloria/gloria_lot_9_apt_64m2_et2.jpg",
            "assets/properties/gloria/gloria_lot_12_apt_64m2_et3.jpg",
            "assets/properties/gloria/gloria_lot_7_apt_86m2_et2.jpg",
            "assets/properties/gloria/gloria_lot_10_apt_86m2_et3.jpg",
            "assets/properties/gloria/gloria_lot_6_apt_87m2_et1.jpg",
            "assets/properties/gloria/gloria_lot_8_apt_96m2_et2.jpg",
            "assets/properties/gloria/gloria_lot_11_apt_96m2_et3.jpg",
            "assets/properties/gloria/gloria_lot_4_apt_97m2_et1.jpg",
            "assets/properties/gloria/gloria_lot_5_apt_108m2_et1.jpg",
            "assets/properties/gloria/gloria_lot_1_magasin_152m2.jpg",
            "assets/properties/gloria/gloria_lot_2_magasin_45m2.jpg",
            "assets/properties/gloria/gloria_lot_3_magasin_174m2.jpg"
        ],
        imageCaptions: [
            "Façade contemporaine et entrée de la Résidence Gloria 2",
            "Salon de réception — sol en marbre et éclairage indirect",
            "Cuisine contemporaine équipée avec plan en granit",
            "Suite parentale avec parquet et balcon",
            "Salle de bain principale — douche à l'italienne et grès cérame",
            "Seconde salle d'eau avec cabine vitrée",
            "Chambre secondaire avec double vitrage",
            "Troisième chambre ou bureau",
            "Hall d'entrée et dégagement",
            "Couloir de distribution avec portes bois",
            "Perspective chambre avec baie vitrée coulissante",
            "Lot 9 — F3 64 m² (2e étage) — 627 200 DH — Éligible Aide État",
            "Lot 12 — F3 64 m² (3e étage) — 627 200 DH — Éligible Aide État",
            "Lot 7 — Appartement 86 m² (2e étage) — 842 800 DH",
            "Lot 10 — Appartement 86 m² (3e étage) — 842 800 DH",
            "Lot 6 — Appartement 87 m² (1er étage) — 852 600 DH",
            "Lot 8 — Appartement 96 m² (2e étage) — 940 800 DH",
            "Lot 11 — Appartement 96 m² (3e étage) — 940 800 DH",
            "Lot 4 — Appartement 97 m² (1er étage) — 950 600 DH",
            "Lot 5 — Appartement 108 m² (1er étage) — 1 058 400 DH",
            "Lot 1 — Local commercial 152 m² (Rez-de-chaussée)",
            "Lot 2 — Local commercial 45 m² (Rez-de-chaussée)",
            "Lot 3 — Local commercial d'angle 174 m² (Rez-de-chaussée)"
        ]
    },
    {
        id: "victoria",
        category: "appartement",
        isProgramme: true,
        title: "Projet Victoria Square",
        subtitle: "Périphérie Sud • Bouskoura",
        location: "Bouskoura",
        badge: "Haut standing",
        price: 831300,
        priceDisplay: "Dès 831 300 DH",
        surfaceHabitable: "95 à 152 m²",
        surfaceTerrain: "Terrasses 7 à 36 m²",
        chambres: "2 à 4",
        sdb: 2,
        garage: "Sous-sol titré",
        description: "Programme résidentiel contemporain commercialisé par Plug & Work Agency à Bouskoura. Appartements familiaux de 95 m² à 152 m² dotés de terrasses de 7 à 36 m², stationnement titré en sous-sol et prestations architecturales soignées.",
        features: [
            "Surfaces de 95 à 152 m²",
            "Terrasses de 7 à 36 m²",
            "Stationnement titré en sous-sol",
            "Isolation phonique et thermique",
            "Menuiserie aluminium et sols en marbre"
        ],
        images: [
            "assets/properties/victoria/victoria_photo_5.jpg",
            "assets/properties/victoria/victoria_photo_1.jpg",
            "assets/properties/victoria/victoria_photo_2.jpg",
            "assets/properties/victoria/victoria_photo_3.jpg",
            "assets/properties/victoria/victoria_photo_4.jpg",
            "assets/properties/victoria/victoria_photo_6.jpg",
            "assets/properties/victoria/victoria_photo_7.jpg",
            "assets/properties/victoria/victoria_photo_8.jpg",
            "assets/properties/victoria/victoria_photo_9.jpg",
            "assets/properties/victoria/victoria_photo_10.jpg",
            "assets/properties/victoria/victoria_photo_11.jpg",
            "assets/properties/victoria/victoria_photo_12.jpg",
            "assets/properties/victoria/victoria_photo_13.jpg",
            "assets/properties/victoria/victoria_photo_14.jpg",
            "assets/properties/victoria/victoria_photo_15.jpg",
            "assets/properties/victoria/victoria_crea_1.png"
        ],
        imageCaptions: [
            "Salon de réception avec sol en marbre",
            "Chambre principale aménagée",
            "Suite parentale lumineuse",
            "Façades contemporaines et terrasses sud",
            "Chambre secondaire avec vue dégagée",
            "Cuisine contemporaine intégrée",
            "Suite parentale avec dressing",
            "Salle de bain avec douche à l'italienne",
            "Chambre secondaire lumineuse",
            "Salle d'eau contemporaine",
            "Stationnement en sous-sol titré",
            "Suite parentale ouverte sur balcon",
            "Double séjour ouvert sur salle à manger",
            "Balcons avec vue dégagée",
            "Cuisine équipée donnant sur terrasse",
            "Visuel commercial du programme Victoria Square"
        ]
    },
    {
        id: "oumel",
        category: "appartement",
        isProgramme: true,
        title: "Résidence Oumel",
        subtitle: "Casablanca • Ferme Bretonne (Ghandi / Tramway)",
        location: "Ferme Bretonne",
        badge: "Exclusivité",
        price: 1496000,
        priceDisplay: "Dès 1 496 000 DH",
        surfaceHabitable: "49 à 115 m²",
        surfaceTerrain: "Terrasses jusqu'à 43 m²",
        chambres: "1 ou 2 (F2 et F3)",
        sdb: "1 ou 2",
        garage: "Sous-sol titré inclus",
        description: "Résidence intimiste commercialisée en exclusivité par Plug & Work Agency dans le quartier Ferme Bretonne à Casablanca, à proximité immédiate du boulevard Ghandi et du tramway. 20 appartements F2 et F3 dont 15 lots disponibles, avec terrasses jusqu'à 43 m², marbre au sol, climatisation réversible gainée et place de parking titrée en sous-sol incluse.",
        features: [
            "Mandat exclusif Plug & Work Agency",
            "Quartier Ferme Bretonne — proximité Ghandi & Tramway",
            "20 appartements F2 & F3 (15 lots disponibles)",
            "Terrasses privatives jusqu'à 43 m²",
            "Marbre au sol et climatisation réversible gainée",
            "Parking titré en sous-sol inclus",
            "F2 Attique dès 1 496 000 DH • F3 dès 1 581 000 DH"
        ],
        images: [
            "assets/properties/oumel/02_facade.jpg",
            "assets/properties/oumel/04_balcons.jpg",
            "assets/properties/oumel/03_salon.jpg",
            "assets/properties/oumel/05_sejour.jpg",
            "assets/properties/oumel/06_suite_parentale.jpg",
            "assets/properties/oumel/01_reveal_hero.jpg"
        ],
        imageCaptions: [
            "Façade sur rue et lignes contemporaines",
            "Balcons et terrasses privatives",
            "Salon de réception avec sol en marbre",
            "Séjour et cuisine ouverte",
            "Suite parentale avec salle de bain dédiée",
            "Perspective architecturale de la Résidence Oumel"
        ]
    },
    {
        id: "terrain_sina",
        category: "terrain",
        title: "Foncier stratégique pour promotion",
        subtitle: "Casablanca (Racine, Bd d'Anfa, Dar Bouazza, Bouskoura)",
        location: "Bouskoura",
        badge: "Sous compromis",
        statusClass: "badge-pending",
        price: 1300000,
        priceDisplay: "Sous compromis",
        surfaceHabitable: "Zonage R+7 à Villas",
        surfaceTerrain: "600 m² à 59 000 m²",
        chambres: "-",
        sdb: "-",
        garage: "Voies 20-30 m",
        description: "Portefeuille de terrains destinés aux opérations de promotion immobilière sous compromis par Plug & Work Agency. Promoteurs : confiez-nous le sourcing foncier et la commercialisation de vos programmes.",
        features: ["Sous compromis Plug & Work Agency", "Zonages vérifiés", "Titres fonciers apurés", "Proximité grands axes"],
        images: [
            "assets/properties/terrain_ibnou_sina.png"
        ],
        imageCaptions: [
            "Plan de situation et repérage parcellaire"
        ]
    }
];

// --- Stockage haute capacité IndexedDB (compatibilité admin.html) ---
const PW_DB_NAME = 'PlugAndWorkDB';
const PW_STORE = 'properties';

function openPWDB() {
    return new Promise((resolve) => {
        if (!window.indexedDB) return resolve(null);
        try {
            const req = indexedDB.open(PW_DB_NAME, 1);
            req.onupgradeneeded = () => {
                if (!req.result.objectStoreNames.contains(PW_STORE)) {
                    req.result.createObjectStore(PW_STORE);
                }
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => resolve(null);
        } catch (e) {
            resolve(null);
        }
    });
}

async function loadFromPWDB() {
    try {
        const db = await openPWDB();
        if (!db) return null;
        return new Promise((resolve) => {
            const tx = db.transaction(PW_STORE, 'readonly');
            const req = tx.objectStore(PW_STORE).get('pw_properties');
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => resolve(null);
        });
    } catch (e) {
        return null;
    }
}

async function saveToPWDB(data) {
    try {
        const db = await openPWDB();
        if (!db) return false;
        return new Promise((resolve) => {
            const tx = db.transaction(PW_STORE, 'readwrite');
            tx.objectStore(PW_STORE).put(data, 'pw_properties');
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => resolve(false);
        });
    } catch (e) {
        return false;
    }
}

window.loadFromPWDB = loadFromPWDB;
window.saveToPWDB = saveToPWDB;

function syncPropertiesWithDefaults(props) {
    if (!Array.isArray(props)) return DEFAULT_PROPERTIES;
    const merged = props.map(p => {
        const def = DEFAULT_PROPERTIES.find(d => d.id === p.id);
        if (def) {
            if (!p.images || p.images.length < def.images.length) {
                p.images = def.images;
            }
            if (!p.imageCaptions || p.imageCaptions.length < (def.imageCaptions || []).length) {
                p.imageCaptions = def.imageCaptions;
            }
        }
        return p;
    });

    DEFAULT_PROPERTIES.forEach(def => {
        if (!merged.some(p => p.id === def.id)) {
            const defIndex = DEFAULT_PROPERTIES.indexOf(def);
            if (defIndex >= 0 && defIndex < merged.length) {
                merged.splice(defIndex, 0, def);
            } else {
                merged.push(def);
            }
        }
    });

    return merged;
}

function loadProperties() {
    try {
        const stored = localStorage.getItem('pw_properties');
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed) && parsed.length > 0) return syncPropertiesWithDefaults(parsed);
        }
    } catch (e) {
        console.warn('LocalStorage indisponible, chargement du catalogue par défaut.', e);
    }
    return DEFAULT_PROPERTIES;
}

let PROPERTIES = loadProperties();
window.PROPERTIES = PROPERTIES;
window.DEFAULT_PROPERTIES = DEFAULT_PROPERTIES;
window.syncPropertiesWithDefaults = syncPropertiesWithDefaults;

if (typeof window !== 'undefined') {
    loadFromPWDB().then(idbProps => {
        if (Array.isArray(idbProps) && idbProps.length > 0) {
            PROPERTIES = syncPropertiesWithDefaults(idbProps);
            window.PROPERTIES = PROPERTIES;
            if (typeof renderProperties === 'function') renderProperties();
            if (typeof updateProgramsShowcase === 'function') updateProgramsShowcase();
        }
    });
}

window.refreshPropertiesFromStorage = async function() {
    const idbProps = await loadFromPWDB();
    if (Array.isArray(idbProps) && idbProps.length > 0) {
        PROPERTIES = syncPropertiesWithDefaults(idbProps);
    } else {
        PROPERTIES = loadProperties();
    }
    window.PROPERTIES = PROPERTIES;
    if (typeof renderProperties === 'function') renderProperties();
    if (typeof updateProgramsShowcase === 'function') updateProgramsShowcase();
};

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// --- 2. Rendu du Catalogue de Biens ---
function renderProperties(filterCategory = 'all', filterLocation = 'all', filterBudget = 'all') {
    const grid = document.getElementById('propertiesGrid');
    if (!grid) return;

    const filtered = PROPERTIES.filter(prop => {
        if (filterCategory && filterCategory !== 'all') {
            if (filterCategory === 'programme') {
                const isProg = prop.category === 'programme' ||
                               prop.id === 'gloria' ||
                               prop.id === 'victoria' ||
                               prop.id === 'oumel' ||
                               prop.isProgramme;
                if (!isProg) return false;
            } else if (filterCategory === 'appartement') {
                const isAppart = prop.category === 'appartement' ||
                                 prop.id === 'gloria' ||
                                 prop.id === 'victoria' ||
                                 prop.id === 'oumel';
                if (!isAppart) return false;
            } else if (prop.category !== filterCategory) {
                return false;
            }
        }

        if (filterLocation && filterLocation !== 'all') {
            const locKey = filterLocation.toLowerCase();
            const propLoc = (prop.location || '').toLowerCase();
            const propSub = (prop.subtitle || '').toLowerCase();
            const propTitle = (prop.title || '').toLowerCase();
            const matchLoc = propLoc.includes(locKey) || propSub.includes(locKey) || propTitle.includes(locKey);
            if (!matchLoc) return false;
        }

        if (filterBudget && filterBudget !== 'all') {
            const maxBudget = parseFloat(filterBudget);
            if (!isNaN(maxBudget) && prop.price > maxBudget) {
                return false;
            }
        }

        return true;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-properties-state">
                <span class="eyebrow">Recherche sans correspondance exacte</span>
                <h3 class="prop-title" style="margin-bottom: 10px;">Aucun bien ne correspond aux critères sélectionnés</h3>
                <p style="color: var(--text-secondary); max-width: 520px; margin: 0 auto 24px; font-size: 14px;">
                    Nous disposons également de mandats confidentiels non publiés à Casablanca. Réinitialisez les filtres ou précisez-nous votre recherche par message direct.
                </p>
                <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                    <button type="button" class="btn btn-primary btn-sm" onclick="resetAllFilters()">Réinitialiser les filtres</button>
                    <a href="https://wa.me/212661060796?text=Bonjour%20Plug%20%26%20Work%20Agency%2C%20je%20recherche%20un%20bien%20%C3%A0%20Casablanca%20selon%20des%20crit%C3%A8res%20pr%C3%A9cis." target="_blank" rel="noopener" class="btn btn-outline btn-sm">Contacter sur WhatsApp</a>
                </div>
            </div>
        `;
    } else {
        grid.innerHTML = filtered.map(prop => {
            const cover = resolveAsset(prop.images && prop.images[0]);
            const photoCount = Array.isArray(prop.images) ? prop.images.length : 1;
            const cleanTitle = escapeHtml(stripEmojis(prop.title));
            const cleanSubtitle = escapeHtml(stripEmojis(prop.subtitle || prop.location || 'Casablanca'));
            const cleanBadge = escapeHtml(stripEmojis(prop.badge || 'Disponible'));
            const cleanPrice = escapeHtml(stripEmojis(prop.priceDisplay || 'Sur demande'));
            const cleanSurface = escapeHtml(stripEmojis(prop.surfaceHabitable || ''));
            const cleanGarage = escapeHtml(stripEmojis(prop.garage || ''));

            let statusCls = '';
            if (prop.statusClass === 'badge-sold') statusCls = 'is-sold';
            else if (prop.statusClass === 'badge-pending') statusCls = 'is-pending';

            let actionMarkup = '';
            if (prop.id === 'gloria') {
                actionMarkup = `
                    <a href="projet-gloria.html#lotsSection" class="btn btn-primary btn-sm">Consulter les lots</a>
                    <button type="button" class="link-subtle" onclick="openPropertyModal('gloria')">Dossier</button>
                `;
            } else if (prop.id === 'oumel') {
                actionMarkup = `
                    <a href="projet-oumel.html#lotsSection" class="btn btn-primary btn-sm">Consulter les lots</a>
                    <button type="button" class="link-subtle" onclick="openPropertyModal('oumel')">Dossier</button>
                `;
            } else {
                const waQuery = encodeURIComponent(`Bonjour Plug & Work Agency, je souhaite des informations sur le bien : ${stripEmojis(prop.title)} (${stripEmojis(prop.priceDisplay || '')}).`);
                actionMarkup = `
                    <button type="button" class="btn btn-outline btn-sm" onclick="openPropertyModal('${escapeHtml(prop.id)}')">Détails</button>
                    <a href="https://wa.me/212661060796?text=${waQuery}" target="_blank" rel="noopener" class="link-subtle">WhatsApp</a>
                `;
            }

            return `
                <article class="property-card" data-id="${escapeHtml(prop.id)}">
                    <div>
                        <div class="prop-media" onclick="openPropertyModal('${escapeHtml(prop.id)}')">
                            <img src="${escapeHtml(cover)}" alt="${cleanTitle}" class="prop-img" loading="lazy" onerror="this.src='assets/properties/dar_bouazza/dar_bouazza_1.jpg'">
                            <span class="prop-photo-count">${photoCount} photo${photoCount > 1 ? 's' : ''}</span>
                        </div>
                        <div class="prop-content" style="padding-bottom: 18px;">
                            <div>
                                <div class="prop-meta-top">
                                    <span class="prop-status ${statusCls}">${cleanBadge}</span>
                                </div>
                                <div class="prop-location">${cleanSubtitle}</div>
                                <h3 class="prop-title" onclick="openPropertyModal('${escapeHtml(prop.id)}')">${cleanTitle}</h3>
                                <div class="prop-features">
                                    ${cleanSurface ? `<span class="prop-feature">${ICONS.area}<span>${cleanSurface}</span></span>` : ''}
                                    ${prop.chambres && prop.chambres !== '-' ? `<span class="prop-feature">${ICONS.bed}<span>${escapeHtml(prop.chambres)} ch.</span></span>` : ''}
                                    ${prop.sdb && prop.sdb !== '-' ? `<span class="prop-feature">${ICONS.bath}<span>${escapeHtml(prop.sdb)} sdb</span></span>` : ''}
                                    ${cleanGarage && cleanGarage !== '-' ? `<span class="prop-feature">${ICONS.car}<span>${cleanGarage}</span></span>` : ''}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div style="padding: 0 24px 24px;">
                        <div class="prop-footer">
                            <div>
                                <div class="prop-price-label">Prix</div>
                                <div class="prop-price">${cleanPrice}</div>
                            </div>
                            <div class="prop-actions">
                                ${actionMarkup}
                            </div>
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    }

    updateProgramsShowcase();
}

function updateProgramsShowcase() {
    const mapProgram = (id, prefix) => {
        const prog = PROPERTIES.find(p => p.id === id);
        if (!prog) return;
        const imgEl = document.getElementById(`${prefix}ShowcaseImg`);
        const titleEl = document.getElementById(`${prefix}ShowcaseTitle`);
        const priceEl = document.getElementById(`${prefix}ShowcasePrice`);

        if (imgEl && Array.isArray(prog.images) && prog.images.length > 0) {
            const preferred = id === 'oumel' && prog.images[1] ? prog.images[1] : prog.images[0];
            imgEl.src = resolveAsset(preferred);
        }
        if (titleEl && prog.title) {
            titleEl.innerText = stripEmojis(prog.title);
        }
        if (priceEl && prog.priceDisplay) {
            priceEl.innerText = stripEmojis(prog.priceDisplay);
        }
    };

    mapProgram('oumel', 'oumel');
    mapProgram('gloria', 'gloria');
    mapProgram('victoria', 'victoria');
}

// --- 3. Modale Photo Lightbox (Split-View) ---
let modalGalleryImages = [];
let modalGalleryCaptions = [];
let currentGalleryIndex = 0;

function openModal(projectIdOrPropId) {
    let images = [];
    let captions = [];
    let title = "";
    let subtitle = "";
    let badge = "";
    let priceTag = "";
    let description = "";
    let features = [];
    let specs = [];
    let dedicatedPageUrl = "";
    let dedicatedPageLabel = "";
    let waText = "";

    const idStr = String(projectIdOrPropId || '').toLowerCase();

    if (idStr.includes('gloria')) {
        const gloriaDef = (typeof PROPERTIES !== 'undefined' && PROPERTIES.find(p => p.id === 'gloria')) ||
                          DEFAULT_PROPERTIES.find(p => p.id === 'gloria');
        title = "Résidence Gloria 2";
        subtitle = "Casablanca • Oulad Azzouz (Axe Dar Bouazza)";
        badge = "Éligible Aide Directe de l'État";
        priceTag = "Dès 627 200 DH";
        description = stripEmojis((gloriaDef && gloriaDef.description) || "");
        features = ((gloriaDef && gloriaDef.features) || []).map(stripEmojis);
        dedicatedPageUrl = "projet-gloria.html#lotsSection";
        dedicatedPageLabel = "Consulter les 12 lots de la Résidence Gloria 2";
        images = (gloriaDef && gloriaDef.images) || [];
        captions = ((gloriaDef && gloriaDef.imageCaptions) || []).map(stripEmojis);
        specs = [
            { label: "Tarif promoteur", val: "9 800 DH / m²" },
            { label: "Disponibilité", val: "12 lots titrés" },
            { label: "Aide de l'État", val: "Éligible < 700 000 DH" },
            { label: "Stationnement", val: "Parking titré sous-sol" }
        ];
        waText = "Bonjour Plug & Work Agency, je souhaite recevoir le dossier complet et les disponibilités de la Résidence Gloria 2.";
    } else if (idStr.includes('oumel')) {
        const oumelDef = (typeof PROPERTIES !== 'undefined' && PROPERTIES.find(p => p.id === 'oumel')) ||
                         DEFAULT_PROPERTIES.find(p => p.id === 'oumel');
        title = "Résidence Oumel";
        subtitle = "Casablanca • Ferme Bretonne (Ghandi / Tramway)";
        badge = "Mandat exclusif";
        priceTag = "Dès 1 496 000 DH TTC";
        description = stripEmojis((oumelDef && oumelDef.description) || "");
        features = ((oumelDef && oumelDef.features) || []).map(stripEmojis);
        dedicatedPageUrl = "projet-oumel.html#lotsSection";
        dedicatedPageLabel = "Consulter les 20 lots de la Résidence Oumel";
        images = (oumelDef && oumelDef.images) || [];
        captions = ((oumelDef && oumelDef.imageCaptions) || []).map(stripEmojis);
        specs = [
            { label: "Prix de départ", val: "1 496 000 DH (F2)" },
            { label: "Disponibilité", val: "15 lots / 20" },
            { label: "Terrasses", val: "Jusqu'à 43 m²" },
            { label: "Stationnement", val: "Sous-sol titré inclus" }
        ];
        waText = "Bonjour Plug & Work Agency, je souhaite recevoir le dossier complet et la grille tarifaire de la Résidence Oumel (Ferme Bretonne).";
    } else if (idStr.includes('victoria')) {
        const vicDef = (typeof PROPERTIES !== 'undefined' && PROPERTIES.find(p => p.id === 'victoria')) ||
                       DEFAULT_PROPERTIES.find(p => p.id === 'victoria');
        title = "Projet Victoria Square";
        subtitle = "Périphérie Sud • Bouskoura";
        badge = "Haut standing";
        priceTag = "Dès 831 300 DH";
        description = stripEmojis((vicDef && vicDef.description) || "");
        features = ((vicDef && vicDef.features) || []).map(stripEmojis);
        dedicatedPageUrl = "";
        dedicatedPageLabel = "";
        images = (vicDef && vicDef.images) || [];
        captions = ((vicDef && vicDef.imageCaptions) || []).map(stripEmojis);
        specs = [
            { label: "Surfaces", val: "95 à 152 m²" },
            { label: "Terrasses", val: "7 à 36 m²" },
            { label: "Stationnement", val: "Sous-sol titré" },
            { label: "Chambres", val: "2 à 4 chambres" }
        ];
        waText = "Bonjour Plug & Work Agency, je souhaite recevoir le dossier et les disponibilités du Projet Victoria Square à Bouskoura.";
    } else {
        const prop = (typeof PROPERTIES !== 'undefined' && (
                         PROPERTIES.find(p => p.id === projectIdOrPropId) ||
                         PROPERTIES.find(p => p.id && idStr === p.id.toLowerCase()) ||
                         PROPERTIES.find(p => p.id && idStr.includes(p.id.toLowerCase())) ||
                         PROPERTIES.find(p => p.id && p.id.toLowerCase().includes(idStr)) ||
                         PROPERTIES.find(p => p.title && p.title.toLowerCase().includes(idStr))
                     )) || DEFAULT_PROPERTIES.find(p => p.id === projectIdOrPropId);

        if (prop) {
            title = stripEmojis(prop.title);
            subtitle = stripEmojis(prop.subtitle || prop.location || 'Casablanca');
            badge = stripEmojis(prop.badge || 'Disponible');
            priceTag = stripEmojis(prop.priceDisplay || 'Sur demande');
            description = stripEmojis(prop.description || '');
            features = Array.isArray(prop.features) ? prop.features.map(stripEmojis) : [];
            images = (Array.isArray(prop.images) && prop.images.length > 0) ? prop.images : ["assets/properties/dar_bouazza/dar_bouazza_1.jpg"];
            captions = (Array.isArray(prop.imageCaptions) && prop.imageCaptions.length === images.length)
                ? prop.imageCaptions.map(stripEmojis)
                : images.map((_, i) => `${title} — Photographie ${i + 1}`);

            if (prop.surfaceHabitable) specs.push({ label: "Surface", val: stripEmojis(prop.surfaceHabitable) });
            if (prop.surfaceTerrain) specs.push({ label: "Extérieur / Terrain", val: stripEmojis(prop.surfaceTerrain) });
            if (prop.chambres && prop.chambres !== '-') specs.push({ label: "Chambres", val: `${prop.chambres}` });
            if (prop.sdb && prop.sdb !== '-') specs.push({ label: "Salles de bain", val: `${prop.sdb}` });
            if (prop.garage && prop.garage !== '-') specs.push({ label: "Stationnement", val: stripEmojis(prop.garage) });

            waText = `Bonjour Plug & Work Agency, je souhaite organiser une visite ou recevoir plus d'informations concernant : ${title} (${priceTag}).`;
        }
    }

    if (!images || images.length === 0) return;

    modalGalleryImages = images.map(resolveAsset);
    modalGalleryCaptions = captions;
    currentGalleryIndex = 0;

    const modal = document.getElementById('photoModal');
    if (!modal) return;

    const titleEl = document.getElementById('modalTitle');
    const subtitleEl = document.getElementById('modalSubtitle');
    const badgeEl = document.getElementById('modalBadge');
    const topBadgeEl = document.getElementById('modalTopBadge');
    const priceEl = document.getElementById('modalPriceTag');
    const photoCounterEl = document.getElementById('modalPhotoCounter');
    const specsEl = document.getElementById('modalQuickSpecs');
    const descEl = document.getElementById('modalDescription');
    const featListEl = document.getElementById('modalFeaturesList');
    const featWrapEl = document.getElementById('modalFeaturesWrapper');
    const cadastreWrap = document.getElementById('modalCadastreLink');
    const cadastreAnchor = document.getElementById('modalCadastreAnchor');
    const waBtn = document.getElementById('modalWhatsAppBtn');
    const callBtn = document.getElementById('modalCallBtn');

    if (titleEl) titleEl.innerText = title;
    if (subtitleEl) subtitleEl.innerText = subtitle;

    if (badgeEl) {
        badgeEl.innerText = badge;
        badgeEl.classList.toggle('hidden', !badge);
    }
    if (topBadgeEl) {
        topBadgeEl.innerText = badge || title;
    }
    if (priceEl) priceEl.innerText = priceTag;
    if (photoCounterEl) photoCounterEl.innerText = `1 / ${modalGalleryImages.length}`;
    if (descEl) descEl.innerText = description;

    if (specsEl) {
        specsEl.innerHTML = specs.map(s => `
            <div class="modal-spec-item">
                <span class="modal-spec-label">${escapeHtml(s.label)}</span>
                <span class="modal-spec-val">${escapeHtml(s.val)}</span>
            </div>
        `).join('');
    }

    if (featListEl) {
        if (features.length > 0) {
            featListEl.innerHTML = features.map(f => `<span class="modal-feature-chip">${escapeHtml(f)}</span>`).join('');
            if (featWrapEl) featWrapEl.classList.remove('hidden');
        } else {
            featListEl.innerHTML = '';
            if (featWrapEl) featWrapEl.classList.add('hidden');
        }
    }

    // Lien programme dédié strictement conditionnel
    if (cadastreWrap && cadastreAnchor) {
        if (dedicatedPageUrl && dedicatedPageLabel) {
            cadastreAnchor.href = dedicatedPageUrl;
            cadastreAnchor.innerText = dedicatedPageLabel;
            cadastreWrap.classList.remove('hidden');
        } else {
            cadastreAnchor.href = '#';
            cadastreAnchor.innerText = '';
            cadastreWrap.classList.add('hidden');
        }
    }

    if (waBtn) {
        waBtn.href = `https://wa.me/212661060796?text=${encodeURIComponent(waText)}`;
    }
    if (callBtn) {
        callBtn.href = "tel:+212661060796";
    }

    const stripEl = document.getElementById('modalThumbnailsStrip');
    if (stripEl) {
        stripEl.innerHTML = modalGalleryImages.map((img, idx) => `
            <button type="button" onclick="selectGalleryImage(${idx})" class="thumb-item ${idx === 0 ? 'thumb-active' : ''}" title="${escapeHtml(modalGalleryCaptions[idx] || `Photographie ${idx + 1}`)}">
                <img src="${escapeHtml(img)}" alt="Miniature ${idx + 1}">
            </button>
        `).join('');
    }

    updateGalleryImage();

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function updateGalleryImage() {
    if (!modalGalleryImages || modalGalleryImages.length === 0) return;
    const imgEl = document.getElementById('modalMainImage');
    const photoCounterEl = document.getElementById('modalPhotoCounter');
    const captionEl = document.getElementById('modalImageCaption');

    if (imgEl) {
        imgEl.src = modalGalleryImages[currentGalleryIndex];
    }
    if (photoCounterEl) {
        photoCounterEl.innerText = `${currentGalleryIndex + 1} / ${modalGalleryImages.length}`;
    }
    if (captionEl) {
        captionEl.innerText = modalGalleryCaptions[currentGalleryIndex] || `Photographie ${currentGalleryIndex + 1}`;
    }

    const thumbs = document.querySelectorAll('#modalThumbnailsStrip .thumb-item');
    thumbs.forEach((th, idx) => {
        if (idx === currentGalleryIndex) {
            th.classList.add('thumb-active');
            th.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        } else {
            th.classList.remove('thumb-active');
        }
    });
}

function selectGalleryImage(idx) {
    if (idx < 0 || idx >= modalGalleryImages.length) return;
    currentGalleryIndex = idx;
    updateGalleryImage();
}

function prevImage() {
    if (modalGalleryImages.length <= 1) return;
    currentGalleryIndex = (currentGalleryIndex - 1 + modalGalleryImages.length) % modalGalleryImages.length;
    updateGalleryImage();
}

function nextImage() {
    if (modalGalleryImages.length <= 1) return;
    currentGalleryIndex = (currentGalleryIndex + 1) % modalGalleryImages.length;
    updateGalleryImage();
}

function closeModal() {
    const modal = document.getElementById('photoModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
    }
}

window.openModal = openModal;
window.openPhotoModal = openModal;
window.openPropertyModal = openModal;
window.closeModal = closeModal;
window.closePropertyModal = closeModal;
window.prevImage = prevImage;
window.nextImage = nextImage;
window.selectGalleryImage = selectGalleryImage;

// --- Mentions Légales Modal ---
function openLegalModal() {
    const modal = document.getElementById('legalModal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeLegalModal() {
    const modal = document.getElementById('legalModal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

window.openLegalModal = openLegalModal;
window.closeLegalModal = closeLegalModal;

function initModalListeners() {
    const photoModal = document.getElementById('photoModal');
    const legalModal = document.getElementById('legalModal');

    if (photoModal) {
        photoModal.addEventListener('click', (e) => {
            if (e.target === photoModal) closeModal();
        });
    }

    if (legalModal) {
        legalModal.addEventListener('click', (e) => {
            if (e.target === legalModal) closeLegalModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        const isPhotoOpen = photoModal && !photoModal.classList.contains('hidden');
        const isLegalOpen = legalModal && !legalModal.classList.contains('hidden');

        if (isPhotoOpen) {
            if (e.key === 'Escape') closeModal();
            else if (e.key === 'ArrowLeft') { e.preventDefault(); prevImage(); }
            else if (e.key === 'ArrowRight') { e.preventDefault(); nextImage(); }
        } else if (isLegalOpen && e.key === 'Escape') {
            closeLegalModal();
        }
    });
}

// --- 4. Simulateur de Crédit Immobilier (Maroc & Aide Directe au Logement) ---
function initMortgageSimulator() {
    const pInput = document.getElementById('input-prix');
    const aInput = document.getElementById('input-apport');
    const dInput = document.getElementById('input-duree');
    const tInput = document.getElementById('input-taux');
    const aideToggle = document.getElementById('toggleAideEtat');

    if (!pInput || !aInput || !dInput || !tInput) return;

    function formatDH(num) {
        return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    }

    function calculateCredit() {
        const prix = parseFloat(pInput.value) || 1250000;
        let apportMontant = parseFloat(aInput.value) || 0;
        const applyAide = aideToggle ? aideToggle.checked : false;

        // Barème Aide Directe au Logement (Maroc)
        let aideMontant = 0;
        let aideStatutText = '';

        if (prix <= 300000) {
            if (applyAide) {
                aideMontant = 100000;
                aideStatutText = "-100 000 DH appliqués";
            } else {
                aideStatutText = "Éligible à 100 000 DH (inactive)";
            }
        } else if (prix <= 700000) {
            if (applyAide) {
                aideMontant = 70000;
                aideStatutText = "-70 000 DH appliqués";
            } else {
                aideStatutText = "Éligible à 70 000 DH (inactive)";
            }
        } else {
            aideMontant = 0;
            aideStatutText = "Non éligible (> 700 000 DH)";
        }

        const resteApresAide = Math.max(0, prix - aideMontant);
        if (apportMontant > resteApresAide) {
            apportMontant = resteApresAide;
            aInput.value = apportMontant;
        }

        const emprunt = Math.max(0, resteApresAide - apportMontant);
        const annees = parseInt(dInput.value, 10) || 20;
        const mois = annees * 12;
        const tauxAnnuel = parseFloat(tInput.value) || 4.5;
        const tauxMensuel = (tauxAnnuel / 100) / 12;

        // Estimation indicative des frais d'acquisition (~6,5% : enregistrement, conservation foncière, notaire)
        const fraisAcquisition = Math.round(prix * 0.065);

        // Calcul de la mensualité
        let mensualite = 0;
        if (emprunt > 0) {
            if (tauxMensuel > 0) {
                mensualite = (emprunt * tauxMensuel * Math.pow(1 + tauxMensuel, mois)) / (Math.pow(1 + tauxMensuel, mois) - 1);
            } else {
                mensualite = emprunt / mois;
            }
        }

        const totalCredit = Math.round(mensualite * mois);
        const coutInterets = Math.max(0, totalCredit - emprunt);
        // Taux d'endettement bancaire usuel au Maroc (~40% à 45%, base de calcul 42%)
        const salaireRecommande = mensualite > 0 ? (mensualite / 0.42) : 0;

        // Mise à jour UI contrôles
        const valPrix = document.getElementById('val-prix');
        if (valPrix) valPrix.innerText = formatDH(prix);

        const valApport = document.getElementById('val-apport');
        if (valApport) valApport.innerText = formatDH(apportMontant);

        const valDuree = document.getElementById('val-duree');
        if (valDuree) valDuree.innerText = annees;

        const valMois = document.getElementById('val-mois');
        if (valMois) valMois.innerText = mois;

        const valTaux = document.getElementById('val-taux');
        if (valTaux) valTaux.innerText = tauxAnnuel.toFixed(2);

        const aideDescEl = document.getElementById('aide-eligibility-hint');
        if (aideDescEl) {
            if (prix <= 300000) {
                aideDescEl.innerText = "Tranche <= 300 000 DH : aide directe de 100 000 DH.";
            } else if (prix <= 700000) {
                aideDescEl.innerText = "Tranche 300 001 à 700 000 DH : aide directe de 70 000 DH.";
            } else {
                aideDescEl.innerText = "Non éligible au dispositif (> 700 000 DH).";
            }
        }

        // Mise à jour UI résultats
        const resMens = document.getElementById('res-mensualite');
        if (resMens) resMens.innerText = formatDH(mensualite);

        const resAide = document.getElementById('res-aide');
        if (resAide) resAide.innerText = aideStatutText;

        const resEmp = document.getElementById('res-emprunt');
        if (resEmp) resEmp.innerText = formatDH(emprunt) + " DH";

        const resInterets = document.getElementById('res-interets');
        if (resInterets) resInterets.innerText = formatDH(coutInterets) + " DH";

        const resFrais = document.getElementById('res-frais');
        if (resFrais) resFrais.innerText = formatDH(fraisAcquisition) + " DH";

        const resTot = document.getElementById('res-total');
        if (resTot) resTot.innerText = formatDH(totalCredit) + " DH";

        const resSal = document.getElementById('res-salaire');
        if (resSal) resSal.innerText = formatDH(salaireRecommande) + " DH / mois";

        const btnValider = document.getElementById('btn-valider-financement');
        if (btnValider) {
            const aideLine = aideMontant > 0 ? `- Aide Directe au Logement déduite : ${formatDH(aideMontant)} DH\n` : '';
            const msg = "Bonjour Plug & Work Agency, suite à ma simulation de financement :\n" +
                "- Prix du bien : " + formatDH(prix) + " DH\n" +
                aideLine +
                "- Apport personnel : " + formatDH(apportMontant) + " DH\n" +
                "- Frais d'acquisition estimés (~6,5 %) : " + formatDH(fraisAcquisition) + " DH\n" +
                "- Montant emprunté : " + formatDH(emprunt) + " DH sur " + annees + " ans (" + tauxAnnuel.toFixed(2) + " %)\n" +
                "- Mensualité estimée : " + formatDH(mensualite) + " DH / mois\n" +
                "Je souhaite étudier ce plan de financement avec un conseiller.";
            btnValider.href = "https://wa.me/212661060796?text=" + encodeURIComponent(msg);
        }
    }

    [pInput, aInput, dInput, tInput].forEach(input => {
        input.addEventListener('input', calculateCredit);
    });
    if (aideToggle) {
        aideToggle.addEventListener('change', calculateCredit);
    }

    calculateCredit();
}

// --- 5. Navigation Mobile & Dropdown ---
function initMobileNavigation() {
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerClose = document.getElementById('drawerClose');
    const drawerLinks = document.querySelectorAll('#mobileDrawer a');

    function openDrawer() {
        if (mobileDrawer) mobileDrawer.classList.add('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        if (mobileDrawer) mobileDrawer.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);

    drawerLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('open')) {
            closeDrawer();
        }
    });
}

// --- 6. Notifications Toast ---
function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerText = stripEmojis(msg);
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3800);
}

// --- 7. Filtres de Recherche & Onglets Catalogue ---
function syncActiveTab(category) {
    const tabs = document.querySelectorAll('.filter-tab, .filter-btn');
    tabs.forEach(btn => {
        const filter = btn.getAttribute('data-filter');
        btn.classList.toggle('active', filter === category);
    });
}

function resetAllFilters() {
    const filterLoc = document.getElementById('searchLoc');
    const filterCat = document.getElementById('searchType');
    const filterBud = document.getElementById('searchBudget');

    if (filterLoc) filterLoc.value = 'all';
    if (filterCat) filterCat.value = 'all';
    if (filterBud) filterBud.value = 'all';

    syncActiveTab('all');
    renderProperties('all', 'all', 'all');
}
window.resetAllFilters = resetAllFilters;

function initSearchFilters() {
    const btnFilter = document.getElementById('btnExploreCatalogue');
    const filterLoc = document.getElementById('searchLoc');
    const filterCat = document.getElementById('searchType');
    const filterBud = document.getElementById('searchBudget');
    const filterTabs = document.querySelectorAll('.filter-tab, .filter-btn');

    function runSearch(scrollToResults) {
        const locVal = filterLoc ? filterLoc.value : 'all';
        const catVal = filterCat ? filterCat.value : 'all';
        const budVal = filterBud ? filterBud.value : 'all';

        syncActiveTab(catVal);
        renderProperties(catVal, locVal, budVal);

        if (scrollToResults) {
            const biensSection = document.getElementById('biens');
            if (biensSection) biensSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    if (btnFilter) {
        btnFilter.addEventListener('click', (e) => {
            e.preventDefault();
            runSearch(true);
        });
    }

    [filterLoc, filterCat, filterBud].forEach(select => {
        if (select) {
            select.addEventListener('change', () => runSearch(false));
        }
    });

    filterTabs.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter') || 'all';
            syncActiveTab(filter);
            if (filterCat) filterCat.value = filter === 'studio' ? 'all' : filter;
            const locVal = filterLoc ? filterLoc.value : 'all';
            const budVal = filterBud ? filterBud.value : 'all';
            renderProperties(filter, locVal, budVal);
        });
    });
}

// --- 8. Formulaire d'Estimation Propriétaire ---
function initEstimationForm() {
    const form = document.getElementById('formEstimation');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('estNom')?.value.trim() || '';
        const phone = document.getElementById('estTel')?.value.trim() || '';
        const type = document.getElementById('estTypeBien')?.value.trim() || 'Non précisé';
        const city = document.getElementById('estLocalisation')?.value.trim() || '';
        const surface = document.getElementById('estSurface')?.value.trim() || '';

        if (!name || !phone) {
            showToast("Veuillez renseigner votre nom et votre numéro de téléphone.");
            return;
        }

        const lines = [
            "DEMANDE D'ESTIMATION IMMOBILIÈRE",
            "Plug & Work Agency — Casablanca",
            "--------------------------------",
            "Propriétaire : " + name,
            "Téléphone : " + phone,
            "Type de bien : " + type,
            "Quartier : " + (city || 'Casablanca'),
            surface ? ("Surface estimée : " + surface + " m²") : null,
            "--------------------------------",
            "Demande transmise depuis le site Plug & Work Agency."
        ].filter(Boolean);

        const waText = encodeURIComponent(lines.join("\n"));
        window.open("https://wa.me/212661060796?text=" + waText, '_blank');
        showToast("Demande transmise. Un conseiller vous rappellera sous 24 heures.");
        form.reset();
    });
}

// Initialisation au chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
    renderProperties();
    initSearchFilters();
    initMortgageSimulator();
    initEstimationForm();
    initMobileNavigation();
    initModalListeners();
});
