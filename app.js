/* Portfolio Anaïs Da Silva Amaral – données des projets + interactions */
(function () {
  "use strict";

  var CATS = {
    identite: "Identité visuelle",
    edition: "Édition & catalogues",
    signaletique: "Signalétique & grand format",
    print: "Print & communication"
  };

  function img(dir, name, caption) {
    return { type: "image", src: "assets/img/" + dir + "/" + name + ".jpg", thumb: "assets/img/" + dir + "/" + name + "-thumb.jpg", caption: caption };
  }
  function vid(name, caption) {
    return { type: "video", src: "assets/video/" + name + ".mp4", poster: "assets/video/" + name + "-poster.jpg", thumb: "assets/video/" + name + "-poster.jpg", caption: caption };
  }

  var PROJECTS = [
    {
      id: "ns-chiro", cat: "identite", title: "Identité visuelle – Cabinet NS Chiro",
      caption: "Création du logo, de la carte de visite, du dépliant 20 × 20 cm et de la vitrophanie d'un cabinet de chiropraxie.",
      context: "Éditions Résiac", role: "Conception graphique, déclinaisons et préparation des fichiers d'impression",
      deliverables: "Logo, carte de visite, dépliant 20 × 20 cm, vitrophanie de devanture",
      items: [
        img("ns-chiro", "logo", "Logo NS Chiro et déclinaisons de couleurs"),
        img("ns-chiro", "recherche-logo", "Recherche graphique du logo"),
        img("ns-chiro", "carte-recto", "Carte de visite – recto"),
        img("ns-chiro", "carte-verso", "Carte de visite – verso"),
        img("ns-chiro", "carte-mockup", "Mise en situation de la carte de visite"),
        img("ns-chiro", "depliant-exterieur", "Dépliant 20 × 20 cm – extérieur"),
        img("ns-chiro", "depliant-interieur", "Dépliant 20 × 20 cm – intérieur"),
        img("ns-chiro", "depliant-mockup", "Mise en situation du dépliant"),
        img("ns-chiro", "vitrophanie-simulation", "Simulation de la vitrophanie sur la devanture"),
        img("ns-chiro", "vitrophanie-posee", "Vitrophanie posée sur la vitrine du cabinet"),
        img("ns-chiro", "vitrophanie-facade", "Façade du cabinet après pose de la vitrophanie")
      ]
    },
    {
      id: "livres-resiac", cat: "edition", title: "Édition – Livres & feuilletage (Éditions Résiac)",
      caption: "Création de couvertures et mise en page intérieure d'ouvrages. Les vidéos de feuilletage montrent la maquette intérieure page après page.",
      context: "Éditions Résiac", role: "Création de couvertures, mise en page intérieure, suivi de fabrication",
      deliverables: "Couvertures, mises en situation, 6 vidéos de feuilletage",
      items: [
        img("livres-resiac", "couverture-kerizinen", "Couverture – Kérizinen"),
        img("livres-resiac", "couverture-seconde-venue", "Couverture – La Seconde Venue du Seigneur et la mission de la France"),
        img("livres-resiac", "couverture-amour-haine", "Couverture – L'Amour contre la haine, tome 6"),
        img("livres-resiac", "couverture-apparitions-tilly", "Couverture – Les Apparitions mariales de Tilly-sur-Seulles"),
        img("livres-resiac", "couverture-dozule", "Couverture – Dozulé, la Croix glorieuse"),
        img("livres-resiac", "couverture-livre-prieres", "Couverture – Livre de prières pour l'Alliance des Cœurs unis"),
        img("livres-resiac", "couverture-pas-a-pas", "Couverture – Pas à pas avec l'Évangile de saint Jean"),
        img("livres-resiac", "couverture-remedes", "Couverture – Remèdes de Marie-Julie Jahenny pour le temps qui vient"),
        img("livres-resiac", "couverture-saint-joseph", "Couverture – Saint Joseph et la bonne mort"),
        img("livres-resiac", "couverture-seigneur-malade", "Couverture – Seigneur, celui que tu aimes est malade"),
        img("livres-resiac", "couverture-tu-m-as-conduite", "Couverture – Tu m'as conduite vers la vie"),
        img("livres-resiac", "couverture-manuel-survie", "Couverture – Manuel de survie de la fin des temps"),
        img("livres-resiac", "mockup-manuel-survie", "Mise en situation – Manuel de survie"),
        img("livres-resiac", "mockup-kerizinen", "Mise en situation – Kérizinen"),
        img("livres-resiac", "mockup-venue-seigneur", "Mise en situation – La venue du Seigneur"),
        img("livres-resiac", "mockup-tilly", "Mise en situation – Tilly-sur-Seulles"),
        img("livres-resiac", "mockup-dozule", "Mise en situation – Dozulé"),
        img("livres-resiac", "mockup-livre-prieres", "Mise en situation – Livre de prières"),
        img("livres-resiac", "mockup-pas-a-pas", "Mise en situation – Pas à pas avec l'Évangile de saint Jean"),
        img("livres-resiac", "mockup-remedes", "Mise en situation – Remèdes de Marie-Julie Jahenny"),
        img("livres-resiac", "mockup-celui-que-tu-aimes", "Mise en situation – Seigneur, celui que tu aimes est malade"),
        img("livres-resiac", "mockup-tu-m-as-conduite", "Mise en situation – Tu m'as conduite vers la vie"),
        vid("camille-plume", "Vidéo de feuilletage – mise en page intérieure"),
        vid("jean-de-roquefort", "Vidéo de feuilletage – mise en page intérieure"),
        vid("kerizinen", "Vidéo de feuilletage – Kérizinen, mise en page intérieure"),
        vid("manuel-de-survie", "Vidéo de feuilletage – Manuel de survie, mise en page intérieure"),
        vid("pas-a-pas", "Vidéo de feuilletage – Pas à pas avec l'Évangile de saint Jean"),
        vid("remedes", "Vidéo de feuilletage – Remèdes de Marie-Julie Jahenny")
      ]
    },
    {
      id: "catalogues-resiac", cat: "edition", title: "Catalogues & 4-pages commerciaux (Éditions Résiac)",
      caption: "Mise en page de catalogues produits saisonniers et mensuels, et d'un 4-pages déstockage et opérations commerciales.",
      context: "Éditions Résiac", role: "Conception et mise en page, préparation prépresse",
      deliverables: "Catalogues produits, sélections mensuelles, 4-pages commerciaux",
      items: [
        img("catalogues-resiac", "livres-resiac-couverture", "Catalogue Livres Résiac – couverture"),
        img("catalogues-resiac", "livres-resiac-pages-2-3", "Catalogue Livres Résiac – pages intérieures"),
        img("catalogues-resiac", "livres-resiac-pages-4-5", "Catalogue Livres Résiac – pages intérieures"),
        img("catalogues-resiac", "livres-resiac-mockup", "Catalogue Livres Résiac – mise en situation"),
        img("catalogues-resiac", "bibles-missels-couverture", "Catalogue Bibles et missels – couverture"),
        img("catalogues-resiac", "bibles-missels-pages-2-3", "Catalogue Bibles et missels – pages intérieures"),
        img("catalogues-resiac", "bibles-missels-pages-4-5", "Catalogue Bibles et missels – pages intérieures"),
        img("catalogues-resiac", "bibles-missels-mockup", "Catalogue Bibles et missels – mise en situation"),
        img("catalogues-resiac", "sante-couverture", "Catalogue Santé – couverture"),
        img("catalogues-resiac", "sante-pages-2-3", "Catalogue Santé – pages intérieures"),
        img("catalogues-resiac", "sante-pages-4-5", "Catalogue Santé – pages intérieures"),
        img("catalogues-resiac", "sante-mockup", "Catalogue Santé – mise en situation"),
        img("catalogues-resiac", "articles-piete-couverture", "Catalogue Articles de piété – couverture"),
        img("catalogues-resiac", "articles-piete-pages-2-3", "Catalogue Articles de piété – pages intérieures"),
        img("catalogues-resiac", "articles-piete-pages-4-5", "Catalogue Articles de piété – pages intérieures"),
        img("catalogues-resiac", "articles-piete-mockup", "Catalogue Articles de piété – mise en situation"),
        img("catalogues-resiac", "selection-janvier-couverture", "Sélection mensuelle Livres et objets religieux – couverture"),
        img("catalogues-resiac", "selection-janvier-pages-2-3", "Sélection mensuelle – double page intérieure"),
        img("catalogues-resiac", "selection-janvier-pages-4-5", "Sélection mensuelle – double page intérieure"),
        img("catalogues-resiac", "selection-janvier-mockup", "Livres et objets religieux – mise en situation"),
        img("catalogues-resiac", "quatre-pages-destockage", "4-pages déstockage et opérations commerciales – Éditions Résiac, imprimés")
      ]
    },
    {
      id: "lactalis", cat: "signaletique", title: "Signalétique industrielle – Lactalis",
      caption: "Conception d'une gamme de panneaux de signalétique pour un site industriel, de l'entrée du site à la sortie, avec photos des panneaux installés.",
      context: "Stage en imprimerie – DDP Imprimerie", role: "Mise en page des panneaux et préparation grand format",
      deliverables: "Panneaux directionnels et d'accueil, pose sur site",
      items: [
        img("lactalis", "entree-site", "Panneau « Entrée du site »"),
        img("lactalis", "entree-visiteurs", "Panneau « Entrée visiteurs – Accueil »"),
        img("lactalis", "direction-chauffeurs", "Panneau de direction chauffeurs"),
        img("lactalis", "accueil-slm-chauffeurs", "Panneau Accueil / chauffeurs"),
        img("lactalis", "accueil", "Panneau « Accueil »"),
        img("lactalis", "accueil-chargement", "Panneau « Accueil chargement / parking »"),
        img("lactalis", "parking-visiteurs", "Panneau « Parking visiteurs »"),
        img("lactalis", "chauffeurs-divers", "Panneau « Chauffeurs divers »"),
        img("lactalis", "magasin-pieces-detachees", "Panneau « Magasin pièces détachées »"),
        img("lactalis", "salle-de-pause-chauffeurs", "Panneau « Salle de pause chauffeurs »"),
        img("lactalis", "sortie-site", "Panneau « Sortie / Exit »"),
        img("lactalis", "photo-site-1", "Panneaux installés sur le site Lactalis"),
        img("lactalis", "photo-site-2", "Signalétique installée à l'entrée du site")
      ]
    },
    {
      id: "signaletique-enseignes", cat: "signaletique", title: "Signalétique & enseignes",
      caption: "Panneaux grand format de la Braderie de Mayenne (impression traceur et pose en ville), enseigne et logo Marilou, panneau tarifs du salon « Nouveau Regard ».",
      context: "DDP Imprimerie · commerces de proximité", role: "Conception, mise en page, impression grand format, pose et mises en situation",
      deliverables: "Panneaux grand format, enseigne, panneau tarifs",
      cover: "assets/img/braderie-mayenne/pose-ville-2-thumb.jpg",
      items: [
        img("braderie-mayenne", "affiche", "Affiche / panneau de la Braderie de Mayenne"),
        img("braderie-mayenne", "impression-traceur", "Impression grand format sur traceur, en atelier"),
        img("braderie-mayenne", "panneau-imprime", "Panneau grand format imprimé"),
        img("braderie-mayenne", "pose-ville-1", "Panneau posé en ville"),
        img("braderie-mayenne", "pose-ville-2", "Signalétique de la braderie installée dans la rue"),
        img("enseigne-marilou", "proposition-1", "Enseigne Marilou – proposition 1"),
        img("enseigne-marilou", "proposition-2", "Enseigne Marilou – proposition 2"),
        img("enseigne-marilou", "proposition-3", "Enseigne Marilou – proposition 3"),
        img("enseigne-marilou", "proposition-4", "Enseigne Marilou – proposition 4"),
        img("enseigne-marilou", "mockup-devanture", "Simulation de l'enseigne sur la devanture"),
        img("nouveau-regard", "panneau-tarifs", "Panneau tarifs du salon de coiffure « Nouveau Regard »"),
        img("nouveau-regard", "mockup", "Mise en situation du panneau tarifs")
      ]
    },
    {
      id: "la-populaire", cat: "print", title: "Événement « La Populaire » – Le Son de Vie",
      caption: "Affiche et dépliant pour l'événement « La Populaire » : recherches graphiques, illustrations et supports imprimés.",
      context: "Projet de communication – Le Son de Vie", role: "Conception graphique, illustration et mise en page",
      deliverables: "Affiche, dépliant, maquettes de recherche",
      items: [
        img("la-populaire", "affiche", "Affiche de l'événement « La Populaire »"),
        img("la-populaire", "affiche-mockup", "Affiche – mise en situation"),
        img("la-populaire", "depliant-1", "Dépliant – face 1"),
        img("la-populaire", "depliant-2", "Dépliant – face 2"),
        img("la-populaire", "depliant-mockup", "Dépliant – mise en situation"),
        img("la-populaire", "maquette-1", "Maquette de recherche"),
        img("la-populaire", "maquette-2", "Maquette de recherche"),
        img("la-populaire", "maquette-3", "Maquette de recherche"),
        img("la-populaire", "illustration-coureur", "Illustration préparatoire"),
        img("la-populaire", "photo-kiosque", "Mise en situation de l'affiche"),
        img("la-populaire", "photo-affichage", "Affiche installée en vitrine")
      ]
    },
    {
      id: "planete-wok", cat: "print", title: "Carte de restaurant – Planète Wok",
      caption: "Mise en page d'une carte de restaurant de 8 pages A4, au style ardoise et craie.",
      context: "Support de communication restaurant", role: "Mise en page et préparation à l'impression",
      deliverables: "Carte 8 pages A4",
      countKind: "pages",
      items: [
        img("planete-wok", "page-1", "Carte Planète Wok – page 1"),
        img("planete-wok", "page-2", "Carte Planète Wok – page 2"),
        img("planete-wok", "page-3", "Carte Planète Wok – page 3"),
        img("planete-wok", "page-4", "Carte Planète Wok – page 4"),
        img("planete-wok", "page-5", "Carte Planète Wok – page 5"),
        img("planete-wok", "page-6", "Carte Planète Wok – page 6"),
        img("planete-wok", "page-7", "Carte Planète Wok – page 7"),
        img("planete-wok", "page-8", "Carte Planète Wok – page 8")
      ]
    },
    {
      id: "plan-evacuation", cat: "signaletique", title: "Plan d'évacuation & sécurité",
      caption: "Mise en page d'un plan d'évacuation normalisé et simulation de son implantation dans les locaux.",
      context: "Hygiène, sécurité et environnement", role: "Mise en page et simulation d'implantation",
      deliverables: "Plan d'évacuation, simulations",
      items: [
        img("plan-evacuation", "plan-1", "Plan d'évacuation – version 1"),
        img("plan-evacuation", "plan-2", "Plan d'évacuation – version 2"),
        img("plan-evacuation", "simulation", "Simulation d'implantation du plan"),
        img("plan-evacuation", "simulation-arriere", "Simulation – autre vue"),
        img("plan-evacuation", "photo-installation", "Plan affiché sur site")
      ]
    },
    {
      id: "flyers-depliants", cat: "print", title: "Flyers & dépliants",
      caption: "Flyer Structure Métal, flyer de la Ferme Saint-Amand et dépliant promotionnel vente directe pour un producteur agricole (stage DDP).",
      context: "Supports promotionnels · stage DDP Imprimerie", role: "Conception, mise en page et préparation à l'impression",
      deliverables: "Flyers recto verso, dépliant promotionnel",
      cover: "assets/img/structure-metal/flyer-recto-thumb.jpg",
      items: [
        img("structure-metal", "flyer-recto", "Flyer Structure Métal – recto"),
        img("structure-metal", "flyer-verso", "Flyer Structure Métal – verso"),
        img("structure-metal", "flyer-mockup", "Flyer Structure Métal – mise en situation"),
        img("flyers-depliants", "saint-amand-flyer", "Flyer Ferme Saint-Amand – viande en direct du producteur"),
        img("flyers-depliants", "saint-amand-mockup", "Flyer Ferme Saint-Amand – mise en situation"),
        img("depliant-agricole", "depliant-face-1", "Dépliant vente directe agricole – face 1"),
        img("depliant-agricole", "depliant-face-2", "Dépliant vente directe agricole – face 2"),
        img("depliant-agricole", "mockup", "Dépliant vente directe agricole – mise en situation")
      ]
    },
    {
      id: "vehicules-lapierre", cat: "signaletique", title: "Marquage de véhicules utilitaires – Lapierre",
      caption: "Propositions de marquage pour des véhicules utilitaires et déclinaisons sur plusieurs modèles.",
      context: "Covering et marquage grand format", role: "Conception graphique et déclinaisons",
      deliverables: "Maquettes de marquage, mises en situation",
      items: [
        img("vehicules-lapierre", "maquette-1", "Proposition de marquage – véhicule 1"),
        img("vehicules-lapierre", "maquette-2", "Proposition de marquage – véhicule 2"),
        img("vehicules-lapierre", "declinaisons", "Déclinaisons du marquage sur différents utilitaires"),
        img("vehicules-lapierre", "mockup-1", "Mise en situation – utilitaire vert"),
        img("vehicules-lapierre", "mockup-2", "Mise en situation – utilitaire bleu")
      ]
    },
    {
      id: "carterie-petits-imprimes", cat: "print", title: "Carterie & petits imprimés",
      caption: "Cartes de visite, calendriers, dépliants, enveloppes et livrets brochés réalisés en impression numérique.",
      context: "Imprimerie", role: "Mise en page, impression numérique et façonnage",
      deliverables: "Carterie, petits imprimés, livrets brochés",
      items: [
        img("carterie-petits-imprimes", "carterie", "Carterie et petits imprimés : cartes de visite, calendriers, dépliants, enveloppes et livrets"),
        img("carterie-petits-imprimes", "livrets-broches", "Livrets brochés en impression numérique, avec façonnage (pliage et agrafage)")
      ]
    },
    {
      id: "becheau-avolca", cat: "print", title: "Calendrier mural Bécheau & carte illustrée Avolca Curtis Game",
      caption: "Calendrier mural illustré de photographies, et création d'une carte illustrée grand format de Saint-Viance façon carte au trésor pour le jeu touristique Avolca Curtis Game : assemblage haute précision et redessin complet à la main (Profession Médias).",
      context: "Édition · Profession Médias", role: "Conception et mise en page ; assemblage haute précision et redessin complet à la main",
      deliverables: "Calendrier mural, carte illustrée grand format",
      items: [
        img("calendrier-becheau", "couverture", "Calendrier mural Bécheau – couverture"),
        img("calendrier-becheau", "page-2", "Calendrier mural Bécheau – planche 1"),,
        img("calendrier-becheau", "page-3", "Calendrier mural Bécheau – planche 2"),,
        img("calendrier-becheau", "page-4", "Calendrier mural Bécheau – planche 3"),,
        img("calendrier-becheau", "page-5", "Calendrier mural Bécheau – planche 4"),,
        img("calendrier-becheau", "page-6", "Calendrier mural Bécheau – planche 5"),,
        img("calendrier-becheau", "page-7", "Calendrier mural Bécheau – planche 6"),,
        img("calendrier-becheau", "page-8", "Calendrier mural Bécheau – planche 7"),,
        img("calendrier-becheau", "page-9", "Calendrier mural Bécheau – planche 8"),,
        img("calendrier-becheau", "page-10", "Calendrier mural Bécheau – planche 9"),,
        img("calendrier-becheau", "page-11", "Calendrier mural Bécheau – planche 10"),,
        img("calendrier-becheau", "page-12", "Calendrier mural Bécheau – planche 11"),,
        img("calendrier-becheau", "page-13", "Calendrier mural Bécheau – planche 12"),
        img("calendrier-becheau", "dos", "Calendrier mural Bécheau – dos"),
        img("calendrier-becheau", "mockup", "Calendrier – mise en situation"),
        img("avolca-curtis-game", "carte-illustree", "Carte illustrée grand format de Saint-Viance – Avolca Curtis Game"),
        img("avolca-curtis-game", "mise-en-situation", "Mise en situation de la carte illustrée")
      ]
    }
  ];

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  function countLabel(p) {
    var vids = p.items.filter(function (it) { return it.type === "video"; }).length;
    var imgs = p.items.length - vids;
    if (p.countKind === "pages") return imgs + " pages";
    if (vids) return imgs + " visuels + " + vids + " vidéos";
    return imgs + " visuel" + (imgs > 1 ? "s" : "");
  }

  /* ---------- grille ---------- */
  var grid = $("#grid");
  PROJECTS.forEach(function (p, i) {
    var cover = p.cover ? { thumb: p.cover, caption: p.title } : p.items[0];
    var card = document.createElement("article");
    card.className = "card reveal";
    card.dataset.cat = p.cat;
    card.innerHTML =
      '<button class="card-btn" type="button" aria-label="Ouvrir le projet : ' + esc(p.title) + '">' +
        '<span class="card-media"><img src="' + cover.thumb + '" alt="' + esc(cover.caption) + '" loading="lazy" decoding="async">' +
        '<span class="card-open">Voir le projet</span></span>' +
        '<span class="card-body">' +
          '<span class="card-meta"><span class="pill">' + esc(CATS[p.cat]) + '</span><span class="count">' + esc(countLabel(p)) + '</span></span>' +
          '<span class="card-title">' + esc(p.title) + '</span>' +
          '<span class="card-caption">' + esc(p.caption) + '</span>' +
        '</span>' +
      '</button>';
    card.querySelector(".card-btn").addEventListener("click", function () { openLightbox(i, 0); });
    grid.appendChild(card);
  });

  /* ---------- filtres ---------- */
  var filters = $("#filters");
  var filterDefs = [["all", "Tous"]].concat(Object.keys(CATS).map(function (k) { return [k, CATS[k]]; }));
  filterDefs.forEach(function (f, idx) {
    var n = f[0] === "all" ? PROJECTS.length : PROJECTS.filter(function (p) { return p.cat === f[0]; }).length;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "filter" + (idx === 0 ? " is-active" : "");
    b.dataset.filter = f[0];
    b.setAttribute("aria-pressed", idx === 0 ? "true" : "false");
    b.innerHTML = esc(f[1]) + ' <span class="filter-n">' + n + "</span>";
    b.addEventListener("click", function () {
      $$(".filter", filters).forEach(function (x) { x.classList.remove("is-active"); x.setAttribute("aria-pressed", "false"); });
      b.classList.add("is-active"); b.setAttribute("aria-pressed", "true");
      $$(".card", grid).forEach(function (c) { c.hidden = !(f[0] === "all" || c.dataset.cat === f[0]); });
    });
    filters.appendChild(b);
  });

  /* ---------- lightbox ---------- */
  var lb = $("#lightbox");
  var stage = $("#lb-stage");
  var strip = $("#lb-strip");
  var cur = { p: 0, i: 0 };
  var lastFocus = null;

  function currentProject() { return PROJECTS[cur.p]; }

  function renderStrip() {
    var p = currentProject();
    strip.innerHTML = "";
    p.items.forEach(function (it, idx) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "lb-thumb" + (it.type === "video" ? " is-video" : "") + (idx === cur.i ? " is-active" : "");
      b.setAttribute("aria-label", (it.type === "video" ? "Vidéo : " : "Visuel : ") + it.caption);
      b.innerHTML = '<img src="' + it.thumb + '" alt="" loading="lazy" decoding="async">' + (it.type === "video" ? '<span class="play-badge" aria-hidden="true">▶</span>' : "");
      b.addEventListener("click", function () { show(idx); });
      strip.appendChild(b);
    });
  }

  function show(idx) {
    var p = currentProject();
    cur.i = (idx + p.items.length) % p.items.length;
    var it = p.items[cur.i];
    var oldVideo = stage.querySelector("video");
    if (oldVideo) { oldVideo.pause(); }
    stage.classList.remove("is-zoomed");
    if (it.type === "video") {
      stage.innerHTML = '<video controls playsinline preload="metadata" poster="' + it.poster + '" aria-label="' + esc(it.caption) + '"><source src="' + it.src + '" type="video/mp4"></video>';
      $("#lb-zoom").hidden = true;
    } else {
      stage.innerHTML = '<img src="' + it.src + '" alt="' + esc(it.caption) + '" decoding="async">';
      $("#lb-zoom").hidden = false;
    }
    $("#lb-caption").textContent = it.caption;
    $("#lb-counter").textContent = (cur.i + 1) + " / " + p.items.length;
    $$(".lb-thumb", strip).forEach(function (t, k) { t.classList.toggle("is-active", k === cur.i); });
    var active = strip.children[cur.i];
    if (active && active.scrollIntoView) active.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    // préchargement des visuels voisins
    [cur.i + 1, cur.i - 1].forEach(function (k) {
      var n = p.items[(k + p.items.length) % p.items.length];
      if (n && n.type === "image") { var im = new Image(); im.src = n.src; }
    });
  }

  function openLightbox(pi, ii) {
    lastFocus = document.activeElement;
    cur.p = pi;
    var p = currentProject();
    $("#lb-kicker").textContent = CATS[p.cat];
    $("#lb-title").textContent = p.title;
    $("#lb-desc").textContent = p.caption;
    $("#lb-context").textContent = p.context;
    $("#lb-role").textContent = p.role;
    $("#lb-deliverables").textContent = p.deliverables;
    lb.hidden = false;
    document.body.classList.add("no-scroll");
    renderStrip();
    show(ii || 0);
    $("#lb-close").focus();
  }

  function closeLightbox() {
    var v = stage.querySelector("video");
    if (v) v.pause();
    stage.innerHTML = "";
    lb.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $("#lb-close").addEventListener("click", closeLightbox);
  $("#lb-prev").addEventListener("click", function () { show(cur.i - 1); });
  $("#lb-next").addEventListener("click", function () { show(cur.i + 1); });
  $("#lb-zoom").addEventListener("click", function () {
    var im = stage.querySelector("img");
    if (!im) return;
    stage.classList.toggle("is-zoomed");
  });
  stage.addEventListener("click", function (e) {
    if (e.target.tagName === "IMG") stage.classList.toggle("is-zoomed");
  });
  $("#lb-full").addEventListener("click", function () {
    var el = stage.querySelector("video") || stage.querySelector("img");
    if (!el) return;
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitEnterFullscreen) el.webkitEnterFullscreen();
  });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });

  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") { if (!document.fullscreenElement) closeLightbox(); }
    else if (e.key === "ArrowRight") { show(cur.i + 1); }
    else if (e.key === "ArrowLeft") { show(cur.i - 1); }
    else if (e.key === "Tab") {
      var f = $$("button, video, a[href]", lb).filter(function (x) { return !x.hidden && x.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // balayage tactile
  var tx = null;
  stage.addEventListener("touchstart", function (e) { tx = e.changedTouches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50 && !stage.classList.contains("is-zoomed")) show(cur.i + (dx < 0 ? 1 : -1));
    tx = null;
  }, { passive: true });

  /* ---------- navigation mobile ---------- */
  var navToggle = $("#nav-toggle");
  var nav = $("#nav");
  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("is-open"); navToggle.setAttribute("aria-expanded", "false"); }); });

  /* ---------- apparition au défilement ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }

  $("#year").textContent = new Date().getFullYear();
})();
