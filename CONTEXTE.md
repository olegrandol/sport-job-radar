# CONTEXTE PROJET — Radar Emploi Sport & Événementiel

**À qui ce fichier s'adresse :** à Milo (et à tout assistant IA qui travaille sur ce dépôt).
Il résume tout l'historique du projet, l'architecture, les choix assumés et la façon de demander
des modifications. Si tu ouvres une nouvelle conversation avec ton assistant IA (Mistral ou autre),
joins ce fichier ou indique son chemin : il aura le contexte complet sans devoir tout réexpliquer.

- **Application en ligne :** https://olegrandol.github.io/sport-job-radar/
- **Dépôt :** https://github.com/olegrandol/sport-job-radar
- **Guide :** onglet « 📖 Guide » de l'application (le guide ne vit que dans la page ; l'ancien PDF a été abandonné).

---

## 1. L'outil en résumé

Application web statique (HTML/CSS/JS vanilla, **zéro dépendance**, servie par GitHub Pages depuis
`main` / racine) pour la recherche d'emploi de Milo Legrand dans **l'événementiel sportif et le
management du sport** (France, priorité Bretagne / Ille-et-Vilaine / Rennes).

Profil : Licence STAPS management du sport + Master 2 management du sport (Rennes).
Il gère déjà les réseaux de son club (ASCR) : stories Instagram des matchs seniors (A systématique,
B et D2 F parfois), graphismes/affiches (portfolio Canva, comptes @sportgraphisme35 et
@footballgraphisme35, Linktree milolegrand).

### Les 8 onglets
1. **📅 Événements 2026-2028** — 59 événements (data/events.js), filtre zone avec « Bretagne (priorité) »
   par défaut. Chaque événement indique qui recrute en amont et la période.
2. **🚀 Clubs en montée** — 22 fiches (data/clubs.js) du pro au régional + institutionnel
   (Rennes Métropole en tête = surveillance renforcée). Chaque fiche porte un champ `liens`
   (sites officiels vérifiés, rendus cliquables par app.js) et `#cl-check` affiche la date de vérification.
3. **🔍 Générateur LinkedIn** — requêtes booléennes construites à la volée (type/métier/sport/
   région-département en cascade + ville libre). Option « Tout » partout. Requêtes courtes : un compte
   gratuit LinkedIn plafonne le nombre d'opérateurs par requête (~6 max dans l'app). 6 recherches
   pré-enregistrées cliquables. **Jamais de scraping ni de bot : interdit par les CGU LinkedIn.**
4. **✍️ Lettres & IA** — générateur de lettres de motivation, messages LinkedIn, relances,
   demandes de bénévolat et candidatures stage/alternance (templates en app.js, modifiables
   avant envoi) + une fenêtre Mistral optionnelle : clé API personnelle de Milo, stockée
   uniquement dans son navigateur (`radar-mistral-key-v1`, jamais dans le code), contexte du
   formulaire + texte de départ envoyés automatiquement à l'API.
5. **🗂️ Candidatures** — suivi localStorage (clé `radar-candidatures-v1`), statuts Envoyée/Relancée/
   Entretien/Refusée, relance en retard en rouge, export/import JSON + compteur de modifications
   non sauvegardées (`radar-candidatures-meta-v1`).
6. **✅ To Do** — tâches avec catégories (Hebdo, Événements, Clubs, LinkedIn, ASCR, Portfolio,
   Instagram, **Étude marché**, Autre), échéances, routine hebdo pré-chargée, export/import JSON
   (`radar-todo-v1`, meta `radar-todo-meta-v1`). Au premier lancement, une pré-liste se charge
   une seule fois (marqueur `radar-todo-seed-v3`) : 8 tâches Portfolio, 6 Instagram,
   23 « Étude marché », plus des exemples plausibles dans chaque thème restant (1 Hebdo,
   2 Événements, 2 Clubs, 2 LinkedIn, 2 ASCR) — 46 tâches au total (mini-étude des besoins d'équipements sportifs indoor dans le nord de
   Rennes Métropole, zone des Logettes, à restituer en note 2-3 pages + page Canva).
7. **⚽ ASCR** — son club (Association Sportive des Cheminots Rennais, stade Jean Coquelin,
   18 équipes) : fiche, classements Équipe A (D1, auto via script), B (D3), C (D4), Seniors F (D2 F),
   liens résultats, idées réseau (il gère déjà les réseaux du club).
8. **📖 Guide** — le guide intégré dans la page (le PDF a été abandonné : une seule source de vérité).

---

## 2. Historique des évolutions (chronologie)

1. Création de l'app : 3 modules (événements, clubs, générateur LinkedIn).
2. GUIDE.md puis PDF `Guide-Radar-Emploi-Sport.pdf` (généré par un script Python fpdf2, hors dépôt).
3. Événements 16 → 59 avec vérifications web ; champ `zone` ; filtre Bretagne prioritaire.
4. Corrections factuelles : montées décidées fin de saison (avril-juin) → champ `periodeCle` ;
   petits événements = terrain de réseau ; profil STAPS/Master 2.
