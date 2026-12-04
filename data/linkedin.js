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

window.LINKEDIN_TEMPLATES = {
  profilDuMetier: function(role, sport, ville) {
    // Pour trouver des personnes À CONTACTER (réseau, conseils, cv relayé)
    return '(' + role + ' OR "' + role.toLowerCase() + '") AND (' + sport + ')'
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
