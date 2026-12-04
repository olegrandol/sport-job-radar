// Base des événements sportifs 2026-2028 impliquant la France.
// ⚠️ Données indicatives : vérifier les dates et employeurs sur les sites officiels.
// Champs : nom, sport, date, lieu, employeursAmont (qui recrute AVANT l'événement),
// fenetreRecrutement (quand postuler), type, site.
window.EVENTS_DATA = [
  {
    nom: "Tour de France 2026",
    sport: "Cyclisme",
    date: "juillet 2026",
    lieu: "France (+ départ à Barcelone)",
    employeursAmont: ["ASO (Amaury Sport Organisation)", "Villes étapes", "Agences hospitalité", "Partenaires/broadcast"],
    fenetreRecrutement: "Toute l'année - missions CDD saisonnier de janvier à juillet",
    type: "Récurrence annuelle majeure",
    site: "https://www.letour.fr"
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
    employeursAmont: ["ACO", "Écuries et constructeurs", "Agences hospitalité"],
    fenetreRecrutement: "Septembre - décembre pour l'édition suivante",
    type: "Récurrence annuelle majeure",
    site: "https://www.lemans.org"
  },
  {
    nom: "Masters 1000 de Paris 2026-2028",
    sport: "Tennis",
    date: "octobre - novembre (chaque année)",
    lieu: "Paris, Paris La Défense Arena",
    employeursAmont: ["FFT", "Agences partenaires", "La Défense Arena"],
    fenetreRecrutement: "Printemps (avril - juin)",
    type: "Récurrence annuelle majeure",
    site: "https://www.fft.fr"
  },
  {
    nom: "Meeting de Paris (Athlétisme) 2026-2028",
    sport: "Athlétisme",
    date: "été (chaque année)",
    lieu: "Paris, Stade Charléty",
    employeursAmont: ["Meeting Areva / athlé organisateurs", "Prestataires logistique et hospitalité"],
    fenetreRecrutement: "Décembre - mars",
    type: "Récurrence annuelle",
    site: "https://paris.meetingathletisme.com"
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
    nom: "Championnats d'Europe d'athlétisme 2026",
    sport: "Athlétisme",
    date: "août 2026",
    lieu: "Birmingham (UE) - effectif CO européen",
    employeursAmont: ["European Athletics", "Comité local d'organisation", "Volontariat + jobs opérationnels"],
    fenetreRecrutement: "2025 - début 2026 (comité formé 18 mois avant)",
    type: "International majeur",
    site: "https://www.european-athletics.org"
  },
  {
    nom: "Jeux Olympiques d'hiver Milan-Cortina 2026",
    sport: "Multi-sports",
    date: "6 - 22 février 2026",
    lieu: "Milan-Cortina (Italie)",
    employeursAmont: ["Fondazione Milano-Cortina 2026", "Sponsors (dont français)", "Agences hospitalité"],
    fenetreRecrutement: "Comité déjà constitué - recrutements test events 2025",
    type: "International majeur",
    site: "https://www.milanocortina2026.org"
  },
  {
    nom: "Coupe du Monde de Rugby 2027",
    sport: "Rugby",
    date: "octobre - novembre 2027",
    lieu: "Australie",
    employeursAmont: ["Rugby Australia / committee local", "Agences internationales", "Équipes de France (FFR : délégation, logistique)"],
    fenetreRecrutement: "2026 (comité et hospitalités en constitution)",
    type: "International majeur",
    site: "https://www.rugbyworldcup.com"
  },
  {
    nom: "UEFA Euro 2028",
    sport: "Football",
    date: "juin - juillet 2028",
    lieu: "UK & Irlande (inclut Cardiff, Londres...)",
    employeursAmont: ["UEFA", "Comités locaux d'organisation (stadium teams)", "Agences billetterie/hospitalité"],
    fenetreRecrutement: "2026 - 2027 (structure du tournoi montée ~2 ans avant)",
    type: "International majeur",
    site: "https://www.uefa.com/euro2028"
  },
  {
    nom: "Tour de France Femmes 2026-2028",
    sport: "Cyclisme",
    date: "août (chaque année)",
    lieu: "France",
    employeursAmont: ["ASO", "Villes étapes", "Partenaires"],
    fenetreRecrutement: "Toute l'année, missions de mars à août",
    type: "Récurrence annuelle",
    site: "https://www.letourfemmes.fr"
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
    nom: "Final Four EuroLeague / Basket (Paris) 2026-2028",
    sport: "Basketball",
    date: "printemps (chaque année, si France hôte)",
    lieu: "Paris / Europe",
    employeursAmont: ["EuroLeague", "Clubs hôtes (PSG Basketball?)", "LNB", "Accor Arena"],
    fenetreRecrutement: "Automne précédent",
    type: "Récurrence annuelle",
    site: "https://www.euroleaguebasketball.net"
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
    nom: "Coupe du Monde de Handball 2027 ( Feminin/Masculin )",
    sport: "Handball",
    date: "2027 (voir édition)",
    lieu: "Europe (France souvent candidate/co-organisatrice)",
    employeursAmont: ["FFHB", "IHF", "Villes hôtes"],
    fenetreRecrutement: "12-18 mois avant (suivre la confirmation d'attribution)",
    type: "International majeur",
    site: "https://www.ff-handball.org"
  },
  {
    nom: "Jeux Méditerranéens / Universiades & autres multi-sports 2026-2028",
    sport: "Multi-sports",
    date: "Voir calendriers officiels",
    lieu: "Italie, Rhénanie (Allemagne) etc.",
    employeursAmont: ["Comités d'organisation locaux", "CNOSF / délégations françaises"],
    fenetreRecrutement: "12 mois avant",
    type: "Multi-sports",
    site: "https://www.franceolympique.com"
  }
];
