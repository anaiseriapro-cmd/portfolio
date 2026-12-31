/* Portfolio Anaïs Da Silva Amaral – données des projets + interactions + feuilleteur */
(function () {
  "use strict";

  var CATS = {
    identite: "Identité visuelle",
    edition: "Édition & catalogues",
    signaletique: "Signalétique & grand format",
    print: "Print & communication"
  };

  function img(dir, name, caption) {
    var bust = "";
    if ((dir === "catalogues-resiac" && (name === "quatre-pages-destockage" || name === "le-sourire-de-marie")) ||
        (dir === "vehicules-lapierre" && name === "maquette-2") ||
        (dir === "carterie-petits-imprimes" && (name === "carterie" || name === "livrets-broches"))) {
      bust = "?v=20261228-5";
    }
    return { type: "image", src: "assets/img/" + dir + "/" + name + ".jpg" + bust, thumb: "assets/img/" + dir + "/" + name + "-thumb.jpg" + bust, preview: "assets/img/gallery-previews/" + dir + "/" + name + ".jpg?v=20261230-5", caption: caption };
  }
  function vid(name, caption) {
    return { type: "video", src: "assets/video/" + name + ".mp4", poster: "assets/video/" + name + "-poster.jpg", thumb: "assets/video/" + name + "-poster.jpg", preview: "assets/img/gallery-previews/video/" + name + ".jpg?v=20261230-5", caption: caption };
  }
  function pad2(n) { return n < 10 ? "0" + n : "" + n; }
  function flipPages(base, count, hd) {
    var arr = [];
    for (var i = 1; i <= count; i++) arr.push(base + "/p-" + pad2(i) + (hd ? ".webp?v=20261230-2" : ".jpg"));
    return arr;
  }

  var PROJECTS = [
    {
      id: "ns-chiro", cat: "identite", title: "Identité visuelle",
      cover: "assets/img/ns-chiro/identite-ns-chiro-montage-thumb.jpg?v=20261227-1",
      caption: "Création du logo, de la carte de visite, du dépliant 20 × 20 cm et de la vitrophanie d'un cabinet de chiropraxie.",
      context: "Éditions Résiac", role: "Conception graphique, déclinaisons et préparation des fichiers d'impression",
      deliverables: "Logo, carte de visite, dépliant 20 × 20 cm, vitrophanie de devanture",
      items: [
        img("ns-chiro", "logo", "Logo NS Chiro et déclinaisons de couleurs"),
        img("ns-chiro", "carte-recto", "Carte de visite – recto"),
        img("ns-chiro", "carte-verso", "Carte de visite – verso"),
        img("ns-chiro", "carte-mockup", "Mise en situation de la carte de visite"),
        img("ns-chiro", "depliant-exterieur", "Dépliant 20 × 20 cm – face extérieure"),
        img("ns-chiro", "depliant-interieur", "Dépliant 20 × 20 cm – face intérieure"),
        img("ns-chiro", "depliant-mockup", "Dépliant 20 × 20 cm – mise en situation"),
        img("ns-chiro", "vitrophanie-simulation", "Simulation de la vitrophanie sur la devanture"),
        img("ns-chiro", "vitrophanie-posee", "Vitrophanie posée – vue rapprochée"),
        img("ns-chiro", "vitrophanie-facade", "Vitrophanie posée – vue de la façade")
      ]
    },
    {
      id: "livres-resiac", cat: "edition", title: "Édition – Livres & feuilletage",
      caption: "Création de couvertures et mise en page intérieure d'ouvrages. Chaque ouvrage filmé est suivi de sa vidéo de feuilletage page après page.",
      context: "Éditions Résiac", role: "Création de couvertures, mise en page intérieure, suivi de fabrication",
      deliverables: "Couvertures, mises en situation, 6 vidéos de feuilletage",
      cover: "assets/img/livres-resiac/trio-livres-resiac-thumb.jpg?v=20261227-1",
      countLabel: "12 ouvrages · 6 vidéos",
      items: [
        img("livres-resiac", "mockup-kerizinen", "Kérizinen – couverture"),
        vid("kerizinen", "Feuilletage – Kérizinen"),
        img("livres-resiac", "mockup-manuel-survie", "Manuel de survie de la fin des temps – couverture"),
        vid("manuel-de-survie", "Feuilletage – Manuel de survie de la fin des temps"),
        img("livres-resiac", "mockup-pas-a-pas", "Pas à pas avec l'Évangile de Saint Jean – couverture"),
        vid("pas-a-pas", "Feuilletage – Pas à pas avec l'Évangile de Saint Jean"),
        img("livres-resiac", "mockup-remedes", "Remèdes de Marie-Julie Jahenny – couverture"),
        vid("remedes", "Feuilletage – Remèdes de Marie-Julie Jahenny"),
        img("livres-resiac", "mockup-tu-m-as-conduite", "Tu m'as conduite vers la Vie – couverture"),
        vid("camille-plume", "Feuilletage – Tu m'as conduite vers la Vie (Camille Plume)"),
        img("livres-resiac", "mockup-venue-seigneur", "La Seconde Venue du Seigneur – couverture"),
        vid("jean-de-roquefort", "Feuilletage – La Seconde Venue du Seigneur (Jean de Roquefort)"),
        img("livres-resiac", "mockup-dozule", "Dozulé – La Croix glorieuse"),
        img("livres-resiac", "mockup-tilly", "Les Apparitions mariales de Tilly-sur-Seulles"),
        img("livres-resiac", "mockup-livre-prieres", "Livre de prières pour l'Alliance des Cœurs Unis"),
        img("livres-resiac", "mockup-celui-que-tu-aimes", "Seigneur, celui que tu aimes est malade"),
        img("livres-resiac", "couverture-amour-haine", "L'Amour contre la haine – Tome 6"),
        img("livres-resiac", "couverture-saint-joseph", "Saint Joseph et la bonne mort")
      ]
    },
    {
      id: "catalogues-resiac", cat: "edition", title: "Catalogues & 4 pages commerciaux",
      caption: "Mise en page de catalogues produits saisonniers et mensuels, du mensuel « Le Sourire de Marie » et de deux 4 pages déstockage (feuilleteur numérique interactif inclus).",
      context: "Éditions Résiac", role: "Mise en page PAO, photogravure, imposition, préparation prépresse et BAT",
      deliverables: "5 catalogues complets (feuilleteur interactif), mensuel « Le Sourire de Marie », 2 dépliants 4 pages (feuilleteur interactif)",
      cover: "assets/img/catalogues-resiac/eventail-catalogues-blanc-thumb.jpg?v=20261227-3",
      defaultMode: "flipbook",
      countLabel: "5 catalogues, 2 dépliants, mensuel · feuilleteur",
      flipbooks: [
        { id: "bibles-missels", title: "Bibles & Missels", pages: flipPages("assets/img/catalogues-resiac/flip/bibles-missels", 32, true) },
        { id: "sante", title: "Catalogue Santé", pages: flipPages("assets/img/catalogues-resiac/flip/sante", 32, true) },
        { id: "selection-janvier", title: "Sélection mensuelle", pages: flipPages("assets/img/catalogues-resiac/flip/selection-janvier", 13, true) },
        { id: "articles-piete", title: "Articles de piété", pages: flipPages("assets/img/catalogues-resiac/flip/articles-piete", 64, true) },
        { id: "livres-resiac", title: "Catalogue Livres Résiac", pages: flipPages("assets/img/catalogues-resiac/flip/livres-resiac", 56, true) },
        { id: "destockage-piete", title: "Déstockage Articles de piété 2020", pages: flipPages("assets/img/catalogues-resiac/flip/destockage-piete", 4, true).map(function (src) { return src.split("?")[0] + "?v=20261230-5"; }) },
        { id: "destockage-bibles", title: "Déstockage Bibles et Missels 2020", pages: flipPages("assets/img/catalogues-resiac/flip/destockage-bibles", 2, true).map(function (src) { return src.split("?")[0] + "?v=20261230-5"; }) }
      ],
      items: [
        img("catalogues-resiac", "bibles-missels-couverture", "Catalogue Bibles & Missels – couverture"),
        img("catalogues-resiac", "bibles-missels-pages-2-3", "Catalogue Bibles & Missels – double page 2–3"),
        img("catalogues-resiac", "bibles-missels-pages-4-5", "Catalogue Bibles & Missels – double page 4–5"),
        img("catalogues-resiac", "sante-couverture", "Catalogue Santé – couverture"),
        img("catalogues-resiac", "sante-pages-2-3", "Catalogue Santé – double page 2–3"),
        img("catalogues-resiac", "sante-pages-4-5", "Catalogue Santé – double page 4–5"),
        img("catalogues-resiac", "selection-janvier-couverture", "Sélection mensuelle – couverture"),
        img("catalogues-resiac", "selection-janvier-pages-2-3", "Sélection mensuelle – double page 2–3"),
        img("catalogues-resiac", "selection-janvier-pages-4-5", "Sélection mensuelle – double page 4–5"),
        img("catalogues-resiac", "articles-piete-couverture", "Catalogue Articles de piété – couverture"),
        img("catalogues-resiac", "articles-piete-pages-2-3", "Catalogue Articles de piété – double page 2–3"),
        img("catalogues-resiac", "articles-piete-pages-4-5", "Catalogue Articles de piété – double page 4–5"),
        img("catalogues-resiac", "livres-resiac-couverture", "Catalogue Livres Résiac – couverture"),
        img("catalogues-resiac", "livres-resiac-pages-2-3", "Catalogue Livres Résiac – double page 2–3"),
        img("catalogues-resiac", "livres-resiac-pages-4-5", "Catalogue Livres Résiac – double page 4–5"),
        img("catalogues-resiac", "le-sourire-de-marie", "Mensuel « Le Sourire de Marie » – exemplaires imprimés"),
        img("catalogues-resiac", "quatre-pages-destockage", "4 pages Déstockage & opérations commerciales – exemplaires imprimés"),
        img("catalogues-resiac", "destockage-piete-couverture", "Déstockage Articles de piété 2020 – couverture"),
        img("catalogues-resiac", "destockage-piete-page-2", "Déstockage Articles de piété 2020 – page 2"),
        img("catalogues-resiac", "destockage-piete-page-3", "Déstockage Articles de piété 2020 – page 3"),
        img("catalogues-resiac", "destockage-piete-page-4", "Déstockage Articles de piété 2020 – page 4 – bon de commande"),
        img("catalogues-resiac", "destockage-bibles-couverture", "Déstockage Bibles et Missels 2020 – couverture"),
        img("catalogues-resiac", "destockage-bibles-page-2", "Déstockage Bibles et Missels 2020 – verso et bon de commande")
      ]
    },
    {
      id: "lactalis", cat: "signaletique", title: "Signalétique industrielle – Lactalis",
      caption: "Conception d'une gamme de panneaux de signalétique pour un site industriel, de l'entrée du site à la sortie, avec photos des panneaux installés.",
      context: "Stage en imprimerie – DDP Imprimerie", role: "Conception graphique et préparation impression grand format",
      deliverables: "Gamme complète de panneaux directionnels, sécurité et accueil",
      items: [
        img("lactalis", "entree-site", "Panneau d'entrée du site – consignes et accueil"),
        img("lactalis", "photo-site-1", "Panneau directionnel installé sur le site"),
        img("lactalis", "photo-site-2", "Panneau d'accueil installé sur le site"),
        img("lactalis", "accueil", "Panneau Accueil"),
        img("lactalis", "accueil-chargement", "Panneau Accueil & chargement"),
        img("lactalis", "accueil-slm-chauffeurs", "Panneau Accueil chauffeurs"),
        img("lactalis", "direction-chauffeurs", "Panneau directionnel chauffeurs"),
        img("lactalis", "chauffeurs-divers", "Panneaux de circulation chauffeurs"),
        img("lactalis", "entree-visiteurs", "Panneau Entrée visiteurs"),
        img("lactalis", "parking-visiteurs", "Panneau Parking visiteurs"),
        img("lactalis", "magasin-pieces-detachees", "Panneau Magasin pièces détachées"),
        img("lactalis", "salle-de-pause-chauffeurs", "Panneau Salle de pause chauffeurs"),
        img("lactalis", "sortie-site", "Panneau de sortie du site")
      ]
    },
    {
      id: "signaletique-enseignes", cat: "signaletique", title: "Signalétique, enseignes & panneaux",
      caption: "Panneaux grand format de la Braderie de Mayenne, panneau tarifs « La Pizza », enseigne Marilou, salon « Nouveau Regard » et carte illustrée Avolca Curtis Game.",
      context: "DDP Imprimerie · commerces de proximité · Profession Médias", role: "Conception graphique, mise en page, préparation impression traceur et découpe",
      deliverables: "Panneaux grand format, enseignes, panneaux tarifs, carte illustrée extérieure",
      cover: "assets/img/braderie-mayenne/pose-ville-2-thumb.jpg",
      items: [
        img("braderie-mayenne", "affiche", "Affiche / panneau de la Braderie de Mayenne"),
        img("braderie-mayenne", "impression-traceur", "Impression grand format sur traceur, en atelier"),
        img("braderie-mayenne", "panneau-imprime", "Panneau grand format imprimé"),
        img("braderie-mayenne", "pose-ville-1", "Panneau posé en ville"),
        img("braderie-mayenne", "pose-ville-2", "Signalétique de la braderie installée dans la rue"),
        img("la-pizza", "panneau-tarifs", "Panneau tarifs « La Pizza »"),
        img("la-pizza", "mockup", "Panneau « La Pizza » – mise en situation"),
        img("enseigne-marilou", "proposition-1", "Enseigne Marilou – proposition 1"),
        img("enseigne-marilou", "proposition-2", "Enseigne Marilou – proposition 2"),
        img("enseigne-marilou", "proposition-3", "Enseigne Marilou – proposition 3"),
        img("enseigne-marilou", "proposition-4", "Enseigne Marilou – proposition 4"),
        img("enseigne-marilou", "mockup-devanture", "Simulation de l'enseigne sur la devanture"),
        img("nouveau-regard", "panneau-tarifs", "Panneau tarifs du salon de coiffure « Nouveau Regard »"),
        img("nouveau-regard", "mockup", "Mise en situation du panneau tarifs"),
        img("avolca-curtis-game", "carte-illustree", "Carte illustrée grand format – Avolca Curtis Game"),
        img("avolca-curtis-game", "mise-en-situation", "Carte illustrée Avolca Curtis Game – panneau extérieur")
      ]
    },
    {
      id: "la-populaire", cat: "print", title: "Événement « La Populaire » – Le Son de Vie",
      caption: "Affiche et dépliant pour l'événement « La Populaire » : recherches graphiques, illustrations et supports imprimés.",
      context: "Projet de communication – Le Son de Vie", role: "Conception graphique, illustration et mise en page",
      deliverables: "Affiche, dépliant, maquettes de recherche",
      items: [
        img("la-populaire", "affiche", "Affiche de l'événement « La Populaire »"),
        img("la-populaire", "affiche-mockup", "Affiche – mise en situation"),
        img("la-populaire", "depliant-1", "Dépliant – face 1"),
        img("la-populaire", "depliant-2", "Dépliant – face 2"),
        img("la-populaire", "depliant-mockup", "Dépliant – mise en situation"),
        img("la-populaire", "photo-affichage", "Affiche posée en vitrine"),
        img("la-populaire", "photo-kiosque", "Affichage sur le terrain"),
        img("la-populaire", "maquette-1", "Maquette de recherche – proposition 1"),
        img("la-populaire", "maquette-2", "Maquette de recherche – proposition 2"),
        img("la-populaire", "maquette-3", "Maquette de recherche – proposition 3"),
        img("la-populaire", "illustration-coureur", "Illustration vectorielle réalisée pour l'affiche")
      ]
    },
    {
      id: "planete-wok", cat: "print", title: "Carte de restaurant – Planète Wok",
      cover: "assets/img/planete-wok/spread-4-5-thumb.jpg?v=20261227-1",
      caption: "Mise en page complète d'une carte de restaurant 8 pages (couverture, doubles pages intérieures en vis-à-vis et 4e de couverture), consultable en feuilleteur interactif.",
      context: "Support de communication restaurant", role: "Mise en page, hiérarchie typographique et préparation impression",
      deliverables: "Carte 8 pages (doubles pages ouvertes + feuilleteur)",
      countLabel: "8 pages · feuilleteur",
      defaultMode: "flipbook",
      flipbooks: [
        { id: "planete-wok", title: "Carte Planète Wok", pages: flipPages("assets/img/planete-wok/flip", 8) }
      ],
      items: [
        img("planete-wok", "page-1", "Couverture – page 1"),
        img("planete-wok", "spread-2-3", "Double page intérieure – pages 2–3"),
        img("planete-wok", "spread-4-5", "Double page intérieure – pages 4–5"),
        img("planete-wok", "spread-6-7", "Double page intérieure – pages 6–7"),
        img("planete-wok", "page-8", "4e de couverture – page 8")
      ]
    },
    {
      id: "plan-evacuation", cat: "signaletique", title: "Plan d'évacuation & sécurité",
      caption: "Création de plans d'évacuation normalisés avec pictogrammes, consignes de sécurité et photographies après installation.",
      context: "Hygiène, sécurité et environnement", role: "Dessin vectoriel, mise aux normes et préparation impression",
      deliverables: "Plans d'évacuation, simulations et pose sur site",
      items: [
        img("plan-evacuation", "plan-1", "Plan d'évacuation – version 1"),
        img("plan-evacuation", "plan-2", "Plan d'évacuation – version 2"),
        img("plan-evacuation", "simulation", "Simulation sur site – accueil"),
        img("plan-evacuation", "simulation-arriere", "Simulation sur site – zone arrière"),
        img("plan-evacuation", "photo-installation", "Plan installé dans les locaux")
      ]
    },
    {
      id: "flyers-depliants", cat: "print", title: "Flyers, dépliants & documents commerciaux",
      caption: "Flyer Structure Métal, flyer de la Ferme Saint-Amand et dépliant promotionnel vente directe pour un producteur agricole (stage DDP), ainsi que la grille tarifaire et les contrats de location du camping Le Moulin de Paulhiac (stage Bataillon & Bataillon).",
      context: "Supports promotionnels · stages DDP Imprimerie et Bataillon & Bataillon", role: "Conception, mise en page et préparation à l'impression",
      deliverables: "Flyers recto verso, dépliant promotionnel, grille tarifaire, contrats de location",
      cover: "assets/img/structure-metal/flyer-recto-thumb.jpg",
      items: [
        img("structure-metal", "flyer-recto", "Flyer Structure Métal – recto"),
        img("structure-metal", "flyer-verso", "Flyer Structure Métal – verso"),
        img("structure-metal", "flyer-mockup", "Flyer Structure Métal – mise en situation"),
        img("flyers-depliants", "saint-amand-mockup", "Flyer Ferme Saint-Amand – viande en direct du producteur"),
        img("depliant-agricole", "depliant-face-1", "Dépliant vente directe agricole – face 1"),
        img("depliant-agricole", "depliant-face-2", "Dépliant vente directe agricole – face 2"),
        img("depliant-agricole", "mockup", "Dépliant vente directe agricole – mise en situation"),
        img("flyers-depliants", "paulhiac-grille-tarifaire-recto", "Grille tarifaire – Le Moulin de Paulhiac (recto)"),
        img("flyers-depliants", "paulhiac-grille-tarifaire-verso", "Grille tarifaire – Le Moulin de Paulhiac (verso)"),
        img("flyers-depliants", "paulhiac-contrat-hebergement-recto", "Contrat de location hébergement touristique – Le Moulin de Paulhiac (recto)"),
        img("flyers-depliants", "paulhiac-contrat-hebergement-verso", "Contrat de location hébergement touristique – Le Moulin de Paulhiac (verso)"),
        img("flyers-depliants", "paulhiac-contrat-emplacement-recto", "Contrat de location emplacement – Le Moulin de Paulhiac (recto)"),
        img("flyers-depliants", "paulhiac-contrat-emplacement-verso", "Contrat de location emplacement – Le Moulin de Paulhiac (verso)")
      ]
    },
    {
      id: "vehicules-lapierre", cat: "signaletique", title: "Marquage de véhicules utilitaires",
      caption: "Habillage graphique et déclinaisons de marquage adhésif pour une flotte d'utilitaires de menuiserie.",
      context: "Covering et marquage grand format", role: "Création des maquettes à l'échelle et déclinaisons",
      deliverables: "Maquettes utilitaires et planche de déclinaisons",
      items: [
        img("vehicules-lapierre", "maquette-1", "Maquette – utilitaire vert"),
        img("vehicules-lapierre", "maquette-2", "Maquette – utilitaire bleu"),
        img("vehicules-lapierre", "declinaisons", "Planche de déclinaisons multi-modèles")
      ]
    },
    {
      id: "carterie-petits-imprimes", cat: "print", title: "Carterie & petits imprimés",
      caption: "Sélection de réalisations imprimées : cartes de visite, calendriers, dépliants, enveloppes et livrets brochés en impression numérique.",
      context: "Imprimerie", role: "Conception, mise en page, imposition, impression numérique Ricoh et façonnage",
      deliverables: "Carterie variée et livrets brochés",
      items: [
        img("carterie-petits-imprimes", "carterie", "Carterie et petits imprimés – cartes de visite, calendriers, dépliants et enveloppes"),
        img("carterie-petits-imprimes", "livrets-broches", "Livrets brochés – impression numérique (presse Ricoh) et façonnage")
      ]
    },
    {
      id: "calendrier-becheau", cat: "print", title: "Calendrier mural",
      caption: "Mise en page d'un calendrier mural complet (couverture, 12 mois et dos) consacré aux montgolfières en Périgord-Dordogne.",
      context: "Édition · Imprimerie", role: "Mise en page, traitement photographique et préparation à l'impression",
      deliverables: "Calendrier mural 14 pages (couverture, 12 mois et dos)",
      cover: "assets/img/calendrier-becheau/couverture-thumb.jpg",
      items: [
        img("calendrier-becheau", "couverture", "Calendrier Bécheau – couverture"),
        img("calendrier-becheau", "mockup", "Calendrier mural Bécheau – mise en situation"),
        img("calendrier-becheau", "page-2", "Calendrier Bécheau – page 2"),
        img("calendrier-becheau", "page-3", "Calendrier Bécheau – page 3"),
        img("calendrier-becheau", "page-4", "Calendrier Bécheau – page 4"),
        img("calendrier-becheau", "page-5", "Calendrier Bécheau – page 5"),
        img("calendrier-becheau", "page-6", "Calendrier Bécheau – page 6"),
        img("calendrier-becheau", "page-7", "Calendrier Bécheau – page 7"),
        img("calendrier-becheau", "page-8", "Calendrier Bécheau – page 8"),
        img("calendrier-becheau", "page-9", "Calendrier Bécheau – page 9"),
        img("calendrier-becheau", "page-10", "Calendrier Bécheau – page 10"),
        img("calendrier-becheau", "page-11", "Calendrier Bécheau – page 11"),
        img("calendrier-becheau", "page-12", "Calendrier Bécheau – page 12"),
        img("calendrier-becheau", "page-13", "Calendrier Bécheau – page 13"),
        img("calendrier-becheau", "dos", "Calendrier Bécheau – dos")
      ]
    }
  ];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* Typographie visible : les données restent en texte brut pour les attributs accessibles. */
  function rich(s) {
    var text = String(s == null ? "" : s).replace(/(^|\s)& +(?=\S)/g, "$1&\u00a0");
    var re = /([0-9]+)(er|ère|ères|ère|re|ème|èmes|es|e)(?![A-Za-zÀ-ÖØ-öø-ÿ0-9])|([\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+)/gu;
    var out = "", last = 0, m;
    while ((m = re.exec(text)) !== null) {
      out += esc(text.slice(last, m.index));
      if (m[1]) out += '<span class="nowrap">' + esc(m[1]) + '<sup class="ordinal">' + esc(m[2]) + '</sup></span>';
      else out += '<span class="nowrap">' + esc(m[0]) + '</span>';
      last = m.index + m[0].length;
    }
    return paren(out + esc(text.slice(last)));
  }
  /* Texte entre parenthèses en italique, parenthèses comprises (hors balises). */
  function paren(html) {
    var r = "", open = false, inTag = false;
    for (var i = 0; i < html.length; i++) {
      var c = html[i];
      if (c === "<") inTag = true;
      if (!inTag && c === "(" && !open) { r += '<span class="paren">('; open = true; continue; }
      if (!inTag && c === ")" && open) { r += ')</span>'; open = false; continue; }
      if (c === ">") inTag = false;
      r += c;
    }
    return open ? r + "</span>" : r;
  }
  function setRich(el, s) { el.innerHTML = rich(s); }

  /* ---------- grille & filtres ---------- */
  var grid = $("#grid");
  var filters = $("#filters");
  var catOrder = ["all", "identite", "edition", "signaletique", "print"];
  var catLabels = { all: "Tous", identite: CATS.identite, edition: CATS.edition, signaletique: CATS.signaletique, print: CATS.print };

  if (grid && filters) catOrder.forEach(function (key) {
    var count = key === "all" ? PROJECTS.length : PROJECTS.filter(function (p) { return p.cat === key; }).length;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "filter" + (key === "all" ? " is-active" : "");
    b.dataset.cat = key;
    b.innerHTML = esc(catLabels[key]) + ' <span class="filter-n">' + count + "</span>";
    b.addEventListener("click", function () {
      $$(".filter", filters).forEach(function (x) { x.classList.toggle("is-active", x === b); });
      $$(".card", document.getElementById("imposition")).forEach(function (card) {
        card.hidden = key !== "all" && card.dataset.cat !== key;
      });
      distributeSheets();
      layoutImpo();
    });
    filters.appendChild(b);
  });

  if (grid) PROJECTS.forEach(function (p, i) {
    var card = document.createElement("article");
    card.className = "card reveal";
    card.dataset.project = p.id;
    card.dataset.cat = p.cat;
    var cover = p.cover || p.items[0].thumb;
    var nImgs = p.items.filter(function (x) { return x.type === "image"; }).length;
    var nVids = p.items.filter(function (x) { return x.type === "video"; }).length;
    var countLabel = p.countLabel || (nImgs + " visuel" + (nImgs > 1 ? "s" : "") + (nVids ? " · " + nVids + " vidéo" + (nVids > 1 ? "s" : "") : ""));
    var openLabel = p.flipbooks ? "Ouvrir & feuilleter" : "Voir la galerie";
    card.innerHTML =
      '<button type="button" class="card-btn" aria-label="Ouvrir le projet ' + esc(p.title) + '">' +
        '<span class="card-media">' +
          '<img src="' + esc(cover) + '" alt="' + esc(p.title) + '" loading="lazy" decoding="async">' +
          '<span class="card-open">' + openLabel + "</span>" +
        "</span>" +
        '<span class="card-folio" aria-hidden="true">' + pad2(i + 1) + "</span>" +
        '<span class="card-body">' +
          '<span class="card-meta"><span class="pill">' + rich(CATS[p.cat]) + '</span><span class="count">' + rich(countLabel) + "</span></span>" +
          '<span class="card-title">' + rich(p.title) + "</span>" +
          '<span class="card-caption">' + rich(p.caption) + "</span>" +
        "</span>" +
      "</button>";
    card.querySelector(".card-btn").addEventListener("click", function () { openLightbox(i, 0); });
    grid.appendChild(card);
  });


  /* Carte 09 : « & documents commerciaux » reste groupé quand la carte le permet.
     Sur les cartes très étroites, seul « & documents » reste lié pour éviter un débordement. */
  (function () {
    var title = document.querySelector('#portfolio .card[data-project="flyers-depliants"] .card-title');
    if (!title) return;
    var original = title.innerHTML;
    function fit() {
      title.style.fontSize = "";
      title.innerHTML = original;
      var available = title.clientWidth;
      if (!available || title.scrollWidth <= available) return;
      var size = parseFloat(getComputedStyle(title).fontSize);
      var fitted = Math.floor(size * (available - 2) / title.scrollWidth * 10) / 10;
      if (fitted >= 16) {
        title.style.fontSize = fitted + "px";
      } else {
        var node = title.firstChild;
        if (node && node.nodeType === 3) node.nodeValue = node.nodeValue.replace(/documents\u00a0commerciaux/, "documents commerciaux");
      }
    }
    fit();
    if ("ResizeObserver" in window) {
      var last = -1;
      new ResizeObserver(function () {
        var width = title.clientWidth;
        if (width !== last) { last = width; fit(); }
      }).observe(title);
    } else window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  })();

  /* cartes du portfolio : mention seule sur sa ligne alignée à gauche */
  (function () {
    var metas = $$(".card-meta", grid);
    function align() {
      var states = metas.map(function (meta) {
        var pill = meta.querySelector(".pill"), count = meta.querySelector(".count");
        if (!pill || !count) return false;
        var pr = pill.getBoundingClientRect(), co = count.getBoundingClientRect();
        if (!pr.width && !co.width) return null;
        return co.top >= pr.bottom - 1;
      });
      metas.forEach(function (meta, i) {
        if (states[i] === null) return;
        meta.querySelector(".count").classList.toggle("is-stacked", states[i]);
      });
    }
    align();
    if ("ResizeObserver" in window) {
      var observer = new ResizeObserver(align);
      metas.forEach(function (meta) {
        observer.observe(meta);
        Array.prototype.forEach.call(meta.children, function (child) { observer.observe(child); });
      });
    } else {
      window.addEventListener("resize", align);
      window.addEventListener("load", align);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(align);
    }
  })();

  function layoutImpo() {
    var svg = document.querySelector(".impo-guides");
    if (!svg) return;
    var cards = $$(".card", grid).filter(function (c) { return !c.hidden; });
    var box = grid.getBoundingClientRect();
    var w = Math.max(1, box.width), h = Math.max(1, box.height);
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    svg.setAttribute("width", w);
    svg.setAttribute("height", h);
    var sheet = svg.parentElement.getBoundingClientRect();
    svg.style.left = (box.left - sheet.left) + "px";
    svg.style.top = (box.top - sheet.top) + "px";
    svg.style.width = w + "px";
    svg.style.height = h + "px";
    var items = cards.map(function (c) {
      var r = c.getBoundingClientRect();
      return { l: r.left - box.left, t: r.top - box.top, r: r.right - box.left, b: r.bottom - box.top };
    });
    items.sort(function (a, b) { return a.t - b.t || a.l - b.l; });
    var rows = [];
    items.forEach(function (it) {
      var row = null;
      for (var k = 0; k < rows.length; k++) if (Math.abs(rows[k].t - it.t) < 12) row = rows[k];
      if (!row) { row = { t: it.t, items: [] }; rows.push(row); }
      row.items.push(it);
    });
    rows.forEach(function (row) { row.items.sort(function (a, b) { return a.l - b.l; }); });
    var lines = [];
    var verts = [];
    rows.forEach(function (row) {
      for (var i = 0; i < row.items.length - 1; i++) {
        var a = row.items[i], b = row.items[i + 1];
        var x = (a.r + b.l) / 2;
        var y1 = Math.min(a.t, b.t);
        var y2 = Math.max(a.b, b.b);
        verts.push({ x: x, y1: y1, y2: y2 });
        lines.push('<line x1="' + x.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="rgba(17,19,24,.28)" stroke-width="1" stroke-dasharray="3 4"/>');
      }
    });
    var hors = [];
    for (var ri = 0; ri < rows.length - 1; ri++) {
      var up = rows[ri].items, dn = rows[ri + 1].items;
      var y = (Math.max.apply(null, up.map(function (c) { return c.b; })) + Math.min.apply(null, dn.map(function (c) { return c.t; }))) / 2;
      var segs = [];
      dn.forEach(function (d) {
        var above = up.some(function (u) { return Math.min(u.r, d.r) - Math.max(u.l, d.l) > 8; });
        if (above) segs.push({ x1: d.l, x2: d.r });
      });
      segs.sort(function (a, b) { return a.x1 - b.x1; });
      var merged = [];
      segs.forEach(function (sg) {
        var last = merged[merged.length - 1];
        if (last && sg.x1 - last.x2 < 48) last.x2 = Math.max(last.x2, sg.x2);
        else merged.push({ x1: sg.x1, x2: sg.x2 });
      });
      merged.forEach(function (sg) {
        hors.push({ y: y, x1: sg.x1, x2: sg.x2 });
        lines.push('<line x1="' + sg.x1.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + sg.x2.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="rgba(17,19,24,.28)" stroke-width="1" stroke-dasharray="3 4"/>');
      });
    }
    verts.forEach(function (v) {
      hors.forEach(function (hh) {
        if (v.x < hh.x1 - 2 || v.x > hh.x2 + 2) return;
        if (hh.y < v.y1 - 28 || hh.y > v.y2 + 28) return;
        var g = 3, L = 7;
        var x = v.x, y = hh.y;
        lines.push('<path d="M' + (x - g - L).toFixed(1) + ' ' + y.toFixed(1) + 'H' + (x - g).toFixed(1) + 'M' + (x + g).toFixed(1) + ' ' + y.toFixed(1) + 'H' + (x + g + L).toFixed(1) + 'M' + x.toFixed(1) + ' ' + (y - g - L).toFixed(1) + 'V' + (y - g).toFixed(1) + 'M' + x.toFixed(1) + ' ' + (y + g).toFixed(1) + 'V' + (y + g + L).toFixed(1) + '" fill="none" stroke="rgba(17,19,24,.55)" stroke-width="1"/>');
      });
    });
    svg.innerHTML = lines.join("");
  }
  function distributeSheets() {
    var recto = document.getElementById("grid");
    var verso = document.getElementById("grid-verso");
    var versoUnit = document.querySelector(".impo-verso");
    if (!recto || !verso || !versoUnit) return;
    var cards = $$(".card", document.getElementById("imposition"));
    cards.sort(function (a, b) {
      return Number(a.querySelector(".card-folio").textContent) - Number(b.querySelector(".card-folio").textContent);
    });
    var visible = cards.filter(function (c) { return !c.hidden; });
    visible.forEach(function (card, i) {
      var target = (visible.length > 6 && i >= 6) ? verso : recto;
      if (card.parentElement !== target) target.appendChild(card);
    });
    cards.filter(function (c) { return c.hidden; }).forEach(function (card) {
      if (card.parentElement !== recto) recto.appendChild(card);
    });
    versoUnit.hidden = visible.length <= 6;
    var two = visible.length > 6;
    var rectoTitle = document.querySelector(".impo-recto .impo-title");
    var versoTitle = document.querySelector(".impo-verso .impo-title");
    var rectoGrip = document.querySelector(".impo-recto .impo-grip span");
    var versoGrip = document.querySelector(".impo-verso .impo-grip span");
    if (rectoTitle) rectoTitle.textContent = "1 R";
    if (versoTitle) versoTitle.textContent = "1 V";
    if (rectoGrip) rectoGrip.textContent = "PORTFOLIO_ANAIS_CMJN · 1 R · PRISE DE PINCE 15 MM";
    if (versoGrip) versoGrip.textContent = "PORTFOLIO_ANAIS_CMJN · 1 V · PRISE DE PINCE 15 MM";
  }

  function layoutOne(svg) {
    if (!svg) return;
    var sheet = svg.parentElement;
    var gridEl = sheet.querySelector(".grid");
    var cards = $$(".card", gridEl).filter(function (c) { return !c.hidden; });
    var box = gridEl.getBoundingClientRect();
    var w = Math.max(1, box.width), h = Math.max(1, box.height);
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    svg.setAttribute("width", w);
    svg.setAttribute("height", h);
    var sheetBox = sheet.getBoundingClientRect();
    svg.style.left = (box.left - sheetBox.left) + "px";
    svg.style.top = (box.top - sheetBox.top) + "px";
    svg.style.width = w + "px";
    svg.style.height = h + "px";
    var items = cards.map(function (c) {
      var r = c.getBoundingClientRect();
      return { l: r.left - box.left, t: r.top - box.top, r: r.right - box.left, b: r.bottom - box.top };
    });
    items.sort(function (a, b) { return a.t - b.t || a.l - b.l; });
    var rows = [];
    items.forEach(function (it) {
      var row = null;
      for (var k = 0; k < rows.length; k++) if (Math.abs(rows[k].t - it.t) < 12) row = rows[k];
      if (!row) { row = { t: it.t, items: [] }; rows.push(row); }
      row.items.push(it);
    });
    rows.forEach(function (row) { row.items.sort(function (a, b) { return a.l - b.l; }); });
    var lines = [];
    rows.forEach(function (row) {
      for (var i = 0; i < row.items.length - 1; i++) {
        var a = row.items[i], b = row.items[i + 1];
        var x = (a.r + b.l) / 2;
        var y1 = Math.min(a.t, b.t);
        var y2 = Math.max(a.b, b.b);
        lines.push('<line x1="' + x.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="rgba(17,19,24,.22)" stroke-width="1" stroke-dasharray="2 5"/>');
      }
    });
    if (rows.length > 1) {
      for (var ri = 0; ri < rows.length - 1; ri++) {
        var up = rows[ri].items, dn = rows[ri + 1].items;
        var y = (Math.max.apply(null, up.map(function (c) { return c.b; })) + Math.min.apply(null, dn.map(function (c) { return c.t; }))) / 2;
        var x1 = Math.min.apply(null, up.concat(dn).map(function (c) { return c.l; }));
        var x2 = Math.max.apply(null, up.concat(dn).map(function (c) { return c.r; }));
        lines.push('<line x1="' + x1.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="rgba(17,19,24,.55)" stroke-width="1.15"/>');
        var cols = [];
        up.concat(dn).forEach(function (c) {
          var cx = (c.l + c.r) / 2;
          if (!cols.some(function (v) { return Math.abs(v - cx) < 12; })) cols.push(cx);
        });
        cols.forEach(function (cx) {
          var green = "#2E8B57";
          var bar = 9, stem = 8, gap = 5;
          // ⊥ above fold
          lines.push('<path d="M' + (cx - bar).toFixed(1) + ' ' + (y - gap).toFixed(1) + 'H' + (cx + bar).toFixed(1) + 'M' + cx.toFixed(1) + ' ' + (y - gap - stem).toFixed(1) + 'V' + (y - gap).toFixed(1) + '" fill="none" stroke="' + green + '" stroke-width="1.15"/>');
          // ⊤ below fold
          lines.push('<path d="M' + (cx - bar).toFixed(1) + ' ' + (y + gap).toFixed(1) + 'H' + (cx + bar).toFixed(1) + 'M' + cx.toFixed(1) + ' ' + (y + gap).toFixed(1) + 'V' + (y + gap + stem).toFixed(1) + '" fill="none" stroke="' + green + '" stroke-width="1.15"/>');
        });
      }
    }
    svg.innerHTML = lines.join("");
  }

  function layoutImpo() {
    distributeSheets();
    $$(".impo-guides").forEach(layoutOne);
  }
  layoutImpo();
  if (window.ResizeObserver && document.getElementById("imposition")) new ResizeObserver(function () { layoutImpo(); }).observe(document.getElementById("imposition"));
  window.addEventListener("resize", layoutImpo);
  window.addEventListener("load", layoutImpo);

  /* ---------- lightbox + feuilleteur numérique (flipbook) ---------- */
  var lb = $("#lightbox");
  var stage = $("#lb-stage");
  var strip = $("#lb-strip");
  var booksBar = $("#lb-books");
  var titleEl = $("#lb-title");
  var kickerEl = $("#lb-kicker");
  var capEl = $("#lb-caption");
  var counterEl = $("#lb-counter");
  var descEl = $("#lb-desc");
  var ctxEl = $("#lb-context");
  var roleEl = $("#lb-role");
  var delivEl = $("#lb-deliverables");
  var modeBtn = $("#lb-mode");
  var zoomBtn = $("#lb-zoom");
  var fullBtn = $("#lb-full");
  var closeBtn = $("#lb-close");
  var prevBtn = $("#lb-prev");
  var nextBtn = $("#lb-next");
  var cur = { p: 0, i: 0, mode: "gallery", bookIdx: 0, spreadIdx: 0, opener: null };

  function isMobileSpread() { return window.innerWidth <= 720; }

  function buildSpreads(pages) {
    var spreads = [];
    if (isMobileSpread()) {
      for (var i = 0; i < pages.length; i++) spreads.push([i]);
      return spreads;
    }
    spreads.push([0]); // cover alone
    for (var j = 1; j < pages.length; j += 2) {
      if (j + 1 < pages.length) spreads.push([j, j + 1]);
      else spreads.push([j]); // back cover alone
    }
    return spreads;
  }

  function openLightbox(pIdx, iIdx) {
    cur.opener = document.activeElement;
    cur.p = pIdx;
    cur.i = iIdx || 0;
    cur.bookIdx = 0;
    cur.spreadIdx = 0;
    var p = PROJECTS[pIdx];
    cur.mode = (p.flipbooks && p.defaultMode === "flipbook") ? "flipbook" : "gallery";
    setRich(kickerEl, CATS[p.cat]);
    setRich(titleEl, p.title);
    setRich(descEl, p.caption);
    setRich(ctxEl, p.context);
    setRich(roleEl, p.role);
    setRich(delivEl, p.deliverables);
    modeBtn.hidden = !p.flipbooks;
    updateModeUI();
    lb.hidden = false;
    document.body.classList.add("no-scroll");
    closeBtn.focus();
  }

  function updateModeUI() {
    var p = PROJECTS[cur.p];
    if (cur.mode === "flipbook" && p.flipbooks) {
      modeBtn.textContent = "🖼 Galerie";
      modeBtn.classList.add("is-flip");
      renderBooksBar();
      renderFlipStrip();
      showSpread(cur.spreadIdx, null);
    } else {
      cur.mode = "gallery";
      modeBtn.textContent = "📖 Feuilleteur";
      modeBtn.classList.remove("is-flip");
      booksBar.hidden = true;
      booksBar.innerHTML = "";
      renderGalleryStrip();
      showGalleryItem(cur.i);
    }
  }

  function renderBooksBar() {
    var p = PROJECTS[cur.p];
    booksBar.innerHTML = "";
    if (!p.flipbooks || p.flipbooks.length <= 1) { booksBar.hidden = true; return; }
    booksBar.hidden = false;
    p.flipbooks.forEach(function (bk, idx) {
      var tab = document.createElement("button");
      tab.type = "button";
      tab.role = "tab";
      tab.className = "lb-book-tab" + (idx === cur.bookIdx ? " is-active" : "");
      setRich(tab, bk.title + " (" + bk.pages.length + "\u00a0p.)");
      tab.setAttribute("aria-selected", idx === cur.bookIdx ? "true" : "false");
      tab.addEventListener("click", function () {
        if (cur.bookIdx === idx) return;
        cur.bookIdx = idx;
        cur.spreadIdx = 0;
        renderBooksBar();
        renderFlipStrip();
        showSpread(0, null);
      });
      booksBar.appendChild(tab);
    });
  }

  /* chargement de la visionneuse : image principale prioritaire, puis vignettes et préchargements */
  var viewToken = 0;
  var viewImages = [];
  var galleryThumbObserver = null;
  var galleryThumbsStarted = false;
  var loadedGallery = {};

  function cancelViewLoads() {
    viewToken++;
    viewImages.forEach(function (im) {
      if (im.getAttribute("src") && !im.complete) {
        im.onload = null;
        im.onerror = null;
        im.removeAttribute("src");
      }
    });
    viewImages = [];
  }

  function priorityImage(src) {
    var im = new Image();
    im.loading = "eager";
    im.fetchPriority = "high";
    im.src = src;
    viewImages.push(im);
    return im;
  }

  function activateGalleryThumbs() {
    if (galleryThumbObserver) galleryThumbObserver.disconnect();
    var imgs = $$(".lb-thumb img[data-gallery-src]", strip);
    if (!("IntersectionObserver" in window)) {
      imgs.forEach(function (im) { im.src = im.dataset.gallerySrc; im.removeAttribute("data-gallery-src"); });
      return;
    }
    galleryThumbObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var im = entry.target;
        if (im.dataset.gallerySrc) { im.src = im.dataset.gallerySrc; im.removeAttribute("data-gallery-src"); }
        observer.unobserve(im);
      });
    }, { root: strip, rootMargin: "0px 160px" });
    imgs.forEach(function (im) { galleryThumbObserver.observe(im); });
  }

  var flipThumbObserver = null;
  var flipThumbsPending = false;
  function renderFlipStrip() {
    var bk = PROJECTS[cur.p].flipbooks[cur.bookIdx];
    var spreads = buildSpreads(bk.pages);
    if (flipThumbObserver) { flipThumbObserver.disconnect(); flipThumbObserver = null; }
    flipThumbsPending = false;
    strip.innerHTML = "";
    var hd = PROJECTS[cur.p].id === "catalogues-resiac";
    if (hd && "IntersectionObserver" in window) {
      flipThumbObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var im = entry.target;
          if (im.dataset.src) { im.src = im.dataset.src; im.removeAttribute("data-src"); }
          observer.unobserve(im);
        });
      }, { root: strip, rootMargin: "0px 160px" });
    }
    spreads.forEach(function (sp, idx) {
      var tb = document.createElement("button");
      tb.type = "button";
      tb.className = "lb-thumb";
      var label = sp.length === 2 ? ("Pages " + (sp[0] + 1) + "–" + (sp[1] + 1)) : (sp[0] === 0 ? "Couverture" : ("Page " + (sp[0] + 1)));
      tb.setAttribute("aria-label", label);
      if (hd) {
        var thumb = bk.pages[sp[0]].replace(/\/p-(\d+)\.webp/, "/thumbs/p-$1.webp");
        tb.innerHTML = '<img ' + (flipThumbObserver ? 'data-src' : 'src') + '="' + esc(thumb) + '" alt="" loading="lazy" decoding="async">';
      } else {
        tb.innerHTML = '<img src="' + esc(bk.pages[sp[0]]) + '" alt="" loading="lazy">';
      }
      tb.addEventListener("click", function () { showSpread(idx, idx > cur.spreadIdx ? "next" : "prev"); });
      strip.appendChild(tb);
    });
    flipThumbsPending = !!flipThumbObserver;
  }

  function preloadSpread(pages, spreads, idx) {
    if (idx < 0 || idx >= spreads.length) return;
    spreads[idx].forEach(function (pi) {
      var im = new Image();
      im.fetchPriority = "low";
      im.src = pages[pi];
      viewImages.push(im);
    });
  }

  function showSpread(idx, dir) {
    cancelViewLoads();
    var token = viewToken;
    if (galleryThumbObserver) { galleryThumbObserver.disconnect(); galleryThumbObserver = null; }
    var bk = PROJECTS[cur.p].flipbooks[cur.bookIdx];
    var spreads = buildSpreads(bk.pages);
    cur.spreadIdx = (idx + spreads.length) % spreads.length;
    var sp = spreads[cur.spreadIdx];
    stage.classList.remove("is-zoomed");
    stage.scrollTop = 0; stage.scrollLeft = 0;
    stage.innerHTML = "";

    var book = document.createElement("div");
    book.className = "flip-book";
    var spreadEl = document.createElement("div");
    spreadEl.className = "flip-spread" + (sp.length === 1 ? " is-single" : "") + (dir === "next" ? " flip-next" : dir === "prev" ? " flip-prev" : "");

    sp.forEach(function (pi, k) {
      var pageEl = document.createElement("div");
      pageEl.className = "flip-page" + (sp.length === 2 ? (k === 0 ? " flip-page-left" : " flip-page-right") : "");
      var im = document.createElement("img");
      im.loading = "eager";
      im.fetchPriority = "high";
      im.src = bk.pages[pi];
      if (PROJECTS[cur.p].id === "catalogues-resiac") im.decoding = "async";
      viewImages.push(im);
      im.alt = bk.title + " – page " + (pi + 1);
      im.addEventListener("click", toggleZoom);
      pageEl.appendChild(im);
      spreadEl.appendChild(pageEl);
    });
    book.appendChild(spreadEl);
    stage.appendChild(book);

    galleryActions.hidden = true;
    zoomBtn.hidden = false;
    var total = bk.pages.length;
    var pageDesc = sp.length === 2
      ? ("Pages " + (sp[0] + 1) + "–" + (sp[1] + 1) + " / " + total)
      : (sp[0] === 0 ? ("Couverture · 1 / " + total) : (sp[0] === total - 1 ? ((bk.id === "destockage-bibles" ? "Verso · " : "4e de couverture · ") + total + " / " + total) : ("Page " + (sp[0] + 1) + " / " + total)));
    setRich(capEl, (bk.title + " — " + pageDesc).replace(/^(Pages?) (\d)/, "$1\u00a0$2").replace(/ — (Pages?) (\d)/g, " — $1\u00a0$2").replace(/(\d+) \/ (\d+)/g, "$1\u00a0/\u00a0$2"));
    counterEl.textContent = (cur.spreadIdx + 1) + " / " + spreads.length;

    $$(".lb-thumb", strip).forEach(function (t, j) {
      t.classList.toggle("is-active", j === cur.spreadIdx);
      if (j === cur.spreadIdx) t.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });

    var currentImages = $$("img", stage);
    var remaining = currentImages.length;
    var started = false;
    function secondary() {
      if (token !== viewToken || started) return;
      started = true;
      if (flipThumbsPending && flipThumbObserver) {
        flipThumbsPending = false;
        $$("#lb-strip img[data-src]").forEach(function (im) { flipThumbObserver.observe(im); });
      }
      preloadSpread(bk.pages, spreads, cur.spreadIdx + 1);
      preloadSpread(bk.pages, spreads, cur.spreadIdx - 1);
    }
    currentImages.forEach(function (im) {
      var done = false;
      function finish() { if (done) return; done = true; if (--remaining === 0) secondary(); }
      if (im.complete) finish();
      else {
        im.addEventListener("load", finish, { once: true });
        im.addEventListener("error", function retry() {
          if (token !== viewToken) return;
          if (!im.dataset.retried) {
            im.dataset.retried = "1";
            var src = im.getAttribute("src") || "";
            im.addEventListener("error", finish, { once: true });
            im.src = src + (src.indexOf("?") < 0 ? "?" : "&") + "retry=1";
          } else finish();
        }, { once: true });
      }
    });
    setTimeout(secondary, 8000);
  }

  function renderGalleryStrip() {
    var p = PROJECTS[cur.p];
    if (flipThumbObserver) { flipThumbObserver.disconnect(); flipThumbObserver = null; }
    flipThumbsPending = false;
    if (galleryThumbObserver) { galleryThumbObserver.disconnect(); galleryThumbObserver = null; }
    strip.innerHTML = "";
    p.items.forEach(function (it, idx) {
      var tb = document.createElement("button");
      tb.type = "button";
      tb.className = "lb-thumb" + (it.type === "video" ? " is-video" : "");
      tb.setAttribute("aria-label", it.caption);
      tb.innerHTML = '<img data-gallery-src="' + esc(it.preview || it.thumb) + '" alt="" loading="lazy" decoding="async">' + (it.type === "video" ? '<span class="play-badge" aria-hidden="true">▶</span>' : "");
      tb.addEventListener("click", function () { showGalleryItem(idx); });
      strip.appendChild(tb);
    });
    galleryThumbsStarted = false;
  }

  function showGalleryItem(idx) {
    cancelViewLoads();
    var token = viewToken;
    var p = PROJECTS[cur.p];
    var n = p.items.length;
    cur.i = (idx + n) % n;
    var it = p.items[cur.i];
    var oldVideo = stage.querySelector("video");
    if (oldVideo) oldVideo.pause();
    stage.classList.remove("is-zoomed");
    stage.scrollTop = 0; stage.scrollLeft = 0;
    stage.innerHTML = "";

    var secondaryStarted = false;
    function thumbs() {
      if (token !== viewToken || galleryThumbsStarted) return;
      galleryThumbsStarted = true;
      activateGalleryThumbs();
    }
    function secondary() {
      if (token !== viewToken || secondaryStarted) return;
      secondaryStarted = true;
      thumbs();
      var next = p.items[(cur.i + 1) % n];
      if (n > 1 && next && next.type === "image" && !loadedGallery[next.src]) {
        var pre = new Image();
        pre.fetchPriority = "low";
        pre.onload = function () { loadedGallery[next.src] = true; };
        pre.src = next.src;
        viewImages.push(pre);
      }
    }

    if (it.type === "video") {
      var v = document.createElement("video");
      v.src = it.src;
      v.poster = it.poster;
      v.controls = true;
      v.playsInline = true;
      v.preload = "metadata";
      stage.appendChild(v);
      zoomBtn.hidden = true;
      secondary();
    } else {
      var im = document.createElement("img");
      im.alt = it.caption;
      im.loading = "eager";
      im.decoding = "sync";
      im.fetchPriority = "high";
      im.dataset.fullSrc = it.src;
      im.style.visibility = "hidden";
      im.addEventListener("load", function () {
        if (im.dataset.loaded === "preview" && !stage.classList.contains("is-zoomed")) {
          var cs = getComputedStyle(stage);
          var aw = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
          var ah = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
          if (aw > 0 && ah > 0 && im.naturalWidth > 0) {
            var scale = Math.min(aw / im.naturalWidth, ah / im.naturalHeight);
            im.style.width = Math.round(im.naturalWidth * scale) + "px";
            im.style.height = "auto";
          }
        }
        if (im.naturalWidth > 0) im.style.visibility = "";
      });
      im.addEventListener("click", toggleZoom);
      stage.appendChild(im);
      zoomBtn.hidden = false;

      var fullShown = false;
      var fullStarted = false;
      function startFull(retry) {
        if (token !== viewToken) return;
        fullStarted = true;
        var full = new Image();
        viewImages.push(full);
        full.loading = "eager";
        full.fetchPriority = "high";
        var src = retry ? it.src + (it.src.indexOf("?") < 0 ? "?" : "&") + "retry=1" : it.src;
        full.onload = function () {
          loadedGallery[it.src] = true;
          if (token !== viewToken || im.parentNode !== stage) return;
          fullShown = true;
          im.src = src;
          im.dataset.loaded = "full";
          im.style.width = "";
          im.style.height = "";
          im.style.visibility = "";
          secondary();
        };
        full.onerror = function () {
          if (token !== viewToken || im.parentNode !== stage) return;
          if (!retry) startFull(true);
          else { im.dataset.loaded = "error"; secondary(); }
        };
        full.src = src;
      }

      if (loadedGallery[it.src] || !it.preview) {
        startFull(false);
      } else {
        // Petit aperçu JPEG affiché rapidement, remplacé ensuite par l'image complète.
        var preview = priorityImage(it.preview);
        preview.onload = function () {
          if (token !== viewToken || im.parentNode !== stage) return;
          if (!fullShown) {
            im.src = it.preview;
            im.dataset.loaded = "preview";
          }
          if (!fullStarted) startFull(false);
        };
        preview.onerror = function () {
          if (token !== viewToken) return;
          if (!fullStarted) startFull(false);
        };
      }
      setTimeout(function () {
        if (token !== viewToken) return;
        if (!fullStarted) startFull(false);
        secondary();
      }, 8000);
    }
    setRich(capEl, it.caption);
    counterEl.textContent = (cur.i + 1) + " / " + n;
    renderGalleryActions();
    $$(".lb-thumb", strip).forEach(function (t, j) {
      t.classList.toggle("is-active", j === cur.i);
      if (j === cur.i) t.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
  }

  function step(delta) {
    if (cur.mode === "flipbook") showSpread(cur.spreadIdx + delta, delta > 0 ? "next" : "prev");
    else showGalleryItem(cur.i + delta);
  }

  function closeLightbox() {
    cancelViewLoads();
    var v = stage.querySelector("video");
    if (v) v.pause();
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    lb.hidden = true;
    document.body.classList.remove("no-scroll");
    if (cur.opener && cur.opener.focus) cur.opener.focus();
  }

  function toggleZoom() {
    var im = stage.querySelector("img");
    if (!im) return;
    stage.classList.toggle("is-zoomed");
    if (im.dataset.loaded === "preview") {
      im.style.width = "";
      im.style.height = "";
      if (!stage.classList.contains("is-zoomed")) im.dispatchEvent(new Event("load"));
    }
  }

  function toggleFull() {
    var el = stage.querySelector("video") || lb;
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    else if (el.requestFullscreen) el.requestFullscreen().catch(function () {});
  }

  function bookForGalleryItem() {
    var p = PROJECTS[cur.p];
    if (!p.flipbooks || p.flipbooks.length < 2 || cur.mode !== "gallery") return null;
    var it = p.items[cur.i];
    if (!it) return null;
    var file = it.src.split("/").pop();
    if (file.indexOf("quatre-pages-destockage") === 0) {
      for (var j = 0; j < p.flipbooks.length; j++) {
        if (p.flipbooks[j].id === "destockage-piete") return j;
      }
    }
    for (var k = 0; k < p.flipbooks.length; k++) {
      if (file.indexOf(p.flipbooks[k].id + "-") === 0) return k;
    }
    return null;
  }

  function gallerySpread(b) {
    var p = PROJECTS[cur.p];
    var bk = p.flipbooks[b];
    if (!bk || bk.id.indexOf("destockage-") !== 0) return 0;
    var file = p.items[cur.i].src.split("/").pop();
    var m = file.match(/-page-(\d+)/);
    var page = m ? parseInt(m[1], 10) - 1 : 0;
    var spreads = buildSpreads(bk.pages);
    for (var j = 0; j < spreads.length; j++) {
      if (spreads[j].indexOf(page) !== -1) return j;
    }
    return 0;
  }

  function openBookFromGallery(b) {
    cur.bookIdx = b;
    cur.spreadIdx = gallerySpread(b);
    cur.mode = "flipbook";
    updateModeUI();
  }

  var galleryActions = document.createElement("div");
  galleryActions.className = "lb-gallery-actions";
  galleryActions.hidden = true;
  if (capEl && capEl.parentNode) capEl.parentNode.insertAdjacentElement("afterend", galleryActions);

  function renderGalleryActions() {
    galleryActions.innerHTML = "";
    galleryActions.hidden = true;
    var p = PROJECTS[cur.p];
    if (cur.mode !== "gallery" || !p.flipbooks) return;
    var it = p.items[cur.i];
    if (!it) return;
    var file = it.src.split("/").pop();
    var overall = file.indexOf("quatre-pages-destockage") === 0;
    p.flipbooks.forEach(function (bk, b) {
      if (bk.id.indexOf("destockage-") !== 0) return;
      if (!overall && file.indexOf(bk.id + "-") !== 0) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lb-mode-btn lb-gallery-action";
      setRich(btn, overall ? ("📖 Feuilleter – " + bk.title) : "📖 Feuilleter");
      btn.setAttribute("aria-label", "Feuilleter " + bk.title);
      btn.addEventListener("click", function () { openBookFromGallery(b); });
      galleryActions.appendChild(btn);
      galleryActions.hidden = false;
    });
  }

  if (lb) {
    modeBtn.addEventListener("click", function () {
      if (cur.mode === "gallery") {
        var b = bookForGalleryItem();
        if (b !== null) {
          cur.bookIdx = b;
          cur.spreadIdx = gallerySpread(b);
        } else {
          cur.spreadIdx = 0;
        }
      }
      cur.mode = cur.mode === "flipbook" ? "gallery" : "flipbook";
      updateModeUI();
    });
    prevBtn.addEventListener("click", function () { step(-1); });
    nextBtn.addEventListener("click", function () { step(1); });
    closeBtn.addEventListener("click", closeLightbox);
    zoomBtn.addEventListener("click", toggleZoom);
    fullBtn.addEventListener("click", toggleFull);
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });

    window.addEventListener("resize", function () {
      if (!lb.hidden && cur.mode === "flipbook") {
        renderFlipStrip();
        showSpread(cur.spreadIdx, null);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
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
      if (Math.abs(dx) > 50 && !stage.classList.contains("is-zoomed")) step(dx < 0 ? 1 : -1);
      tx = null;
    }, { passive: true });

  }

  /* ---------- header : bascule au défilement ---------- */
  var siteHeader = $(".site-header");
  function syncHeader() { siteHeader.classList.toggle("is-scrolled", window.scrollY > 24); }
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  /* ---------- navigation mobile ---------- */
  var navToggle = $("#nav-toggle");
  var nav = $("#nav");
  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("is-open"); navToggle.setAttribute("aria-expanded", "false"); }); });


  /* ---------- Passion : la photographie ---------- */
  (function () {
    var gridPhoto = document.getElementById("photo-grid");
    if (!gridPhoto) return;

    /* Remplacer une photo : dans assets/img/photographie/<série>/, remplacer les 3 fichiers
       NOM.jpg, NOM.webp (même format) et NOM-800.jpg (vignette, 800 px max).
       Modifier ensuite la ligne correspondante dans SERIES ci-dessous :
       série (nom du dossier), nom sans extension, légende, largeur w et hauteur h.
       wide: true pour un panorama.
       Comparaison avant / après : before est le nom de l'original, dans le même dossier
       (before.jpg, before.webp, before-800.jpg). name est la version retouchée,
       celle qui s'ouvre dans la visionneuse.
       Remplacer la vidéo : mettre le MP4 muet et son image d'aperçu dans assets/video/,
       puis modifier la ligne VIDEO : src, poster, caption, w et h.
       La vidéo se lit sur place et n'ouvre pas la visionneuse photo.
       Avec un nouveau nom de fichier, aucun cache à vider. Si le nom reste identique,
       changer PHOTO_VERSION. L'ordre des séries, puis des photos, donne l'ordre d'affichage
       et l'ordre de la visionneuse. */
    var PHOTO_VERSION = "20261231-2";
    var SERIES = [
      { id: "patrimoine", title: "Patrimoine", photos: [
        { serie: "patrimoine", name: "01-milandes", caption: "Château des Milandes", w: 1630, h: 2000 },
        { serie: "patrimoine", name: "02-chateau-vallee", caption: "Château dominant la vallée", w: 2000, h: 1002, wide: true },
        { serie: "patrimoine", name: "03-sculptures", caption: "Sculptures en bronze", w: 1500, h: 2000 },
        { serie: "patrimoine", name: "04-milandes-jardin", caption: "Château des Milandes, côté jardin", w: 1622, h: 2000 }
      ] },
      { id: "nature", title: "Nature", photos: [
        { serie: "nature", name: "01-rose", caption: "Rose rouge", w: 2000, h: 1333 },
        { serie: "nature", name: "02-perruche", caption: "Perruche verte", w: 2000, h: 1333 },
        { serie: "nature", name: "03-abeille", caption: "Abeille sur un hibiscus", w: 1622, h: 2000 },
        { serie: "nature", name: "04-rudbeckias", caption: "Rudbeckias sur la vallée de la Dordogne", w: 1622, h: 2000 }
      ] },
      { id: "eau", title: "Eau", photos: [
        { serie: "eau", name: "01-cascade", before: "01-cascade-avant", caption: "Cascades de Gimel, avant / après retouche Photoshop", w: 1333, h: 2000, compare: true },
        { serie: "eau", name: "02-meduse", caption: "Méduse sur fond bleu", w: 1500, h: 2000 },
        { serie: "eau", name: "03-passerelle", caption: "Passerelle en bois au bord de la mer", w: 1500, h: 2000 },
        { serie: "eau", name: "04-mer", caption: "Îlot rocheux", w: 2000, h: 1333 }
      ] }
    ];
    var VIDEO = { video: true, src: "assets/video/bruges-paysages.mp4", poster: "assets/video/bruges-poster.jpg", caption: "Une journée à Bruges, montage vidéo", w: 540, h: 960 };

    var LIGHTBOX_PHOTOS = [];
    SERIES.forEach(function (serie) {
      serie.photos.forEach(function (p) { LIGHTBOX_PHOTOS.push(p); });
    });

    function photoText(t) {
      var small = /^(à|a|au|aux|ce|ces|cet|de|des|du|en|et|est|la|le|les|ma|mes|mon|ne|ni|ou|où|par|pour|sa|se|ses|son|sur|un|une|dans|avec|sans|dont|que|qui|entre|vers|dès|sous|&)$/i;
      var words = String(t).split(" ");
      var out = words[0];
      for (var i = 1; i < words.length; i++) {
        out += (small.test(words[i - 1].replace(/^\(/, "")) || /^[:;!?»\/]$/.test(words[i]) || words[i - 1] === "/") ? "\u00a0" : " ";
        out += words[i];
      }
      return out;
    }
    function url(p, suffix, name) {
      return "assets/img/photographie/" + p.serie + "/" + (name || p.name) + suffix + "?v=" + PHOTO_VERSION;
    }

    var dialog = document.createElement("dialog");
    dialog.className = "photo-lightbox";
    dialog.setAttribute("aria-label", "Passion\u00a0: la photographie");
    dialog.innerHTML =
      '<div class="photo-lb-top"><span class="photo-lb-count" aria-live="polite"></span>' +
      '<button type="button" class="photo-lb-close" aria-label="Fermer">✕</button></div>' +
      '<div class="photo-lb-main"><button type="button" class="photo-lb-prev" aria-label="Photo précédente">‹</button>' +
      '<figure class="photo-lb-figure"><picture><source type="image/webp"><img alt=""></picture><figcaption></figcaption></figure>' +
      '<button type="button" class="photo-lb-next" aria-label="Photo suivante">›</button></div>';
    document.body.appendChild(dialog);
    var lbImg = dialog.querySelector("img");
    var lbSource = dialog.querySelector("source");
    var lbCap = dialog.querySelector("figcaption");
    var lbCount = dialog.querySelector(".photo-lb-count");
    var current = 0, opener = null;

    function show(i) {
      current = (i + LIGHTBOX_PHOTOS.length) % LIGHTBOX_PHOTOS.length;
      var p = LIGHTBOX_PHOTOS[current];
      lbSource.srcset = url(p, ".webp");
      lbImg.src = url(p, ".jpg");
      lbImg.width = p.w;
      lbImg.height = p.h;
      lbImg.alt = p.caption.replace(/\u00a0/g, " ");
      lbCap.innerHTML = rich(photoText(p.caption));
      lbCount.textContent = (current + 1) + " / " + LIGHTBOX_PHOTOS.length;
    }
    function open(i, button) {
      opener = button;
      show(i);
      dialog.showModal();
      videoPlayers.forEach(function (v) { v.pause(); });
      document.body.classList.add("no-scroll");
      dialog.querySelector(".photo-lb-close").focus();
    }
    function close() { if (dialog.open) dialog.close(); }
    dialog.addEventListener("close", function () {
      document.body.classList.remove("no-scroll");
      lbSource.removeAttribute("srcset");
      lbImg.removeAttribute("src");
      if (opener) opener.focus({ preventScroll: true });
    });
    dialog.querySelector(".photo-lb-close").addEventListener("click", close);
    dialog.querySelector(".photo-lb-prev").addEventListener("click", function () { show(current - 1); });
    dialog.querySelector(".photo-lb-next").addEventListener("click", function () { show(current + 1); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); show(current - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); show(current + 1); }
      else if (e.key === "Escape") { e.preventDefault(); close(); }
      else if (e.key === "Tab") {
        var buttons = Array.prototype.slice.call(dialog.querySelectorAll("button"));
        var first = buttons[0], last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog || e.target.classList.contains("photo-lb-main")) close();
    });
    var touchX = null, touchY = null;
    dialog.addEventListener("touchstart", function (e) {
      touchX = e.changedTouches[0].clientX; touchY = e.changedTouches[0].clientY;
    }, { passive: true });
    dialog.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX, dy = e.changedTouches[0].clientY - touchY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(current + (dx < 0 ? 1 : -1));
      touchX = null;
    }, { passive: true });

    var reducedPhoto = window.matchMedia("(prefers-reduced-motion: reduce)");
    var videoPlayers = [];
    function createVideo(fig, p, alt) {
      var media = esc(p.src + "?v=" + PHOTO_VERSION);
      fig.classList.add("photo-video");
      fig.innerHTML =
        '<span class="photo-frame"><video muted playsinline loop preload="none" poster="' +
        esc(p.poster + "?v=" + PHOTO_VERSION) + '" width="' + p.w + '" height="' + p.h +
        '" src="' + media + '" aria-label="' + esc(alt) + '"></video>' +
        '<button type="button" class="photo-video-toggle" aria-label="' + esc("Lire la vidéo : " + alt) + '">' +
        '<span class="photo-video-icon" aria-hidden="true">' +
        '<svg class="icon-play" viewBox="0 0 24 24" focusable="false"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>' +
        '<svg class="icon-pause" viewBox="0 0 24 24" focusable="false"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>' +
        '</span></button></span><figcaption>' + rich(photoText(p.caption)) + '</figcaption>';
      var video = fig.querySelector("video");
      var toggle = fig.querySelector("button");
      video.muted = true;
      video.defaultMuted = true;
      var visible = false, manualPaused = false, manualPlayed = false;

      function sync() {
        var playing = !video.paused && !video.ended;
        fig.classList.toggle("is-playing", playing);
        toggle.setAttribute("aria-label", (playing ? "Mettre en pause la vidéo : " : "Lire la vidéo : ") + alt);
      }
      function play() {
        video.muted = true;
        var promise = video.play();
        if (promise && promise.catch) promise.catch(function () { sync(); });
        sync();
      }
      function update() {
        var allowed = !manualPaused && (!reducedPhoto.matches || manualPlayed);
        if (visible && allowed && !dialog.open) {
          if (video.paused) play();
        } else if (!video.paused) {
          video.pause();
        }
      }
      toggle.addEventListener("click", function () {
        if (video.paused) {
          manualPaused = false;
          manualPlayed = true;
          play();
        } else {
          manualPaused = true;
          manualPlayed = false;
          video.pause();
        }
        sync();
      });
      video.addEventListener("play", sync);
      video.addEventListener("pause", sync);
      if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            visible = entry.isIntersecting && entry.intersectionRatio > 0;
            if (!visible && reducedPhoto.matches) manualPlayed = false;
            update();
          });
        }, { threshold: [0, 0.2] });
        observer.observe(video);
      }
      reducedPhoto.addEventListener("change", function () {
        manualPlayed = false;
        update();
      });
      videoPlayers.push({
        pause: function () { if (!video.paused) video.pause(); },
        update: update
      });
    }

    dialog.addEventListener("close", function () {
      videoPlayers.forEach(function (v) { v.update(); });
    });

    function bindCompare(fig) {
      var frame = fig.querySelector(".photo-compare");
      var range = fig.querySelector(".photo-compare-range");
      function setPos(v) {
        v = Math.max(0, Math.min(100, Math.round(v)));
        range.value = String(v);
        frame.style.setProperty("--pos", v + "%");
        range.setAttribute("aria-valuenow", String(v));
        range.setAttribute("aria-valuetext", v + "\u00a0% avant");
      }
      function fromPointer(e) {
        var r = frame.getBoundingClientRect();
        if (!r.width) return;
        setPos(((e.clientX - r.left) / r.width) * 100);
      }
      setPos(50);
      range.addEventListener("input", function () { setPos(Number(range.value)); });
      range.addEventListener("keydown", function (e) {
        var v = Number(range.value);
        if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setPos(v - 5); }
        else if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setPos(v + 5); }
        else if (e.key === "Home") { e.preventDefault(); setPos(0); }
        else if (e.key === "End") { e.preventDefault(); setPos(100); }
      });
      var dragging = false;
      range.addEventListener("pointerdown", function (e) {
        if (e.button != null && e.button !== 0) return;
        dragging = true;
        range.setPointerCapture(e.pointerId);
        fromPointer(e);
        e.preventDefault();
      });
      range.addEventListener("pointermove", function (e) {
        if (!dragging) return;
        fromPointer(e);
      });
      function stopDrag(e) {
        if (!dragging) return;
        dragging = false;
        if (e && range.hasPointerCapture && range.hasPointerCapture(e.pointerId)) range.releasePointerCapture(e.pointerId);
      }
      range.addEventListener("pointerup", stopDrag);
      range.addEventListener("pointercancel", stopDrag);
    }

    function makePhoto(p) {
      var fig = document.createElement("figure");
      fig.className = "photo-item reveal" + (p.wide ? " photo-wide" : "") + (p.compare ? " photo-compare-item" : "");
      fig.style.setProperty("--photo-ratio", String(p.w / p.h));
      var alt = p.caption.replace(/\u00a0/g, " ");
      var index = LIGHTBOX_PHOTOS.indexOf(p);
      if (p.compare) {
        fig.innerHTML =
          '<div class="photo-frame photo-compare" style="--pos:50%">' +
            '<img class="compare-before" src="' + esc(url(p, "-800.jpg", p.before)) + '" alt="' + esc("Avant retouche : " + alt) + '" width="' + p.w + '" height="' + p.h + '" loading="lazy" decoding="async">' +
            '<img class="compare-after" src="' + esc(url(p, "-800.jpg")) + '" alt="' + esc("Après retouche : " + alt) + '" width="' + p.w + '" height="' + p.h + '" loading="lazy" decoding="async">' +
            '<span class="compare-label compare-avant" aria-hidden="true">Avant</span>' +
            '<span class="compare-label compare-apres" aria-hidden="true">Après</span>' +
            '<span class="compare-line" aria-hidden="true"></span>' +
            '<span class="compare-handle" aria-hidden="true"></span>' +
            '<input class="photo-compare-range" type="range" min="0" max="100" value="50" step="1" aria-label="Comparer avant et après la retouche" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="50\u00a0% avant">' +
            '<button type="button" class="photo-expand" aria-label="' + esc("Agrandir la photo : " + alt) + '">' +
              '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>' +
            '</button>' +
          '</div>' +
          '<figcaption>' + rich(photoText(p.caption)) + '</figcaption>';
        bindCompare(fig);
        var expand = fig.querySelector(".photo-expand");
        expand.addEventListener("click", function (e) {
          e.stopPropagation();
          open(index, expand);
        });
        return fig;
      }
      fig.innerHTML =
        '<button type="button" class="photo-open" aria-label="' + esc("Agrandir la photo : " + alt) + '">' +
        '<span class="photo-frame"><img src="' + esc(url(p, "-800.jpg")) + '" alt="' + esc(alt) +
        '" width="' + p.w + '" height="' + p.h + '" loading="lazy" decoding="async"></span></button>' +
        '<figcaption>' + rich(photoText(p.caption)) + '</figcaption>';
      var button = fig.querySelector("button");
      button.addEventListener("click", function () { open(index, button); });
      return fig;
    }

    function makeVideo() {
      var fig = document.createElement("figure");
      fig.className = "photo-item reveal photo-video";
      fig.style.setProperty("--photo-ratio", String(VIDEO.w / VIDEO.h));
      createVideo(fig, VIDEO, VIDEO.caption.replace(/\u00a0/g, " "));
      return fig;
    }

    var mobilePhoto = window.matchMedia("(max-width: 760px)");

    function addRow(parent, items) {
      var row = document.createElement("div");
      row.className = "photo-row";
      items.forEach(function (fig) { row.appendChild(fig); });
      parent.appendChild(row);
    }

    function layoutPhotos() {
      var mobile = mobilePhoto.matches;
      gridPhoto.replaceChildren();
      SERIES.forEach(function (serie) {
        var block = document.createElement("div");
        block.className = "photo-series";
        block.setAttribute("data-series", serie.id);
        var title = document.createElement("h3");
        title.className = "photo-series-title";
        title.innerHTML = rich(photoText(serie.title));
        block.appendChild(title);
        var figs = serie.photos.map(makePhoto);
        if (!mobile) {
          addRow(block, figs);
        } else if (serie.photos.some(function (p) { return p.wide; })) {
          var i = 0;
          while (i < figs.length) {
            if (serie.photos[i].wide) {
              addRow(block, [figs[i]]);
              i += 1;
            } else if (i + 1 < figs.length && !serie.photos[i + 1].wide) {
              addRow(block, [figs[i], figs[i + 1]]);
              i += 2;
            } else {
              addRow(block, [figs[i]]);
              i += 1;
            }
          }
        } else {
          addRow(block, figs.slice(0, 2));
          addRow(block, figs.slice(2, 4));
        }
        gridPhoto.appendChild(block);
      });
      var videoBlock = document.createElement("div");
      videoBlock.className = "photo-series photo-series-video";
      addRow(videoBlock, [makeVideo()]);
      gridPhoto.appendChild(videoBlock);
    }

    layoutPhotos();
    mobilePhoto.addEventListener("change", function () {
      var focused = document.activeElement;
      var label = focused && focused.getAttribute ? focused.getAttribute("aria-label") : null;
      layoutPhotos();
      if (label) {
        var again = gridPhoto.querySelector('[aria-label="' + label.replace(/"/g, "") + '"]');
        if (again) again.focus({ preventScroll: true });
      }
    });
  })();

  /* ---------- apparition au défilement ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }

  if ($("#year")) $("#year").textContent = new Date().getFullYear();


  /* ---------- sortie de presse offset feuille à feuille (hero) : pile physique ---------- */
  (function () {
    var press = $("#hero-press");
    if (!press) return;
    var templates = $$(".press-templates .press-sheet", press);
    var sheetsBox = $("#press-sheets", press);
    var dots = $$(".press-dot", press);
    var counter = $(".press-cur", press);
    var stage = $(".press-stage", press);
    var n = templates.length, cur = 0, busy = false, timer = null, hovered = false, focused = false, userPaused = false;
    var fineHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    var DUR = 850, FIRST = 1800, INTERVAL = 3200, KEEP = 6, delivered = 0;
    var started = false;
    var pile = [];
    /* décalage et micro-rotation par profondeur (0 = feuille du dessus, bien droite) */
    var OFF = [[0, 0, 0], [2, 2, 0.8], [-2, 4, -1.1], [3, 6, 0.6], [-3, 8, -0.9], [2, 10, 1.2], [-2, 12, -0.7]];

    function pad(i) { return (i < 9 ? "0" : "") + (i + 1); }
    function place(el, depth) {
      var o = OFF[Math.min(depth, OFF.length - 1)];
      var sign = (el._k % 2) ? -1 : 1;
      el.style.setProperty("--dx", (depth ? o[0] * sign : 0) + "px");
      el.style.setProperty("--dy", o[1] + "px");
      el.style.setProperty("--rot", (depth ? o[2] * sign : 0) + "deg");
      el.style.setProperty("--z", String(20 - depth));
    }
    function mark(el, top) {
      el.classList.toggle("is-top", top);
      if (top) { el.removeAttribute("tabindex"); el.removeAttribute("aria-hidden"); el.style.pointerEvents = ""; }
      else { el.setAttribute("tabindex", "-1"); el.setAttribute("aria-hidden", "true"); }
    }
    function relayout() {
      var len = pile.length;
      pile.forEach(function (el, i) {
        var depth = len - 1 - i;
        place(el, depth);
        mark(el, depth === 0);
      });
      while (pile.length > KEEP) { var old = pile.shift(); old.remove(); }
    }
    function syncDots() {
      dots.forEach(function (d, i) { if (i === cur) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
      counter.textContent = pad(cur);
    }
    function make(i) {
      var el = templates[i].cloneNode(true);
      el.classList.remove("is-current", "is-under", "is-entering", "is-in");
      el._k = delivered++;
      var img = el.querySelector("img"); if (img) { img.loading = "eager"; img.removeAttribute("fetchpriority"); }
      return el;
    }
    function deliver(i, animate) {
      var el = make(i);
      pile.push(el);
      sheetsBox.appendChild(el);
      relayout();
      if (!animate) return;
      busy = true;
      el.classList.add("is-flying");
      void el.offsetWidth;
      el.classList.add("is-in");
      var done = false;
      function finish(ev) {
        if (ev && ev.target !== el) return;
        if (done) return; done = true;
        el.classList.remove("is-flying", "is-in");
        busy = false;
      }
      el.addEventListener("transitionend", finish);
      setTimeout(finish, DUR + 250);
    }
    function go(to) {
      to = (to + n) % n;
      if (busy || to === cur) return;
      cur = to;
      syncDots();
      deliver(to, true);
    }
    function stop() { if (timer) { clearTimeout(timer); timer = null; } }
    function lightboxOpen() {
      var lb = $("#lightbox");
      return !!(lb && !lb.hidden);
    }
    function schedule(delay) {
      stop();
      if (userPaused || hovered || focused || document.hidden) return;
      timer = setTimeout(function tick() {
        timer = null;
        if (userPaused || hovered || focused || document.hidden) return;
        if (!lightboxOpen() && !busy) go(cur + 1);
        timer = setTimeout(tick, INTERVAL);
      }, delay);
    }
    function start() {
      schedule(started ? INTERVAL : FIRST);
      started = true;
    }
    function manual(to) { go(to); start(); }

    $(".press-next", press).addEventListener("click", function () { manual(cur + 1); });
    $(".press-prev", press).addEventListener("click", function () { manual(cur - 1); });
    dots.forEach(function (d) { d.addEventListener("click", function () { manual(+d.dataset.goto); }); });
    sheetsBox.addEventListener("click", function (e) {
      var btn = e.target.closest(".press-sheet");
      if (!btn || !btn.classList.contains("is-top")) return;
      var idx = PROJECTS.findIndex(function (p) { return p.id === btn.dataset.project; });
      if (idx !== -1) openLightbox(idx, 0);
    });
    sheetsBox.addEventListener("mouseenter", function () {
      if (!fineHover.matches) return;
      hovered = true; stop();
    });
    sheetsBox.addEventListener("mouseleave", function () {
      if (!hovered) return;
      hovered = false; start();
    });
    var toggle = $(".press-toggle", press);
    function syncToggle() {
      if (!toggle) return;
      toggle.setAttribute("aria-pressed", userPaused ? "true" : "false");
      toggle.setAttribute("aria-label", userPaused ? "Reprendre le défilement" : "Mettre en pause le défilement");
      toggle.classList.toggle("is-paused", userPaused);
    }
    if (toggle) {
      toggle.addEventListener("click", function () {
        userPaused = !userPaused;
        syncToggle();
        if (userPaused) stop();
        else {
          if (document.activeElement === toggle) focused = false;
          start();
        }
      });
      syncToggle();
    }
    press.addEventListener("focusin", function (e) {
      var kb = false;
      try { kb = e.target.matches(":focus-visible"); } catch (err) { kb = false; }
      if (!kb) return;
      focused = true; stop();
    });
    press.addEventListener("focusout", function (e) {
      if (!press.contains(e.relatedTarget)) { focused = false; start(); }
    });
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); manual(cur + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); manual(cur - 1); }
    });
    deliver(0, false);
    syncDots();
    start();
  })();


  /* ---------- tiroirs du pupitre hero : filtre portfolio ---------- */
  (function () {
    var links = document.querySelectorAll(".drawer[data-hero-filter]");
    if (!links.length) return;
    links.forEach(function (a) {
      a.addEventListener("click", function () {
        var key = a.getAttribute("data-hero-filter");
        var btn = document.querySelector('#filters .filter[data-cat="' + key + '"]');
        if (btn) btn.click();
      });
    });
  })();
})();
