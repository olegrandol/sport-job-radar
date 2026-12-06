// Bibliothèque de requêtes LinkedIn (100% légales : utilisées DANS la barre de recherche LinkedIn).
// Générateur dans app.js : choisir un rôle, un sport et une ville pour obtenir la requête prête à copier.
window.LINKEDIN_ROLES = [
  "Chargé de communication",
  "Responsable communication",
  "Responsable événementiel",
  "Chargé d'événementiel",
  "Responsable marketing sportif",
  "Chargé de partenariats",
  "Responsable billetterie",
  "Chef de projet événementiel",
  "Directeur de la communication",
  "Chargé de sponsoring",
  "Responsable commercial & hospitality",
  "Chef de projet digital sport",
  "Chargé de communication e-sport",
  "Responsable communication sport féminin",
  "Chargé de mission sport (collectivité)"
];

window.LINKEDIN_SPORTS = [
  "sport",
  "football",
  "rugby",
  "basketball",
  "handball",
  "tennis",
  "cyclisme",
  "volleyball",
  "golf",
  "automobile",
  "athlétisme",
  "natation",
  "e-sport",
  "esport",
  "sport féminin",
  "football féminin",
  "handball féminin"
];

// Régions françaises -> départements (listes en cascade du générateur).
// Bretagne en premier (priorité). Le numéro de département est affiché mais retiré de la valeur.
window.LINKEDIN_REGIONS = {
  "Bretagne": [
    "Ille-et-Vilaine (35)",
    "Côtes-d'Armor (22)",
    "Finistère (29)",
    "Morbihan (56)"
  ],
  "Auvergne-Rhône-Alpes": [
    "Ain (01)", "Allier (03)", "Ardèche (07)", "Cantal (15)", "Drôme (26)", "Isère (38)",
    "Loire (42)", "Haute-Loire (43)", "Puy-de-Dôme (63)", "Rhône (69)", "Savoie (73)", "Haute-Savoie (74)"
  ],
  "Bourgogne-Franche-Comté": [
    "Côte-d'Or (21)", "Doubs (25)", "Jura (39)", "Nièvre (58)", "Haute-Saône (70)",
    "Saône-et-Loire (71)", "Yonne (89)", "Territoire de Belfort (90)"
  ],
  "Centre-Val de Loire": [
    "Cher (18)", "Eure-et-Loir (28)", "Indre (36)", "Indre-et-Loire (37)", "Loir-et-Cher (41)", "Loiret (45)"
  ],
  "Corse": [
    "Corse-du-Sud (2A)", "Haute-Corse (2B)"
  ],
  "Grand Est": [
    "Ardennes (08)", "Aube (10)", "Marne (51)", "Haute-Marne (52)", "Meurthe-et-Moselle (54)",
    "Meuse (55)", "Moselle (57)", "Vosges (88)", "Bas-Rhin (67)", "Haut-Rhin (68)"
  ],
  "Hauts-de-France": [
    "Aisne (02)", "Nord (59)", "Oise (60)", "Pas-de-Calais (62)", "Somme (80)"
  ],
  "Île-de-France": [
    "Paris (75)", "Seine-et-Marne (77)", "Yvelines (78)", "Essonne (91)", "Hauts-de-Seine (92)",
    "Seine-Saint-Denis (93)", "Val-de-Marne (94)", "Val-d'Oise (95)"
  ],
  "Normandie": [
    "Calvados (14)", "Eure (27)", "Manche (50)", "Orne (61)", "Seine-Maritime (76)"
  ],
  "Nouvelle-Aquitaine": [
    "Charente (16)", "Charente-Maritime (17)", "Corrèze (19)", "Creuse (23)", "Dordogne (24)",
    "Gironde (33)", "Landes (40)", "Lot-et-Garonne (47)", "Pyrénées-Atlantiques (64)",
    "Deux-Sèvres (79)", "Vienne (86)", "Haute-Vienne (87)"
  ],
  "Occitanie": [
    "Ariège (09)", "Aude (11)", "Aveyron (12)", "Gard (30)", "Haute-Garonne (31)", "Gers (32)",
    "Hérault (34)", "Lot (46)", "Lozère (48)", "Hautes-Pyrénées (65)", "Pyrénées-Orientales (66)",
    "Tarn (81)", "Tarn-et-Garonne (82)"
  ],
  "Pays de la Loire": [
    "Loire-Atlantique (44)", "Maine-et-Loire (49)", "Mayenne (53)", "Sarthe (72)", "Vendée (85)"
  ],
  "Provence-Alpes-Côte d'Azur": [
    "Alpes-de-Haute-Provence (04)", "Hautes-Alpes (05)", "Alpes-Maritimes (06)",
    "Bouches-du-Rhône (13)", "Var (83)", "Vaucluse (84)"
  ],
  "Guadeloupe": [],
  "Martinique": [],
  "Guyane": [],
  "La Réunion": [],
  "Mayotte": []
};

window.LINKEDIN_TEMPLATES = {
  profilDuMetier: function(role, sport, ville) {
    // Pour trouver des personnes À CONTACTER (réseau, conseils, cv relayé)
    return '("' + role + '" OR "' + role.toLowerCase() + '") AND ("' + sport + '")'
      + (ville ? ' AND "' + ville + '"' : '');
  },
  recruteursSport: function(ville) {
    return '("recruteur" OR "talent acquisition" OR "responsable RH") AND (sport OR "club sportif" OR fédération)'
      + (ville ? ' AND "' + ville + '"' : '');
  },
  employeursCibles: function(ville) {
    return '("comité d\u2019organisation" OR "event agency" OR "agence événementielle" OR "hospitalité sportive" OR "stade" OR "arena")'
      + (ville ? ' AND "' + ville + '"' : '');
  },
  dirigeantsClubs: function(ville) {
    return '("directeur général" OR "président de club" OR "directeur du club") AND (sport OR club OR ligue)'
      + (ville ? ' AND "' + ville + '"' : '');
  }
};