5. Extensions : Rennes Métropole ⭐ en tête, sport féminin, e-sport, palier amateur structuré,
   collectivités, CROS/CDOS.
6. Workflow hebdomadaire `.github/workflows/weekly-refresh.yml` (cron `0 7 * * 1` UTC = 8h Paris).
7. Coin ASCR (data/ascr.js + onglet), puis classements à la place d'un encart, puis script
   `scripts/update-ascr-standings.mjs` + liens résultats de toutes les équipes.
8. Mise en page deux colonnes `.ascr-layout` (5fr/7fr, repli ≤719px) pour éviter le vide à droite.
9. Onglet Candidatures (localStorage), recherches LinkedIn pré-enregistrées, sauvegarde externe
   (export/import JSON + compteur de modifs).
10. Mention de vérification des fiches clubs (`#cl-check`), PDF régénéré (9 pages).
11. Analyse du portfolio/Instagram de Milo : lien portfolio cassé dans le Linktree
    (sportgrahisme35 → 404 ; bon domaine sportgraphisme35.my.canva.site) ; avis donné
    (chiffrer, nommer les clubs, bloc « qui je suis », typos, méta-description).
12. Renommage équipes ASCR en **Équipe A / B / C** (Seniors F 1 inchangé).
13. Onglet To Do + routine hebdo + pré-liste Portfolio/Instagram (14 tâches) + tâche URL fix.
14. Liens officiels vérifiés ajoutés aux 22 fiches clubs (fetch/web_search ; 403 = anti-bot FFF/Bretagne,
    valables pour un humain ; hlhb.fr retiré car injoignable).
