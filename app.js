(function () {
  "use strict";

  var events = window.EVENTS_DATA || [];
  var clubs = window.CLUBS_DATA || [];

  var lastcheck = window.LASTCHECK;
  if (lastcheck) {
    var lc = document.getElementById("lastcheck");
    if (lc) lc.textContent = "Données vérifiées le " + lastcheck + " — rappel hebdo automatique chaque lundi (issues du dépôt)";
  }

  var tabs = document.querySelectorAll(".tabs button");
  var panels = document.querySelectorAll(".panel");
  tabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      tabs.forEach(function (b) { b.classList.remove("active"); });
      panels.forEach(function (p) { p.classList.remove("active"); });
      btn.classList.add("active");
      document.getElementById(btn.dataset.target).classList.add("active");
    });
  });

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function field(label, value) {
    var d = el("div", "field");
    var s = el("strong", null, label + " : ");
    d.appendChild(s);
    d.appendChild(document.createTextNode(value));
    return d;
  }

  function badge(text, cls) {
    return el("span", "badge " + (cls || ""), text);
  }

  // ---------- Module 1 : événements ----------
  var evSearch = document.getElementById("ev-search");
  var evZone = document.getElementById("ev-zone");
  var evList = document.getElementById("ev-list");
  var evCount = document.getElementById("ev-count");

  var ZONE_ORDER = { "Rennes": 0, "Ille-et-Vilaine": 1, "Bretagne": 2, "France": 3, "International": 4 };
  events.sort(function (a, b) { return (ZONE_ORDER[a.zone] || 9) - (ZONE_ORDER[b.zone] || 9); });

  function zoneMatches(ev, f) {
    if (!f) return true;
    if (f === "Bretagne") {
      return ev.zone === "Rennes" || ev.zone === "Ille-et-Vilaine" || ev.zone === "Bretagne";
    }
    return ev.zone === f;
  }

  function renderEvents() {
    var q = (evSearch.value || "").toLowerCase();
    var f = evZone.value;
    evList.innerHTML = "";
    var shown = 0;
    events.forEach(function (ev) {
      var hay = (ev.nom + " " + ev.sport + " " + ev.lieu + " " + ev.type + " " + ev.zone + " " + (ev.portee || "")).toLowerCase();
      if (q && hay.indexOf(q) === -1) return;
      if (!zoneMatches(ev, f)) return;
      shown++;
      var c = el("div", "card");
      c.appendChild(el("h3", null, ev.nom));
      var badges = el("div", "badges");
      badges.appendChild(badge(ev.type, ev.type.indexOf("International") === 0 ? "hot" : "ok"));
      if (ev.zone) badges.appendChild(badge("📍 " + ev.zone, ""));
      if (ev.portee) badges.appendChild(badge(ev.portee, ""));
      c.appendChild(badges);
      c.appendChild(field("Sport", ev.sport));
      c.appendChild(field("Date", ev.date));
      c.appendChild(field("Lieu", ev.lieu));
      c.appendChild(field("Qui recrute en amont", ev.employeursAmont.join(", ")));
      c.appendChild(field("Fenêtre de recrutement", ev.fenetreRecrutement));
      var link = el("a", null, "Site officiel →");
      link.href = ev.site;
      link.target = "_blank";
      link.rel = "noopener";
      c.appendChild(link);
      evList.appendChild(c);
    });
    evCount.textContent = shown + " événement(s) affiché(s)";
  }
  evSearch.addEventListener("input", renderEvents);
  evZone.addEventListener("change", renderEvents);
  renderEvents();

  // ---------- Module 2 : clubs ----------
  var clSport = document.getElementById("cl-sport");
  var clList = document.getElementById("cl-list");
  var clCount = document.getElementById("cl-count");

  var sports = Array.from(new Set(clubs.map(function (c) { return c.sport; })));
  var opt = el("option", null, "Tous les sports");
  opt.value = "";
  clSport.appendChild(opt);
  sports.forEach(function (s) {
    var o = el("option", null, s);
    o.value = s;
    clSport.appendChild(o);
  });

  function renderClubs() {
    var f = clSport.value;
    clList.innerHTML = "";
    var shown = 0;
    clubs.forEach(function (cl) {
      if (f && cl.sport !== f) return;
      shown++;
      var c = el("div", "card");
      c.appendChild(el("h3", null, cl.club));
      c.appendChild(badge(cl.statut, cl.statut === "En course" ? "hot" : "ok"));
      if (cl.niveau) c.appendChild(badge("📊 " + cl.niveau, ""));
      c.appendChild(field("Sport", cl.sport));
      c.appendChild(field("Ligue actuelle", cl.ligueActuelle));
      c.appendChild(field("Cible", cl.cible));
      c.appendChild(field("Contexte", cl.contexte));
      if (cl.periodeCle) c.appendChild(field("Période clé", cl.periodeCle));
      c.appendChild(field("Où postuler", cl.ouPostuler));
      if (cl.liens) {
        var lk = el("div", "club-links");
        cl.liens.forEach(function (l) {
          var a = el("a", null, "🔗 " + l.label);
          a.href = l.url;
          a.target = "_blank";
          a.rel = "noopener";
          lk.appendChild(a);
        });
        c.appendChild(lk);
      }
      clList.appendChild(c);
    });
    clCount.textContent = shown + " club(s) affiché(s)";
  }
  clSport.addEventListener("change", renderClubs);
  renderClubs();

  var clCheck = document.getElementById("cl-check");
  if (clCheck) {
    clCheck.textContent = lastcheck
      ? "Fiches vérifiées le " + lastcheck + " — mise à jour manuelle : à refaire en mars-juin (période des montées), voir l'issue du lundi"
      : "Fiches mises à jour manuellement — à re-vérifier en mars-juin (période des montées)";
  }

  // ---------- Module 3 : LinkedIn ----------
  var role = document.getElementById("li-role");
  var sport = document.getElementById("li-sport");
  var ville = document.getElementById("li-ville");
  var type = document.getElementById("li-type");
  var region = document.getElementById("li-region");
  var dep = document.getElementById("li-dep");
  var out = document.getElementById("li-query");
  var copyBtn = document.getElementById("li-copy");
  var openBtn = document.getElementById("li-open");

  var allRoles = el("option", null, "Tout (tous les métiers)");
  allRoles.value = "";
  role.appendChild(allRoles);
  (window.LINKEDIN_ROLES || []).forEach(function (r) { role.appendChild(el("option", null, r)); });
  var allSports = el("option", null, "Tout (tous les sports)");
  allSports.value = "";
  sport.appendChild(allSports);
  (window.LINKEDIN_SPORTS || []).forEach(function (s) { sport.appendChild(el("option", null, s)); });

  var regions = window.LINKEDIN_REGIONS || {};
  var optPartout = el("option", null, "Partout (toute la France)");
  optPartout.value = "";
  region.appendChild(optPartout);
  Object.keys(regions).forEach(function (r) {
    var o = el("option", null, r);
    o.value = r;
    region.appendChild(o);
  });

  function fillDeps() {
    dep.innerHTML = "";
    var first = el("option", null, region.value ? "Toute la région" : "Choisir une région d'abord");
    first.value = "";
    dep.appendChild(first);
    if (!region.value) {
      dep.disabled = true;
      return;
    }
    dep.disabled = false;
    (regions[region.value] || []).forEach(function (d) {
      var o = el("option", null, d);
      o.value = d.replace(/\s*\([0-9AB]+\)\s*$/, "");
      dep.appendChild(o);
    });
  }
  fillDeps();

  function buildQuery() {
    var t = window.LINKEDIN_TEMPLATES || {};
    var lieu = ville.value.trim() || dep.value || region.value;
    var villePart = lieu ? ' AND "' + lieu + '"' : "";
    var q = "";
    if (type.value === "tout") {
      var parts = [];
      parts.push(role.value
        ? '("' + role.value + '" OR "' + role.value.toLowerCase() + '")'
        : '("chargé de communication" OR "responsable événementiel" OR "management du sport")');
      if (sport.value) parts.push('("' + sport.value + '")');
      parts.push('(sport OR club OR ligue OR fédération)');
      q = parts.join(" AND ") + villePart;
    } else if (type.value === "profilDuMetier") {
      var parts2 = [];
      if (role.value) parts2.push('("' + role.value + '" OR "' + role.value.toLowerCase() + '")');
      if (sport.value) parts2.push('("' + sport.value + '")');
      q = parts2.length ? parts2.join(" AND ") : '("chargé de communication" OR "responsable événementiel" OR "management du sport")';
      q += villePart;
    } else {
      var fn = t[type.value];
      if (fn) q = fn(v);
    }
    out.textContent = q;
    var base = "https://www.linkedin.com/search/results/people/?keywords=" + encodeURIComponent(q);
    openBtn.dataset.url = base;
  }

  [role, sport, ville, type, dep].forEach(function (s) { s.addEventListener("change", buildQuery); });
  region.addEventListener("change", function () { fillDeps(); buildQuery(); });
  ville.addEventListener("input", buildQuery);
  buildQuery();

  copyBtn.addEventListener("click", function () {
    var q = out.textContent;
    if (!q) return;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(q);
    } else {
      var ta = document.createElement("textarea");
      ta.value = q;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    copyBtn.textContent = "Copié ✓";
    setTimeout(function () { copyBtn.textContent = "Copier la requête"; }, 1500);
  });

  openBtn.addEventListener("click", function () {
    if (openBtn.dataset.url) window.open(openBtn.dataset.url, "_blank", "noopener");
  });

  // ---------- Module 4 : le coin ASCR ----------
  var ascr = window.ASCR;
  if (ascr) {
    var ascrCard = document.getElementById("ascr-card");
    var c = el("div", "card");
    c.appendChild(el("h3", null, "⚽ " + ascr.nom));
    c.appendChild(badge(ascr.sportPrincipal, "ok"));
    c.appendChild(badge(ascr.equipes, ""));
    c.appendChild(field("Sections", ascr.sections.join(" · ")));
    c.appendChild(field("Stade", ascr.stade));
    c.appendChild(field("Affiliation", ascr.district));
    var links = el("div", "ascr-links");
    [
      ["Site du club", ascr.reseaux.site],
      ["Instagram", ascr.reseaux.instagram],
      ["Calendrier & résultats (FFF)", ascr.reseaux.calendrier]
    ].forEach(function (p) {
      var a = el("a", null, p[0] + " →");
      a.href = p[1];
      a.target = "_blank";
      a.rel = "noopener";
      links.appendChild(a);
    });
    c.appendChild(links);
    ascrCard.appendChild(c);

    var classements = ascr.classements;
    if (classements) {
      var clBox = document.getElementById("ascr-classements");
      classements.equipes.forEach(function (eq) {
        var row = el("div", "ascr-cl");
        var head = el("div", "ascr-cl-head");
        var name = el("strong", null, eq.equipe + " — " + eq.championnat);
        head.appendChild(name);
        if (eq.rang) head.appendChild(badge(eq.rang, "hot"));
        row.appendChild(head);
        if (eq.resume) row.appendChild(el("p", "ascr-cl-resume", eq.resume));
        var a = el("a", null, "Classement & résultats →");
        a.href = eq.lien;
        a.target = "_blank";
        a.rel = "noopener";
        row.appendChild(a);
        clBox.appendChild(row);
      });
      var maj = document.getElementById("ascr-classements-maj");
      maj.textContent = "Snapshot du " + classements.maj + " (saison " + classements.saison +
        ") — classement D1 mis à jour chaque semaine (automatique) ; les autres évoluent en direct sur les liens FFF.";
    }

    var liensBox = document.getElementById("ascr-liens");
    (ascr.liensToutesEquipes || []).forEach(function (l) {
      var li = el("li");
      var a = el("a", null, l.label + " →");
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener";
      li.appendChild(a);
      liensBox.appendChild(li);
    });

    var sv = document.getElementById("ascr-saviezvous");
    ascr.leSaviezVous.forEach(function (f) { sv.appendChild(el("li", null, f)); });

    var ideeEl = document.getElementById("ascr-idee");
    var drawBtn = document.getElementById("ascr-draw");
    var lastIdee = -1;
    function drawIdee() {
      var i;
      do {
        i = Math.floor(Math.random() * ascr.ideesTerrain.length);
      } while (ascr.ideesTerrain.length > 1 && i === lastIdee);
      lastIdee = i;
      ideeEl.textContent = ascr.ideesTerrain[i];
    }
    drawBtn.addEventListener("click", drawIdee);
    drawIdee();
  }

  // ---------- Module 5 : candidatures (localStorage) ----------
  var CD_KEY = "radar-candidatures-v1";
  var CD_META_KEY = "radar-candidatures-meta-v1";
  var STATUTS = ["Envoyée", "Relancée", "Entretien", "Refusée"];

  function loadCand() {
    try { return JSON.parse(localStorage.getItem(CD_KEY)) || []; } catch (e) { return []; }
  }
  function saveCand() {
    try { localStorage.setItem(CD_KEY, JSON.stringify(cand)); } catch (e) { /* stockage indisponible */ }
  }
  function loadMeta() {
    try { return JSON.parse(localStorage.getItem(CD_META_KEY)) || { modifs: 0, lastExport: null }; }
    catch (e) { return { modifs: 0, lastExport: null }; }
  }
  function saveMeta() {
    try { localStorage.setItem(CD_META_KEY, JSON.stringify(cdMeta)); } catch (e) { /* stockage indisponible */ }
  }
  function touchMeta() {
    cdMeta.modifs = (cdMeta.modifs || 0) + 1;
    saveMeta();
    renderBackupLine();
  }

  var cand = loadCand();
  var cdMeta = loadMeta();
  var cdList = document.getElementById("cd-list");
  var cdCount = document.getElementById("cd-count");
  var cdFilter = document.getElementById("cd-filter");

  function relancePassee(cd) {
    if (!cd.relance) return false;
    var t = new Date(); t.setHours(0, 0, 0, 0);
    var r = new Date(cd.relance + "T00:00:00");
    return r < t && cd.statut !== "Entretien" && cd.statut !== "Refusée";
  }

  function renderCand() {
    var f = cdFilter.value;
    cdList.innerHTML = "";
    var shown = 0;
    var overdue = 0;
    cand.forEach(function (cd, idx) {
      if (f && cd.statut !== f) return;
      shown++;
      if (relancePassee(cd)) overdue++;
      var c = el("div", "card");
      c.appendChild(el("h3", null, cd.poste || cd.employeur));
      var b = el("div", "badges");
      b.appendChild(badge(cd.type, ""));
      b.appendChild(badge((relancePassee(cd) ? "⚠️ " : "") + cd.statut, relancePassee(cd) ? "hot" : "ok"));
      c.appendChild(b);
      if (cd.poste && cd.employeur) c.appendChild(field("Employeur", cd.employeur));
      c.appendChild(field("Envoyée le", cd.date || "—"));
      if (cd.relance) c.appendChild(field("Relance prévue", cd.relance + (relancePassee(cd) ? " (à faire)" : "")));
      var actions = el("div", "candid-actions");
      var sel = document.createElement("select");
      STATUTS.forEach(function (s) {
        var o = el("option", null, s);
        o.value = s;
        sel.appendChild(o);
      });
      sel.value = cd.statut;
      sel.addEventListener("change", function () {
        cd.statut = sel.value;
        saveCand();
        touchMeta();
        renderCand();
      });
      actions.appendChild(sel);
      var del = el("button", "secondary", "Supprimer");
      del.addEventListener("click", function () {
        cand.splice(idx, 1);
        saveCand();
        touchMeta();
        renderCand();
      });
      actions.appendChild(del);
      c.appendChild(actions);
      cdList.appendChild(c);
    });
    cdCount.textContent = shown + " candidature(s) affichée(s) — total : " + cand.length +
      (overdue ? " — ⚠️ " + overdue + " relance(s) en retard" : "");
  }

  var dateEl = document.getElementById("cd-date");
  if (dateEl && !dateEl.value) {
    var today = new Date();
    dateEl.value = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
  }

  document.getElementById("cd-add").addEventListener("click", function () {
    var emp = document.getElementById("cd-employeur").value.trim();
    var poste = document.getElementById("cd-poste").value.trim();
    if (!emp && !poste) return;
    cand.push({
      employeur: emp,
      poste: poste,
      type: document.getElementById("cd-type").value,
      date: dateEl ? dateEl.value : "",
      relance: document.getElementById("cd-relance").value,
      statut: "Envoyée"
    });
    saveCand();
    touchMeta();
    ["cd-employeur", "cd-poste", "cd-relance"].forEach(function (id) { document.getElementById(id).value = ""; });
    renderCand();
  });

  document.getElementById("cd-clear").addEventListener("click", function () {
    if (!cand.length) return;
    if (confirm("Vider tout le suivi des candidatures ?")) {
      cand = [];
      saveCand();
      touchMeta();
      renderCand();
    }
  });

  cdFilter.addEventListener("change", renderCand);

  function renderBackupLine() {
    var line = document.getElementById("cd-sauvegarde");
    if (!line) return;
    var d = cdMeta.lastExport ? new Date(cdMeta.lastExport).toLocaleString("fr-FR") : "jamais";
    line.textContent = "💾 Dernière sauvegarde fichier : " + d +
      (cdMeta.modifs > 0 ? " — ⚠️ " + cdMeta.modifs + " modification(s) non sauvegardée(s)" : " — à jour");
  }

  document.getElementById("cd-export").addEventListener("click", function () {
    if (!cand.length) return;
    var t = new Date();
    var pad = function (n) { return String(n).padStart(2, "0"); };
    var name = "candidatures-" + t.getFullYear() + pad(t.getMonth() + 1) + pad(t.getDate()) + ".json";
    var blob = new Blob([JSON.stringify(cand, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
    cdMeta = { modifs: 0, lastExport: t.toISOString() };
    saveMeta();
    renderBackupLine();
  });

  var fileEl = document.getElementById("cd-file");
  document.getElementById("cd-import").addEventListener("click", function () { fileEl.click(); });
  fileEl.addEventListener("change", function () {
    var f = fileEl.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      var data;
      try { data = JSON.parse(r.result); } catch (e) { alert("Fichier illisible : JSON attendu."); return; }
      if (!Array.isArray(data)) { alert("Fichier invalide : liste de candidatures attendue."); return; }
      var clean = data.filter(function (x) { return x && typeof x === "object"; }).map(function (x) {
        return {
          employeur: String(x.employeur || ""),
          poste: String(x.poste || ""),
          type: String(x.type || "Autre"),
          date: String(x.date || ""),
          relance: String(x.relance || ""),
          statut: STATUTS.indexOf(x.statut) !== -1 ? x.statut : "Envoyée"
        };
      });
      if (!confirm("Remplacer le suivi actuel (" + cand.length + " fiche(s)) par le fichier (" + clean.length + " fiche(s)) ?")) return;
      cand = clean;
      saveCand();
      cdMeta = { modifs: 0, lastExport: new Date().toISOString() };
      saveMeta();
      renderCand();
      renderBackupLine();
    };
    r.readAsText(f);
    fileEl.value = "";
  });

  renderCand();
  renderBackupLine();

  // ---------- Module 6 : to do (localStorage) ----------
  var TD_KEY = "radar-todo-v1";
  var ROUTINE = [
    "Lire l'issue de rappel GitHub et traiter la checklist",
    "Cliquer les 6 recherches LinkedIn pré-enregistrées, postuler à 2-3 offres",
    "Relancer les candidatures en retard (onglet Candidatures)",
    "Vérifier les classements ASCR D3, D4 et D2 F (lien FFF dans l'issue)",
    "Sauvegarder le fichier candidatures (bouton 💾)",
    "Lire les pages Carrières de 3 organisateurs ou agences"
  ];

  function loadTodo() {
    try { return JSON.parse(localStorage.getItem(TD_KEY)) || []; } catch (e) { return []; }
  }
  function saveTodo() {
    try { localStorage.setItem(TD_KEY, JSON.stringify(todo)); } catch (e) { /* stockage indisponible */ }
  }

  var todo = loadTodo();
  var TD_META_KEY = "radar-todo-meta-v1";
  function loadTdMeta() {
    try { return JSON.parse(localStorage.getItem(TD_META_KEY)) || { modifs: 0, lastExport: null }; }
    catch (e) { return { modifs: 0, lastExport: null }; }
  }
  function saveTdMeta() {
    try { localStorage.setItem(TD_META_KEY, JSON.stringify(tdMeta)); } catch (e) { /* stockage indisponible */ }
  }
  function touchTodo() {
    tdMeta.modifs = (tdMeta.modifs || 0) + 1;
    saveTdMeta();
    renderTdBackup();
  }
  var tdMeta = loadTdMeta();
  var TD_SEED = "radar-todo-seed-v3";
  var PRE_LISTE = [
    { cat: "Portfolio", text: "Corriger l'URL du portfolio dans le Linktree : sportgraphisme35.my.canva.site (le lien actuel, sportgrahisme35..., renvoie une erreur 404 — il manque un t)" },
    { cat: "Portfolio", text: "Linktree : réécrire la bio (Graphisme sportif — affiches, cartons de scores, couverture de matchs — Ille-et-Vilaine) et passer Portfolio en premier lien" },
    { cat: "Portfolio", text: "Portfolio : ajouter le bloc Qui je suis / ce que je cherche (nom, Master 2 management du sport à Rennes, objectif)" },
    { cat: "Portfolio", text: "Portfolio : chiffrer chaque projet (vues moyennes des stories, abonnés des comptes clients, partages)" },
    { cat: "Portfolio", text: "Portfolio : nommer les clubs et dater les projets (ASCR nommée, saison 2025-2026...)" },
    { cat: "Portfolio", text: "Portfolio : corriger les fautes de typographie (stories, STORY - MATCH DAY, cohérence des capitales)" },
    { cat: "Portfolio", text: "Portfolio : ajouter une méta-description dans les paramètres du site Canva (aperçu des liens WhatsApp/LinkedIn)" },
    { cat: "Portfolio", text: "CV : passer le CV en PDF téléchargeable plutôt que lien Canva" },
    { cat: "Instagram", text: "Instagram : trancher entre sportgraphisme35 et footballgraphisme35 (fusionner ou se référencer mutuellement)" },
    { cat: "Instagram", text: "Instagram : publier le carton de score dans l'heure après le coup de sifflet" },
    { cat: "Instagram", text: "Instagram : transformer les meilleurs moments en Reels (7-15 s + carton de score, le soir même)" },
    { cat: "Instagram", text: "Instagram : taguer les joueurs et le club adverse sur les cartons de score" },
    { cat: "Instagram", text: "Instagram : ajouter le watermark @sportgraphisme35 sur chaque visuel" },
    { cat: "Instagram", text: "Instagram : chaque fin de mois, regarder les stats (portée non-abonnés, partages) et refaire les formats qui marchent" },
    { cat: "Étude marché", text: "Étude marché : écrire la question de recherche — quels besoins d'équipements sportifs indoor non couverts dans le nord de Rennes Métropole, et quels locaux vacants pourraient les accueillir" },
    { cat: "Étude marché", text: "Étude marché : créer le dossier de travail (Canva + documents) et fixer une date de restitution (2-3 semaines)" },
    { cat: "Étude marché", text: "Étude marché : open data Rennes Métropole — télécharger la carte des équipements sportifs de proximité et lister l'offre existante au nord (Montgermont, La Chapelle-des-Fougeretz, Pacé, Saint-Grégoire)" },
    { cat: "Étude marché", text: "Étude marché : pointer les projets concurrents annoncés (Breizh Padel nord de Rennes 2027, complexe couvert de Liffré fin 2026, UrbanSoccer Cap Malo)" },
    { cat: "Étude marché", text: "Étude marché : INSEE — population et pyramide des âges des communes du secteur (15-25 ans = foot5/fitness, 45-65 ans = padel/tennis)" },
    { cat: "Étude marché", text: "Étude marché : Compendium fédéral (ministère des sports) — licences par sport en Ille-et-Vilaine sur 3 dernières années (padel, escalade, football, basket, hand)" },
    { cat: "Étude marché", text: "Étude marché : tester la saturation — essayer de réserver un créneau type en semaine et le samedi à Cap Malo, Breizh Padel et Le Garden (délais = demande non couverte)" },
    { cat: "Étude marché", text: "Étude marché : créer le questionnaire de 8 questions (pratiques actuelles, envies, créneaux, budget) sur Google Form" },
    { cat: "Étude marché", text: "Étude marché : diffuser le questionnaire via l'ASCR (parents, seniors A/B/C, district), objectif 30-50 réponses" },
    { cat: "Étude marché", text: "Étude marché : réaliser 3-4 entretiens courts avec des dirigeants de clubs du secteur nord et noter leurs citations" },
    { cat: "Étude marché", text: "Étude marché : lister les annonces de locaux d'activités à louer au nord (BNP RE, Arthur Loyd, Geolocaux, Blot, SeLoger bureaux-commerces) : surface, hauteur libre, loyer, disponibilité" },
    { cat: "Étude marché", text: "Étude marché : visite sur place des zones des Logettes et Bersandières — photos, état des bâtiments, stationnement, comptage des locaux vides" },
    { cat: "Étude marché", text: "Étude marché : vérifier la hauteur sous plafond de chaque local (foot5 ~7 m, padel ~8 m, badminton ~9 m, escalade 12 m+) — c'est elle qui dicte les sports possibles" },
    { cat: "Étude marché", text: "Étude marché : appeler le service urbanisme de Montgermont et La Chapelle-des-Fougeretz — le sport marchand est-il autorisé en zone d'activités (PLU) ?" },
    { cat: "Étude marché", text: "Étude marché : vérifier l'accessibilité bus STAR (lignes 52/68) et le stationnement des sites repérés" },
    { cat: "Étude marché", text: "Étude marché : rassembler les repères économiques — terrain padel 30-50 k€, foot5 60-100 k€, créneau foot5 60-80 €/h, loyers des locaux repérés" },
    { cat: "Étude marché", text: "Étude marché : calculer le seuil de remplissage — heures/semaine nécessaires pour couvrir le loyer d'un hall de ~800 m² (tableau d'une page)" },
    { cat: "Étude marché", text: "Étude marché : rédiger la note de 2-3 pages (offre existante, demande, locaux, seuil économique, recommandation)" },
    { cat: "Étude marché", text: "Étude marché : créer la page visuelle carte des opportunités dans Canva (locaux × sports possibles × besoins identifiés)" },
    { cat: "Étude marché", text: "Étude marché : relire, dater et signer le document (Milo Legrand, Master 2 management du sport)" },
    { cat: "Étude marché", text: "Étude marché : envoyer le document + demande d'échange de 15 min à la Direction des sports de Rennes Métropole, aux mairies Montgermont/La Chapelle et au CROS 35" },
    { cat: "Étude marché", text: "Étude marché : envoyer aux opérateurs privés (UrbanSoccer Cap Malo, Breizh Padel, Le Five) avec la même demande de retour" },
    { cat: "Étude marché", text: "Étude marché : relancer sous 2 semaines les personnes qui n'ont pas répondu" },
    { cat: "Hebdo", text: "Hebdo : relancer un contact réseau de la semaine passée (nom + date notés dans le suivi)" },
    { cat: "Événements", text: "Événements : vérifier la fenêtre de recrutement du Marathon Vert de Rennes 2026 (page Bénévoles / Carrières du site) et postuler si c'est ouvert" },
    { cat: "Événements", text: "Événements : repérer 2 agences ou prestataires du Tout Rennes Court et envoyer une candidature spontanée (modèle dans l'onglet Lettres)" },
    { cat: "Clubs", text: "Clubs : identifier le responsable com du Stade Briochin sur LinkedIn et préparer le message de contact (modèle dans l'onglet Lettres)" },
    { cat: "Clubs", text: "Clubs : vérifier le classement de 3 clubs marqués « en course » et noter ceux qui montent (fenêtre de candidature mars-juillet)" },
    { cat: "LinkedIn", text: "LinkedIn : activer 2 alertes Jobs (« événementiel sport Rennes », « communication club sportif »)" },
    { cat: "LinkedIn", text: "LinkedIn : envoyer les 10 invitations du jour avec message personnalisé (généré dans l'onglet Lettres, relire avant d'envoyer)" },
    { cat: "ASCR", text: "ASCR : sauvegarder les stories du dernier match en Highlight « Journée » (archive professionnelle consultable)" },
    { cat: "ASCR", text: "ASCR : couvrir l'équipe D2 F de façon systématique — le sport féminin est le secteur où les postes se créent" }
  ];
  var dejaSeede = false;
  try { dejaSeede = !!localStorage.getItem(TD_SEED); } catch (e) { dejaSeede = true; }
  if (!dejaSeede) {
    PRE_LISTE.forEach(function (item) {
      var present = todo.some(function (td) { return td.text === item.text; });
      if (!present) todo.push({ text: item.text, cat: item.cat, due: "", done: false });
    });
    saveTodo();
    touchTodo();
    try { localStorage.setItem(TD_SEED, "1"); } catch (e) { /* stockage indisponible */ }
  }
  var tdList = document.getElementById("td-list");
  var tdCount = document.getElementById("td-count");
  var tdFilter = document.getElementById("td-filter");

  function echeancePassee(td) {
    if (!td.due || td.done) return false;
    var t = new Date(); t.setHours(0, 0, 0, 0);
    return new Date(td.due + "T00:00:00") < t;
  }

  var TD_FOLD_KEY = "radar-todo-fold-v1";
  function loadFolds() {
    try { return JSON.parse(localStorage.getItem(TD_FOLD_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveFolds() {
    try { localStorage.setItem(TD_FOLD_KEY, JSON.stringify(folds)); } catch (e) { /* stockage indisponible */ }
  }
  var folds = loadFolds();

  var CAT_ORDER = ["Hebdo", "\u00c9v\u00e9nements", "Clubs", "LinkedIn", "ASCR", "Portfolio", "Instagram", "\u00c9tude march\u00e9", "Autre"];
  var CAT_ICON = {
    "Hebdo": "\ud83d\udd01",
    "\u00c9v\u00e9nements": "\ud83d\udcc5",
    "Clubs": "\ud83d\ude80",
    "LinkedIn": "\ud83d\udd0d",
    "ASCR": "\u26bd",
    "Portfolio": "\ud83c\udfa8",
    "Instagram": "\ud83d\udcf8",
    "\u00c9tude march\u00e9": "\ud83d\udcca",
    "Autre": "\ud83d\uddc2\ufe0f"
  };

  function makeTaskCard(td, container) {
    var c = el("div", "card" + (td.done ? " todo-done" : ""));
    var head = el("div", "todo-head");
    var box = document.createElement("input");
    box.type = "checkbox";
    box.checked = !!td.done;
    box.addEventListener("change", function () {
      td.done = box.checked;
      saveTodo();
      touchTodo();
      renderTodo();
    });
    head.appendChild(box);
    head.appendChild(el("span", "todo-text", td.text));
    c.appendChild(head);
    var b = el("div", "badges");
    b.appendChild(badge(td.cat, ""));
    if (td.due) b.appendChild(badge((echeancePassee(td) ? "\u26a0\ufe0f " : "\ud83d\uddd3\ufe0f ") + td.due, echeancePassee(td) ? "hot" : ""));
    c.appendChild(b);
    var actions = el("div", "candid-actions");
    var del = el("button", "secondary", "Supprimer");
    del.addEventListener("click", function () {
      todo.splice(todo.indexOf(td), 1);
      saveTodo();
      touchTodo();
      renderTodo();
    });
    actions.appendChild(del);
    c.appendChild(actions);
    container.appendChild(c);
  }

  function renderTodo() {
    var f = tdFilter.value;
    tdList.innerHTML = "";
    var vue = todo.filter(function (td) {
      if (f === "todo") return !td.done;
      if (f === "done") return td.done;
      if (f) return td.cat === f;
      return true;
    });
    function cmp(a, b) {
      if (a.done !== b.done) return a.done ? 1 : -1;
      if (echeancePassee(a) !== echeancePassee(b)) return echeancePassee(a) ? -1 : 1;
      if (a.due && b.due && a.due !== b.due) return a.due < b.due ? -1 : 1;
      return 0;
    }
    var groups = {};
    var reste = 0;
    vue.forEach(function (td) {
      if (!td.done) reste++;
      var cat = td.cat || "Autre";
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(td);
    });
    var keys;
    if (!f) {
      // vue « Tout » : les 9 thèmes sont toujours visibles, même vides
      keys = CAT_ORDER.slice();
      Object.keys(groups).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); });
    } else {
      keys = Object.keys(groups).sort(function (a, b) {
        var ia = CAT_ORDER.indexOf(a), ib = CAT_ORDER.indexOf(b);
        if (ia < 0) ia = 500;
        if (ib < 0) ib = 500;
        if (ia !== ib) return ia - ib;
        return a.localeCompare(b);
      });
    }
    keys.forEach(function (cat) {
      var items = (groups[cat] || []).slice().sort(cmp);
      var vide = items.length === 0;
      var doneN = items.filter(function (t) { return t.done; }).length;
      var allDone = !vide && doneN === items.length;
      var folded = (folds[cat] !== undefined) ? folds[cat] : allDone;
      var g = el("div", "chantier" + (folded ? " folded" : "") + (vide ? " empty" : ""));
      var head = el("div", "chantier-head");
      var arrow = el("span", "chantier-arrow", "\u25b8");
      var title = el("span", "chantier-title", (CAT_ICON[cat] || "\ud83d\uddc2\ufe0f") + " " + cat);
      var count = el("span", "chantier-count", vide ? "aucune t\u00e2che" : doneN + "/" + items.length + (allDone ? " \u2713 termin\u00e9" : " \u00e0 faire : " + (items.length - doneN)));
      var bar = el("div", "chantier-bar");
      var fill = el("div");
      fill.style.width = Math.round((doneN / items.length) * 100) + "%";
      bar.appendChild(fill);
      head.appendChild(arrow);
      head.appendChild(title);
      head.appendChild(bar);
      head.appendChild(count);
      head.addEventListener("click", function () {
        folds[cat] = !(folds[cat] !== undefined ? folds[cat] : allDone);
        saveFolds();
        renderTodo();
      });
      g.appendChild(head);
      var body = el("div", "chantier-body");
      if (vide) {
        body.appendChild(el("p", "chantier-vide", "Aucune t\u00e2che dans ce th\u00e8me \u2014 ajoutes-en une ci-dessus (cat\u00e9gorie : " + cat + ") ou charge la routine hebdo."));
      } else {
        items.forEach(function (td) { makeTaskCard(td, body); });
      }
      g.appendChild(body);
      tdList.appendChild(g);
    });
    tdCount.textContent = vue.length + " t\u00e2che(s) affich\u00e9e(s) \u2014 " + reste + " \u00e0 faire";
  }

  document.getElementById("td-add").addEventListener("click", function () {
    var txt = document.getElementById("td-text").value.trim();
    if (!txt) return;
    todo.push({
      text: txt,
      cat: document.getElementById("td-cat").value,
      due: document.getElementById("td-due").value,
      done: false
    });
    saveTodo();
    touchTodo();
    document.getElementById("td-text").value = "";
    document.getElementById("td-due").value = "";
    renderTodo();
  });

  document.getElementById("td-routine").addEventListener("click", function () {
    var added = 0;
    ROUTINE.forEach(function (txt) {
      var present = todo.some(function (td) { return td.text === txt; });
      if (!present) {
        todo.push({ text: txt, cat: "Hebdo", due: "", done: false });
        added++;
      }
    });
    if (!added) return;
    saveTodo();
    touchTodo();
    renderTodo();
  });

  document.getElementById("td-clear-done").addEventListener("click", function () {
    var rest = todo.filter(function (td) { return !td.done; });
    if (rest.length === todo.length) return;
    todo = rest;
    saveTodo();
    touchTodo();
    renderTodo();
  });

  document.getElementById("td-clear").addEventListener("click", function () {
    if (!todo.length) return;
    if (confirm("Vider toute la liste ?")) {
      todo = [];
      saveTodo();
      touchTodo();
      renderTodo();
    }
  });

  tdFilter.addEventListener("change", renderTodo);
  renderTodo();

  function renderTdBackup() {
    var line = document.getElementById("td-sauvegarde");
    if (!line) return;
    var d = tdMeta.lastExport ? new Date(tdMeta.lastExport).toLocaleString("fr-FR") : "jamais";
    line.textContent = "💾 Dernière sauvegarde fichier : " + d +
      (tdMeta.modifs > 0 ? " — ⚠️ " + tdMeta.modifs + " modification(s) non sauvegardée(s)" : " — à jour");
  }

  document.getElementById("td-export").addEventListener("click", function () {
    if (!todo.length) return;
    var t = new Date();
    var pad = function (n) { return String(n).padStart(2, "0"); };
    var name = "todo-" + t.getFullYear() + pad(t.getMonth() + 1) + pad(t.getDate()) + ".json";
    var blob = new Blob([JSON.stringify(todo, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
    tdMeta = { modifs: 0, lastExport: t.toISOString() };
    saveTdMeta();
    renderTdBackup();
  });

  var tdFile = document.getElementById("td-file");
  document.getElementById("td-import").addEventListener("click", function () { tdFile.click(); });
  tdFile.addEventListener("change", function () {
    var f = tdFile.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      var data;
      try { data = JSON.parse(r.result); } catch (e) { alert("Fichier illisible : JSON attendu."); return; }
      if (!Array.isArray(data)) { alert("Fichier invalide : liste de tâches attendue."); return; }
      var clean = data.filter(function (x) { return x && typeof x === "object" && x.text; }).map(function (x) {
        return {
          text: String(x.text),
          cat: String(x.cat || "Autre"),
          due: String(x.due || ""),
          done: !!x.done
        };
      });
      if (!confirm("Remplacer la liste actuelle (" + todo.length + " tâche(s)) par le fichier (" + clean.length + " tâche(s)) ?")) return;
      todo = clean;
      saveTodo();
      tdMeta = { modifs: 0, lastExport: new Date().toISOString() };
      saveTdMeta();
      renderTodo();
      renderTdBackup();
    };
    r.readAsText(f);
    tdFile.value = "";
  });

  renderTdBackup();

  // ---------- Module 7 : générateur de lettres + fenêtre Mistral ----------
  var PROFILE = "Titulaire d'une licence STAPS management du sport et d'un Master 2 management du sport (Rennes), je gère en parallèle les réseaux sociaux de mon club, l'ASCR (Association Sportive des Cheminots Rennais) : couverture live des matchs seniors en stories Instagram, cartons de score, bilans chiffrés de fin de saison.";

  var ltType = document.getElementById("lt-type");
  var ltEmployeur = document.getElementById("lt-employeur");
  var ltPoste = document.getElementById("lt-poste");
  var ltAccroche = document.getElementById("lt-accroche");
  var ltVille = document.getElementById("lt-ville");
  var ltOutput = document.getElementById("lt-output");

  var LT_LABELS = {
    spont: "Lettre de motivation — candidature spontanée",
    offre: "Lettre de motivation — réponse à une offre",
    dm: "Message LinkedIn — premier contact",
    relance: "Message de relance",
    benevol: "Demande de bénévolat / mission événementielle",
    stage: "Candidature stage ou alternance"
  };

  function ltValues() {
    return {
      type: ltType.value,
      employeur: ltEmployeur.value.trim(),
      poste: ltPoste.value.trim(),
      accroche: ltAccroche.value.trim(),
      ville: ltVille.value.trim()
    };
  }

  function ltDate() {
    return new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  }

  function buildLetter(t) {
    var emp = t.employeur || "[employeur]";
    var poste = t.poste || "[poste visé]";
    var acc = t.accroche || "[élément concret : montée du club, édition à venir, projet...]";
    var date = ltDate();
    var accrochePhrase = "Suivant avec attention l'actualité de " + emp + " (" + acc + "), ";
    var head = (t.ville ? t.ville + ", " : "") + date + "\n\n";

    if (t.type === "dm") {
      return "Bonjour,\n\n" +
        (t.accroche ? acc.charAt(0).toUpperCase() + acc.slice(1) + " — bravo pour ça. " : "Je suis votre actualité. ") +
        "Je termine un Master 2 management du sport à Rennes et je gère les réseaux sociaux de mon club " +
        "(stories de match en direct, bilans chiffrés). Je me développe dans la com et l'événementiel sportif " +
        "et j'aimerais échanger 10 minutes sur votre parcours chez " + emp + ".\n\nBonne journée,\nMilo";
    }
    if (t.type === "relance") {
      return head + "Madame, Monsieur,\n\n" +
        "Je me permets de revenir vers vous au sujet de ma candidature pour un poste de " + poste + ", " +
        "envoyée il y a deux semaines. " + (t.accroche ? acc + " me confirme que " + emp + " est là où je veux agir. " : "") +
        "Je reste disponible pour un échange à votre convenance.\n\nBien cordialement,\nMilo Legrand";
    }

    var objet = {
      spont: "candidature spontanée — " + poste,
      offre: "candidature — " + poste,
      benevol: "proposition de bénévolat — " + poste,
      stage: "candidature stage / alternance — " + poste
    }[t.type] || "candidature — " + poste;

    var intro = {
      spont: accrochePhrase + "je me permets de vous adresser ma candidature pour un poste de " + poste + ".",
      offre: "Votre offre pour un poste de " + poste + " a immédiatement retenu mon attention : " + acc + ". Je vous adresse ma candidature.",
      benevol: accrochePhrase + "je souhaiterais vous proposer mon aide comme bénévole sur " + poste + ".",
      stage: "Dans le cadre de mon Master 2 management du sport (Rennes), je recherche un stage ou une alternance et je souhaite rejoindre votre équipe sur " + poste + (t.accroche ? ", motivé par un élément précis : " + acc : ".")
    }[t.type] || accrochePhrase + "je vous adresse ma candidature.";

    var corps = "\n\n" + PROFILE + " Je sais produire du contenu qui sert des résultats concrets : audience, partenaires, bénévoles mobilisés.";
    var projet = "\n\nCe qui me conduit vers " + emp + " : mettre ce savoir-faire au service d'une structure qui grandit, et apprendre auprès de son équipe.";
    var fin = "\n\nJe reste à votre disposition pour un entretien, à votre convenance.\n\nMilo Legrand\n[téléphone] · [e-mail]";

    if (t.type === "benevol") {
      projet = "\n\nDisponible en week-end comme en semaine pour les temps forts, je connais les contraintes d'un club amateur (j'y gère les réseaux) et je m'adapte vite.";
    }
    if (t.type === "stage") {
      projet = "\n\nCe stage (ou cette alternance) serait pour moi l'occasion de mettre en pratique, en conditions réelles, ce que la gestion des réseaux de mon club m'a appris : réactivité, régularité, mesure des résultats.";
    }

    return head + "Objet : " + objet + "\n\nMadame, Monsieur,\n\n" + intro + corps + projet + fin;
  }

  document.getElementById("lt-generate").addEventListener("click", function () {
    ltOutput.value = buildLetter(ltValues());
  });

  document.getElementById("lt-copy").addEventListener("click", function () {
    if (!ltOutput.value) { alert("Générez d'abord le texte."); return; }
    navigator.clipboard.writeText(ltOutput.value).then(function () { flashCopy(ltOutput); });
  });

  function flashCopy(textarea) {
    var old = textarea.style.borderColor;
    textarea.style.borderColor = "#2dd4a7";
    setTimeout(function () { textarea.style.borderColor = old; }, 800);
  }

  // Fenêtre Mistral
  var MI_KEY = "radar-mistral-key-v1";
  var miKey = document.getElementById("mi-key");
  var miModel = document.getElementById("mi-model");
  var miPrompt = document.getElementById("mi-prompt");
  var miStatus = document.getElementById("mi-status");
  var miOutput = document.getElementById("mi-output");
  miKey.value = localStorage.getItem(MI_KEY) || "";

  function renderMiStatus() {
    miStatus.textContent = miKey.value.trim()
      ? "Clé enregistrée dans ce navigateur (localstorage)."
      : "Aucune clé — crée-en une sur console.mistral.ai (offre gratuite limitée).";
  }
  miKey.addEventListener("change", function () {
    localStorage.setItem(MI_KEY, miKey.value.trim());
    renderMiStatus();
  });
  renderMiStatus();

  function miSay(msg) { miStatus.textContent = msg; }

  document.getElementById("mi-send").addEventListener("click", function () {
    var key = miKey.value.trim();
    if (!key) { alert("Colle d'abord ta clé API Mistral (console.mistral.ai). Elle reste dans ce navigateur."); return; }
    var t = ltValues();
    var draft = ltOutput.value.trim();
    var ctx = "Type de document : " + (LT_LABELS[t.type] || t.type) +
      "\nDestinataire : " + (t.employeur || "non précisé") +
      "\nPoste / objet : " + (t.poste || "non précisé") +
      "\nÉlément concret à mentionner : " + (t.accroche || "aucun") +
      "\nVille : " + (t.ville || "non précisée") +
      "\nProfil réel de Milo (ne rien inventer d'autre) : " + PROFILE;
    var sys = "Tu aides Milo Legrand, étudiant en Master 2 management du sport à Rennes, à rédiger des lettres de motivation et messages de prospection pour l'emploi dans le sport. " +
      "Réponds uniquement avec le texte final, en français, sans commentaire, sans titre ni markdown. Ton direct et concret, phrases courtes, jamais de flatterie générique ni de tics d'IA (je suis passionné, dynamique et motivé, superlatifs sans preuve). " +
      "N'invente JAMAIS un fait, un chiffre, une expérience ou un diplôme : s'il manque une information, laisse un champ [à compléter].";
    var user = (miPrompt.value.trim() || (draft ? "Améliore ce texte : plus concret, plus court, ton naturel." : "Rédige le texte.")) +
      "\n\n" + ctx + (draft ? "\n\nTexte de départ :\n" + draft : "");
    miSay("Envoi en cours...");
    fetch("https://api.mistral.ai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key },
      body: JSON.stringify({
        model: miModel.value,
        temperature: 0.4,
        messages: [{ role: "system", content: sys }, { role: "user", content: user }]
      })
    }).then(function (r) {
      if (r.status === 401) { miSay("Clé refusée (401) : vérifie ta clé API."); return null; }
      if (r.status === 429) { miSay("Quota atteint ou trop de requêtes (429) : réessaie plus tard."); return null; }
      if (!r.ok) { miSay("Erreur " + r.status + " de l'API Mistral."); return null; }
      return r.json();
    }).then(function (data) {
      if (!data) return;
      var txt = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      if (!txt) { miSay("Réponse inattendue de l'API."); return; }
      miOutput.value = txt.trim();
      miSay("Réponse reçue — relis et personnalise avant d'envoyer.");
    }).catch(function (e) {
      miSay("Erreur réseau : " + e.message);
    });
  });

  document.getElementById("mi-copy").addEventListener("click", function () {
    if (!miOutput.value) { alert("Aucune réponse à copier."); return; }
    navigator.clipboard.writeText(miOutput.value).then(function () { flashCopy(miOutput); });
  });
})();
