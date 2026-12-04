# 🎯 Radar Emploi — Sport & Événementiel

Petite application web (HTML/CSS/JS vanilla, zéro dépendance) pour accompagner une recherche
d'emploi dans **l'événementiel sportif et le management sportif en France**.

## 3 modules

1. **Événements 2026-2028** — base des événements sportifs majeurs avec, pour chacun,
   *qui recrute en amont* (comités d'organisation, agences, collectivités) et *quand postuler*.
   Les équipes se forment 12 à 24 mois avant l'événement : c'est la fenêtre clé.
2. **Clubs en montée vers le pro** — clubs de National 1, Fédérale 1, NM1, Proligue, Élite volley
   en course pour la montée. Ces clubs créent/reinforcent leur service com & événementiel au moment
   de la montée : meilleur moment pour postuler.
3. **Générateur de requêtes LinkedIn** — construit des requêtes booléennes prêtes à copier
   (profils du métier, recruteurs, employeurs cibles, dirigeants de clubs) et ouvre directement
   la recherche LinkedIn. Méthode de prospection incluse (100 % manuelle et légale — pas de scraping,
   interdit par les CGU LinkedIn).

## Utilisation

Ouvrir `index.html` dans un navigateur. Ou déployer en GitHub Pages :
`Settings > Pages > Deploy from branch > main > /root`.

## Mettre à jour les données

Toutes les données sont dans de simples fichiers JS modifiables :

- `data/events.js` — événements et fenêtres de recrutement
- `data/clubs.js` — clubs et statut de montée (à actualiser chaque semaine selon les classements)
- `data/linkedin.js` — métiers, sports et gabarits de requêtes

Aucun build, aucune dépendance : on modifie le fichier, on commit, c'est en ligne.

## Avertissement

Les dates, statuts et employeurs sont **indicatifs** : vérifiez toujours sur les sites officiels
des organisateurs et des ligues avant de postuler.