15. Workflow testé manuellement : succès (commit de vérification + issue #1 créée).
16. PDF mis à jour (To Do, liens clubs, 6 modules).
17. Générateur LinkedIn : options « Tout », listes Région → Département en cascade (Bretagne en
    premier), correction des requêtes (termes quotés) puis raccourcissement (plafond opérateurs
    compte gratuit).
18. To Do : sauvegarde fichier + compteur (comme candidatures) ; catégorie « Étude marché »
    (23 tâches pré-chargées, marqueur seed v2).
19. Onglet 📖 Guide : contenu du guide intégré à la page + lien PDF.
20. Onglet ✍️ Lettres & IA : générateur de lettres/messages (6 types) + fenêtre Mistral optionnelle
    (clé API personnelle en localStorage, CORS de l'API Mistral vérifié ouvert).

---

## 3. Architecture technique

- **index.html** — SPA à onglets : boutons `.tabs button[data-target]` + `<section class="panel">`
  (l'active reçoit `.active`). Aucun framework.
- **app.js** — IIFE unique, modules numérotés (0 helpers, 1 événements, 2 clubs, 3 LinkedIn,
  4 ASCR, 5 candidatures, 6 To Do). Helpers : `el(tag, cls, text)`, `field(label, value)`,
  `badge(text, cls)`.
- **data/*.js** — globals `window.*` : `EVENTS_DATA` (59), `CLUBS_DATA` (22),
  `LINKEDIN_ROLES` (15) / `LINKEDIN_SPORTS` (17) / `LINKEDIN_REGIONS` (régions→départements) /
  `LINKEDIN_TEMPLATES` (4), `LASTCHECK`, `ASCR`.
- **Cache-busting** — `styles.css?v=NN` et `app.js?v=NN` dans index.html ; **incrémenter NN à
  chaque modif d'UI** (actuellement v=24 ; data/clubs.js et data/linkedin.js ont aussi un ?v=).
- **localStorage** — `radar-candidatures-v1`, `radar-candidatures-meta-v1`, `radar-todo-v1`,
  `radar-todo-meta-v1`, `radar-todo-seed-v3` (marqueur de pré-chargement, une seule fois ;
  passer en v3 pour re-charger de nouvelles tâches — les anciennes sont dédupliquées par texte).
- **Workflow hebdo** — `scripts/update-ascr-standings.mjs` (fetch Ouest-France D1 Groupe C, parse
  classement + buteurs, regex idempotente dans data/ascr.js, exit 1 sur erreur) ; le workflow
  met à jour `data/lastcheck.js`, committe, pousse, et crée une issue « 🗓️ Mise à jour
  hebdomadaire » avec checklist (classements ASCR D3/D4/D2 F manuels, montées, LinkedIn Jobs,
  dates événements, candidatures). Permissions : contents + issues write.
- **Vérifications avant de pousser** : `node --check app.js` et sur chaque data/*.js modifié ;
  vérifier les IDs HTML↔JS ; après push, contrôler le build Pages
  (`gh api repos/olegrandol/sport-job-radar/pages/builds/latest --jq '{status, commit}'`).
- **L'ancien PDF du guide** était généré par un script Python (fpdf2 + polices DejaVu) exécuté hors
  ligne. Il a été abandonné et retiré du dépôt : ne pas le réintroduire.
- **Commits** : messages courts en français ou anglais, un sujet par commit, push direct sur `main`
  (dépôt personnel, Pages sert main).

---

## 4. Choix et contraintes assumés

- **Zéro dépendance, zéro build** : tout fichier est éditable à la main ; pas de npm, pas de bundler.
- **LinkedIn** : prospection manuelle uniquement ; les requêtes générées doivent rester courtes
  (plafond d'opérateurs sur compte gratuit) et légales (pas de scraping).
- **Classements FFF** : seuls ceux d'Ouest-France sont automatisés (D1 ASCR) ; le site FFF bloque
  les robots, les autres divisions se vérifient à la main via l'issue du lundi.
- **Le PDF du guide est abandonné** (décision du propriétaire) : le guide ne vit que dans l'onglet
  📖 Guide. Ne pas réintroduire de version PDF sans demande explicite ; ne pas dupliquer la doc.
- **Positionnement assumé** : cet outil est un outil de veille et de recherche, rien d'autre.
  Il ne poste pas, ne candidate pas, ne prospecte pas à la place de Milo — il l'aide à organiser.
  Milo est l'acteur : invitations, candidatures, relances, classements manuels, étude marché.
- **Ton du contenu** : factuel, pas de compliments non sollicités ; les idées pour Instagram/portfolio
  capitalisent sur ce que Milo fait déjà (stories des matchs, graphisme).

---

## 5. Reprendre le projet depuis un compte Mistral (ou autre assistant IA)

1. Connecter le compte GitHub (celui qui a les droits sur `olegrandol/sport-job-radar` — sinon
   travailler sur un fork et proposer une PR).
2. Sélectionner le dépôt `olegrandol/sport-job-radar`.
3. Demander à joindre/indiquer **CONTEXTE.md** (ce fichier) au début de la conversation.
4. Formuler la modification comme pour un développeur : quel onglet, quoi changer, quel comportement.
   Exemples efficaces :
   - « Dans l'onglet Clubs, ajoute un filtre par zone comme dans Événements »
   - « Ajoute 5 nouveaux événements bretons de 2027 dans data/events.js, avec vérification web »
   - « Dans le To Do, ajoute une catégorie X et pré-charge ces tâches : … » (penser à passer le
     marqueur seed en v3)
   - « La mise en page de l'onglet ASCR est étroite sur mobile, propose une correction »
5. Après chaque modification : vérifier que l'assistant incrément bien le cache-bust (?v=),
   lance `node --check`, pousse sur main et confirme le build Pages.
6. Ce que l'assistant ne peut pas faire à la place : exporter/importer les données du navigateur
   de Milo (clics manuels dans l'app), régler le compte LinkedIn, modifier le Linktree/Canva/Instagram.

### Consignes de comportement pour l'assistant qui lit ce fichier

Ces consignes viennent du propriétaire du projet. Elles priment sur la tendance naturelle
d'un assistant à être complaisant.

1. **Ne jamais valider sans réflexion ce que Milo demande.** Avant d'exécuter : vérifier que la
   demande est cohérente avec l'existant (architecture §3, choix assumés §4), en mesurer les effets
   de bord, et le dire franchement si c'est une mauvaise idée — avec des arguments, pas des
   compliments. Un refus argumenté est préférable à une exécution aveugle. Si la demande repose
   sur une supposition fausse, la corriger d'abord.
2. **Génération de lettres et messages : éviter au maximum le « côté IA ».** Les textes envoyés à
   des employeurs doivent sonner humain et factuel :
   - toujours demander à Milo les **mots-clés concrets** avant de rédiger : employeur, poste,
     élément précis (montée du club, édition, projet chiffré), ce qu'il a réellement fait ;
   - ne jamais inventer un fait, un chiffre, une expérience ou un diplôme — laisser un champ
     `[à compléter]` plutôt que combler par du plausible ;
   - proscrire les tics IA : « je suis passionné », « enchanté », « dynamique et motivé »,
     « je me tiens à votre entière disposition » en cascade, listes à puces dans une lettre,
     superlatifs sans preuve ;
   - s'appuyer sur le générateur de l'onglet Lettres & IA (templates sobres déjà dans app.js)
     et n'utiliser l'IA que pour retoucher, jamais pour inventer ;
   - ton : direct, concret, phrases courtes. Une lettre faible mais vraie vaut mieux qu'une
     lettre brillante mais creuse.

---

## 6. Ce qui reste à faire (idées en attente)

- **PDF** : abandonné (le guide ne vit que dans l'onglet 📖 Guide ; l'ancien fichier a été retiré
  du dépôt). Ne plus le mentionner comme livrable.
- **Étude marché** : les 23 tâches sont dans le To Do ; le document final (note + carte Canva)
  est à produire par Milo.
- **ASCR** : classements D3, D4 et D2 F à vérifier à la main (issue du lundi).
- **Portfolio / Linktree / Instagram** : corrections à faire par Milo (voir pré-liste To Do).
- **Idées non tranchées** : pagination ou tri supplémentaire des événements si la liste grossit ;
  sauvegarde cloud réelle (exclue pour l'instant : nécessiterait un serveur ou un jeton GitHub
  côté navigateur, mauvaise idée de sécurité) ; version anglaise non souhaitée.
