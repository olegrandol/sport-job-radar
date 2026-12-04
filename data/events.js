// Base des événements sportifs 2026-2028 impliquant la France (accueil, organisateurs français, ou opportunités pro françaises).
// ⚠️ Données indicatives : vérifier les dates et employeurs sur les sites officiels.
// Champs : nom, sport, date, lieu, employeursAmont (qui recrute AVANT l'événement),
// fenetreRecrutement (quand postuler), type, site.
window.EVENTS_DATA = [
  // ===== ÉVÉNEMENTS MAJEURS EN FRANCE =====
  {
    nom: "Championnats d'Europe de natation 2026",
    sport: "Natation",
    date: "31 juillet - 16 août 2026",
    lieu: "Paris et Saint-Denis (Centre Aquatique Olympique + Seine)",
    employeursAmont: ["FFN (Fédération Française de Natation)", "European Aquatics", "Métropole du Grand Paris", "Villes de Paris et Saint-Denis", "Prestataires événementiel et billetterie"],
    fenetreRecrutement: "Comité en place - recrutements opérationnels 2025 et début 2026 (bénévoles, missions CDD)",
    type: "International majeur",
    site: "https://www.ffnatation.fr"
  },
  {
    nom: "Tour de France 2026",
    sport: "Cyclisme",
    date: "juillet 2026 (départ à Barcelone)",
    lieu: "Espagne + France",
    employeursAmont: ["ASO (Amaury Sport Organisation)", "Villes étapes", "Agences hospitalité", "Partenaires/broadcast"],
    fenetreRecrutement: "Toute l'année - missions CDD saisonnier de janvier à juillet",
    type: "Récurrence annuelle majeure",
    site: "https://www.letour.fr"
  },
  {
    nom: "Tour de France 2027 / 2028",
    sport: "Cyclisme",
    date: "juillet 2027 et juillet 2028",
    lieu: "France (+ grand départ à l'étranger selon éditions)",
    employeursAmont: ["ASO", "Villes étapes (candidatures ouvertes en permanence)", "Agences hospitalité"],
    fenetreRecrutement: "Toute l'année",
    type: "Récurrence annuelle majeure",
    site: "https://www.letour.fr"
  },
  {
    nom: "Tour de France Femmes 2026-2028",
    sport: "Cyclisme",
    date: "août (chaque année)",
    lieu: "France",
    employeursAmont: ["ASO", "Villes étapes", "Partenaires"],
    fenetreRecrutement: "Toute l'année, missions de mars à août",
    type: "Récurrence annuelle majeure",
    site: "https://www.letourfemmes.fr"
  },
  {
    nom: "Roland-Garros 2026 / 2027 / 2028",
    sport: "Tennis",
    date: "fin mai - début juin (chaque année)",
    lieu: "Paris, Stade Roland-Garros",
    employeursAmont: ["FFT", "Prestataires hospitalité/billetterie", "Agences event (DRG, Keneo, etc.)"],
    fenetreRecrutement: "Octobre - janvier pour la saison suivante",
    type: "Récurrence annuelle majeure",
    site: "https://www.fft.fr"
  },
  {
    nom: "24 Heures du Mans 2026-2028",
    sport: "Automobile",
    date: "juin (chaque année)",
    lieu: "Le Mans",
    employeursAmont: ["ACO", "Écuries et constructeurs (Ferrari, Toyota, Porsche...)", "Agences hospitalité"],
    fenetreRecrutement: "Septembre - décembre pour l'édition suivante",
    type: "Récurrence annuelle majeure",
    site: "https://www.lemans.org"
  },
  {
    nom: "24 Heures Motos + Bol d'Or (Endurance)",
    sport: "Moto",
    date: "avril (Le Mans) et septembre (Paul Ricard)",
    lieu: "Le Mans / Le Castellet",
    employeursAmont: ["ACO / FFM", "Écuries d'endurance", "Circuits"],
    fenetreRecrutement: "4-6 mois avant chaque épreuve",
    type: "Récurrence annuelle",
    site: "https://www.lemans.org"
  },
  {
    nom: "Grand Prix de France MotoGP",
    sport: "Moto",
    date: "mai (chaque année)",
    lieu: "Le Mans, Circuit Bugatti",
    employeursAmont: ["ACO / PROMOTOR", "MotoGP (Dorna)", "Prestataires hospitalité"],
    fenetreRecrutement: "Automne - hiver précédent",
    type: "Récurrence annuelle",
    site: "https://www.lemans.org"
  },
  {
    nom: "Masters 1000 de Paris 2026-2028",
    sport: "Tennis",
    date: "octobre - novembre (chaque année)",
    lieu: "Paris, Paris La Défense Arena",
    employeursAmont: ["FFT", "Agences partenaires", "Paris La Défense Arena"],
    fenetreRecrutement: "Printemps (avril - juin)",
    type: "Récurrence annuelle majeure",
    site: "https://www.fft.fr"
  },
  {
    nom: "Tournoi des 6 Nations 2026-2028",
    sport: "Rugby",
    date: "février - mars (chaque année)",
    lieu: "Stade de France (+ Europe pour les déplacements)",
    employeursAmont: ["FFR", "6 Nations Rugby", "Stade de France", "Prestataires hospitalité"],
    fenetreRecrutement: "Postes permanents FFR + missions 3-4 mois avant chaque Tournoi",
    type: "Récurrence annuelle majeure",
    site: "https://www.france.rugby"
  },
  {
    nom: "Marathon de Paris 2026-2028",
    sport: "Course à pied",
    date: "avril (chaque année)",
    lieu: "Paris",
    employeursAmont: ["ASO", "Mairie de Paris", "Partenaires (banques, équipementiers)", "Prestataires logistique"],
    fenetreRecrutement: "Septembre - janvier (organisation + recrutement bénévoles)",
    type: "Récurrence annuelle",
    site: "https://www.parismarathon.com"
  },
  {
    nom: "Paris-Nice / Paris-Roubaix / Critérium du Dauphiné",
    sport: "Cyclisme",
    date: "mars / avril / juin (chaque année)",
    lieu: "France",
    employeursAmont: ["ASO (organisateur des 3 courses World Tour)", "Villes départ/arrivée", "Partenaires"],
    fenetreRecrutement: "Toute l'année - CDD saisonniers",
    type: "Récurrence annuelle",
    site: "https://www.aso.fr"
  },
  {
    nom: "Prix de l'Arc de Triomphe",
    sport: "Équitation",
    date: "premier dimanche d'octobre (chaque année)",
    lieu: "ParisLongchamp",
    employeursAmont: ["France Galop", "ParisLongchamp", "Partenaires premium (hospitalité très développée)"],
    fenetreRecrutement: "Mai - juillet",
    type: "Récurrence annuelle",
    site: "https://www.france-galop.com"
  },
  {
    nom: "Saut Hermès au Grand Palais",
    sport: "Équitation",
    date: "mars (chaque année)",
    lieu: "Paris, Grand Palais",
    employeursAmont: ["Hermès", "Agences événementielles de luxe", "Grand Palais"],
    fenetreRecrutement: "Novembre - janvier",
    type: "Récurrence annuelle",
    site: "https://sauthermes.com"
  },
  {
    nom: "Amundi Evian Championship",
    sport: "Golf",
    date: "juillet (chaque année)",
    lieu: "Évian-les-Bains",
    employeursAmont: ["Organisation Evian", "LPGA/LET", "Agences hospitalité"],
    fenetreRecrutement: "Février - avril",
    type: "Récurrence annuelle",
    site: "https://www.evianchampionship.com"
  },
  {
    nom: "Open de France de Golf 2026-2028",
    sport: "Golf",
    date: "septembre (chaque année)",
    lieu: "National Golf, Guyancourt",
    employeursAmont: ["FFGolf", "DP World Tour", "Agences hospitalité"],
    fenetreRecrutement: "Janvier - avril",
    type: "Récurrence annuelle",
    site: "https://www.ffgolf.org"
  },
  {
    nom: "Meeting de Paris (Athlétisme, Diamond League)",
    sport: "Athlétisme",
    date: "été (chaque année)",
    lieu: "Paris, Stade Charléty",
    employeursAmont: ["Meeting Areva / organisateurs", "World Athletics", "Prestataires logistique et hospitalité"],
    fenetreRecrutement: "Décembre - mars",
    type: "Récurrence annuelle",
    site: "https://paris.meetingathletisme.com"
  },
  {
    nom: "Tournoi de Paris de Judo (Grand Slam)",
    sport: "Judo",
    date: "février (chaque année)",
    lieu: "Paris, Accor Arena",
    employeursAmont: ["FFJudo", "IJF", "Accor Arena", "Partenaires"],
    fenetreRecrutement: "Octobre - décembre",
    type: "Récurrence annuelle",
    site: "https://www.ffjudo.com"
  },
  {
    nom: "YONEX French Open de Badminton",
    sport: "Badminton",
    date: "octobre (chaque année)",
    lieu: "Paris, Porte de la Chapelle Arena",
    employeursAmont: ["FFBa", "BWF", "Porte de la Chapelle Arena", "Partenaires"],
    fenetreRecrutement: "Mai - juillet",
    type: "Récurrence annuelle",
    site: "https://www.ffbad.org"
  },
  {
    nom: "Finale Top 14 / Pro D2 2026-2028",
    sport: "Rugby",
    date: "juin (chaque année)",
    lieu: "Paris (Stade de France) et autres enceintes",
    employeursAmont: ["LNR", "Stade de France", "Agences hospitalité", "Clubs finalistes"],
    fenetreRecrutement: "Février - avril",
    type: "Récurrence annuelle",
    site: "https://www.lnr.fr"
  },
  {
    nom: "Finale de Coupe de France de Football",
    sport: "Football",
    date: "mai (chaque année)",
    lieu: "Stade de France",
    employeursAmont: ["FFF", "Stade de France", "Prestataires"],
    fenetreRecrutement: "Janvier - mars",
    type: "Récurrence annuelle",
    site: "https://www.fff.fr"
  },
  {
    nom: "Leaders Cup & All-Star Game Basket",
    sport: "Basketball",
    date: "février (Leaders Cup, Disneyland) et décembre (All-Star Game, Paris)",
    lieu: "Disneyland Paris / Paris",
    employeursAmont: ["LNB", "Disneyland Paris Events", "Accor Arena"],
    fenetreRecrutement: "4-6 mois avant chaque événement",
    type: "Récurrence annuelle",
    site: "https://www.lnb.fr"
  },
  {
    nom: "Route du Rhum - Destination Guadeloupe 2026",
    sport: "Voile",
    date: "novembre 2026 (départ)",
    lieu: "Saint-Malo",
    employeursAmont: ["OC Sport Pen Duick", "Ville de Saint-Malo", "Partenaires", "Village de course"],
    fenetreRecrutement: "Début 2026 - été 2026 (village, hospitalités, logistique)",
    type: "International majeur",
    site: "https://www.routedurhum.com"
  },
  {
    nom: "Transat Jacques Vabre 2026",
    sport: "Voile",
    date: "novembre 2026 (départ)",
    lieu: "Le Havre",
    employeursAmont: ["Organisation TJV", "Ville du Havre", "Partenaires"],
    fenetreRecrutement: "Printemps - été 2026",
    type: "Récurrence annuelle",
    site: "https://www.transatjacquesvabre.org"
  },
  {
    nom: "Vendée Globe 2028",
    sport: "Voile",
    date: "novembre 2028 (départ)",
    lieu: "Les Sables-d'Olonne",
    employeursAmont: ["SAEM Vendée", "Ville des Sables-d'Olonne", "Partenaires", "Village de départ"],
    fenetreRecrutement: "2027 (structuration du village et des hospitalités dès 12-18 mois avant)",
    type: "International majeur",
    site: "https://www.vendeeglobe.org"
  },
  {
    nom: "Coupe du Monde FIS ski alpin (Courchevel/Méribel) + Biathlon (Grand-Bornand)",
    sport: "Sports d'hiver",
    date: "décembre (chaque année)",
    lieu: "Courchevel-Méribel / Annecy-Le Grand-Bornand",
    employeursAmont: ["Comités d'organisation locaux", "FFS", "Stations", "Partenaires"],
    fenetreRecrutement: "Juin - septembre (avant la saison hivernale)",
    type: "Récurrence annuelle",
    site: "https://www.ffs.fr"
  },
  {
    nom: "Internationaux de France de Patinage (Grand Prix ISU)",
    sport: "Patinage",
    date: "novembre - décembre (chaque année)",
    lieu: "Lyon ou Angers (selon édition)",
    employeursAmont: ["FFSG", "ISU", "Salles hôtes"],
    fenetreRecrutement: "Mai - août",
    type: "Récurrence annuelle",
    site: "https://ffsg.org"
  },
  {
    nom: "Ligue des Nations / Matchs Equipe de France 2026-2028",
    sport: "Football",
    date: "Toute l'année (trêves internationales)",
    lieu: "Stade de France + stades régionaux",
    employeursAmont: ["FFF", "Stade de France", "Prestataires sécurité/hospitalité"],
    fenetreRecrutement: "Postes permanents FFF + missions ponctuelles 2-3 mois avant chaque match",
    type: "Récurrence annuelle",
    site: "https://www.fff.fr"
  },
  {
    nom: "Coupe Davis & Billie Jean King Cup (domiciles France)",
    sport: "Tennis",
    date: "Février, septembre, novembre (selon tirages)",
    lieu: "Salles françaises (selon tirage)",
    employeursAmont: ["FFT", "Villes hôtes", "Prestataires"],
    fenetreRecrutement: "2-4 mois avant chaque rencontre",
    type: "Récurrence annuelle",
    site: "https://www.fft.fr"
  },

  // ===== ÉVÉNEMENTS INTERNATIONAUX (opportunités pour candidats français) =====
  {
    nom: "Jeux Olympiques d'hiver Milan-Cortina 2026",
    sport: "Multi-sports",
    date: "6 - 22 février 2026",
    lieu: "Milan-Cortina (Italie)",
    employeursAmont: ["Fondazione Milano-Cortina 2026", "Sponsors (dont français)", "Agences hospitalité"],
    fenetreRecrutement: "Comité constitué - recrutements test events 2025 / volontariat",
    type: "International majeur",
    site: "https://www.milanocortina2026.org"
  },
  {
    nom: "Jeux d'hiver des Alpes 2030 (France)",
    sport: "Multi-sports",
    date: "2030 (structure en formation dès 2026-2027)",
    lieu: "Auvergne-Rhône-Alpes + Provence-Alpes-Côte d'Azur",
    employeursAmont: ["Comité d'organisation Alpes 2030 (COS en cours de création)", "Régions", "COJOP"],
    fenetreRecrutement: "2026-2028 : c'est MAINTENANT que le comité se structure (la plus grosse opportunité 'amont' de la décennie pour la France)",
    type: "International majeur",
    site: "https://www.olympics.com"
  },
  {
    nom: "Coupe du Monde de Rugby 2027",
    sport: "Rugby",
    date: "octobre - novembre 2027",
    lieu: "Australie",
    employeursAmont: ["Rugby Australia / comité local", "Agences internationales", "FFR (délégation, logistique France)"],
    fenetreRecrutement: "2026 (comité et hospitalités en constitution)",
    type: "International majeur",
    site: "https://www.rugbyworldcup.com"
  },
  {
    nom: "Coupe du Monde Féminine de Football 2027",
    sport: "Football",
    date: "juin - juillet 2027",
    lieu: "Brésil",
    employeursAmont: ["FIFA / comité local brésilien", "FFF (délégation France)", "Agences internationales"],
    fenetreRecrutement: "2026 (comité local en constitution)",
    type: "International majeur",
    site: "https://www.fifa.com"
  },
  {
    nom: "UEFA Euro 2028",
    sport: "Football",
    date: "juin - juillet 2028",
    lieu: "UK & Irlande (Cardiff, Londres, Glasgow, etc.)",
    employeursAmont: ["UEFA", "Comités locaux d'organisation (stadium teams)", "Agences billetterie/hospitalité"],
    fenetreRecrutement: "2026 - 2027 (structure du tournoi montée ~2 ans avant)",
    type: "International majeur",
    site: "https://www.uefa.com/euro2028"
  },
  {
    nom: "Jeux Olympiques Los Angeles 2028",
    sport: "Multi-sports",
    date: "14 - 30 juillet 2028",
    lieu: "Los Angeles (USA)",
    employeursAmont: ["LA28 (comité organisateur - recrutement international)", "Sponsors (dont français : LVMH, etc.)", "CNOSF (délégation France)", "Agences hospitalité US"],
    fenetreRecrutement: "2026 - 2028 (LA28 recrute en continu, postes parfois à distance)",
    type: "International majeur",
    site: "https://la28.org"
  },
  {
    nom: "Mondial de Handball 2027 (masculin)",
    sport: "Handball",
    date: "13 - 31 janvier 2027",
    lieu: "Allemagne (Munich, Cologne, Hambourg...)",
    employeursAmont: ["DHB (fédération allemande) / comité local", "IHF", "FFHB (délégation France)"],
    fenetreRecrutement: "2026 (comité constitué, billetterie et hospitalités en montée)",
    type: "International majeur",
    site: "https://handball2027.de"
  },
  {
    nom: "Mondial de Handball 2029 (co-organisation France-Allemagne)",
    sport: "Handball",
    date: "janvier - février 2029 (structure dès 2027)",
    lieu: "France (ouverture Paris-La Défense Arena, finale Accor Arena) + Allemagne",
    employeursAmont: ["FFHB + DHB (comité d'organisation conjoint)", "Paris-La Défense Arena", "Accor Arena", "Villes hôtes françaises"],
    fenetreRecrutement: "2027 - 2028 : le comité se monte pendant la période couverte par l'app - opportunité majeure",
    type: "International majeur",
    site: "https://www.ff-handball.org"
  },
  {
    nom: "Championnats du Monde d'Athlétisme 2027",
    sport: "Athlétisme",
    date: "2027 (septembre)",
    lieu: "Pékin (Chine)",
    employeursAmont: ["World Athletics / comité local", "FFA (délégation France)"],
    fenetreRecrutement: "2026 - 2027",
    type: "International majeur",
    site: "https://worldathletics.org"
  },
  {
    nom: "Finales UEFA (Ligue des Champions, Europa League) 2026-2028",
    sport: "Football",
    date: "mai - juin (chaque année)",
    lieu: "Europe (Budapest, Milan, etc.)",
    employeursAmont: ["UEFA", "Stades hôtes", "Agences hospitalité et VIP"],
    fenetreRecrutement: "6-12 mois avant chaque finale",
    type: "International majeur",
    site: "https://www.uefa.com"
  },
  {
    nom: "Championnats d'Europe d'Athlétisme 2026",
    sport: "Athlétisme",
    date: "août 2026",
    lieu: "Birmingham (UK)",
    employeursAmont: ["European Athletics", "Comité local d'organisation", "Volontariat + jobs opérationnels"],
    fenetreRecrutement: "2025 - début 2026 (comité formé 18 mois avant)",
    type: "International majeur",
    site: "https://www.european-athletics.org"
  },
  {
    nom: "Rallye Monte-Carlo (WRC)",
    sport: "Automobile",
    date: "janvier (chaque année)",
    lieu: "Monaco / sud-est de la France",
    employeursAmont: ["Automobile Club de Monaco", "WRC Promoter", "Prestataires"],
    fenetreRecrutement: "Septembre - décembre",
    type: "Récurrence annuelle",
    site: "https://acm.mc"
  },
  {
    nom: "Événements FFT nouveaux territoires (e-sport, padel)",
    sport: "E-sport / Padel",
    date: "Toute l'année",
    lieu: "France",
    employeursAmont: ["FFT (pôle e-sport, padel en forte croissance)", "Agences spécialisées"],
    fenetreRecrutement: "Postes permanents + missions ponctuelles",
    type: "Nouveaux territoires",
    site: "https://www.fft.fr"
  }
];
