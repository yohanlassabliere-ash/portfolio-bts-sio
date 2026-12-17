/* ================================================================
   FICHIER : js/ambiance.js
   RÔLE    : les ANIMATIONS D'AMBIANCE de chaque heure, et les TRANSITIONS entre les heures.
   AUTEUR  : Yohan Lassablière (code intégré avec Claude, 2026-12-12)
   CADRAGE : animations validées par Yohan (LIAISON, sections « Animation de la première heure »,
             « quatrième », « onzième », « douzième », « Transitions immersives » et section 39).
   LIÉ À   : css/immersion.css, section 9 (calques d'animation) ; chargé (defer) sur les pages
             I (accueil), IV (Veille), XI (Compétences), XII (Contact). VII (Apophis) : à part.

   PRINCIPE : AUCUNE IMAGE NOUVELLE N'EST CRÉÉE. On anime l'illustration validée elle-même :
     a. des DÉFORMATIONS douces de zones précises de l'image (filtres SVG feTurbulence +
        feDisplacementMap) : l'eau ondule, le blé et les roseaux plient sous la brise, l'air
        tremble au-dessus des flammes. Chaque zone est une copie du décor, au même cadrage,
        découpée (clip-path) au contour de l'eau, du blé ou de la flamme ;
     b. des LUMIÈRES qui respirent sur les sources de l'image (soleil, flammes, cœur, plume) ;
     c. des PARTICULES dessinées par le code : poussière, braises, grains de sable, éclats
        dorés sur l'eau, poussière dans les faisceaux de lumière.
   La barque reste sur place pendant la lecture (règle validée) : le décor ne bouge pas en bloc.

   COORDONNÉES : toutes les positions sont données dans l'image d'origine (1672 × 941 px),
   comme dans les calques de Work. Le script les convertit selon le cadrage « cover » de l'écran.
   Pour régler une zone : modifier ses points dans SCENES ci-dessous.

   ACCESSIBILITÉ : rien ne se lance en mouvement réduit ; tout est décoratif (aria-hidden,
   aucun clic capté) ; les animations s'arrêtent quand l'onglet est caché.
   ================================================================ */

(function () {
  "use strict";

  var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IMG_L = 1672, IMG_H = 941;     /* taille de toutes les illustrations */

  /* ================================================================
     0. PANORAMIQUE SUR TÉLÉPHONE (choix de Yohan, 2026-12-12)
        En portrait, l'écran ne montre que le centre de l'illustration. Le visiteur découvre les côtés :
          a. en INCLINANT le téléphone (gyroscope) : à gauche → côté gauche, à droite → côté droit ;
             sur iPhone, Safari demande l'autorisation au premier toucher (la porte de l'accueil,
             un lien, n'importe où) ;
          b. sinon (refus, pas de capteur, ordinateur) : le décor glisse avec le DÉFILEMENT du texte,
             du côté gauche (haut de page) vers le côté droit (bas de page).
        Le résultat est la variable CSS --pan (0 à 1, 0,5 = centre), utilisée par le décor, le décor
        d'Apophis, la vidéo de transition et les ambiances (cadrer() plus bas).
        Rien ne change quand l'image tient déjà en largeur (ordinateur, paysage).
     ================================================================ */
  var panActuel = 0.5, panCible = 0.5;
  var gyroActif = false, gyroBase = null;
  var INCLINAISON_MAX = 22;   /* degrés d'inclinaison pour aller d'un bord à l'autre (± 22°) */

  function debordeEnLargeur() {   /* l'image recadrée est-elle plus large que l'écran ? */
    var e = Math.max(window.innerWidth / IMG_L, window.innerHeight / IMG_H);
    return IMG_L * e > window.innerWidth * 1.08;
  }
  function borne(v) { return Math.max(0, Math.min(1, v)); }

  /* b. Repli : la position suit le défilement (15 % en haut de page → 85 % en bas) */
  function panSelonDefilement() {
    var course = document.documentElement.scrollHeight - window.innerHeight;
    var p = course > 40 ? window.scrollY / course : 0.5;
    return course > 40 ? 0.15 + 0.7 * borne(p) : 0.5;
  }

  /* a. Gyroscope : gamma = inclinaison gauche/droite (portrait). La première mesure sert de position
     neutre (le visiteur tient son téléphone comme il veut) ; elle se recale au changement d'orientation. */
  function surOrientation(ev) {
    if (ev.gamma === null || ev.gamma === undefined) { return; }
    var angle = (window.screen.orientation && Math.abs(window.screen.orientation.angle) === 90) ? ev.beta : ev.gamma;
    if (gyroBase === null) { gyroBase = angle; }
    gyroActif = true;
    panCible = borne(0.5 + (angle - gyroBase) / (2 * INCLINAISON_MAX));
  }
  function ecouterGyroscope() { window.addEventListener("deviceorientation", surOrientation); }
  window.addEventListener("orientationchange", function () { gyroBase = null; });

  if (window.DeviceOrientationEvent) {
    ecouterGyroscope();   /* Android : les mesures arrivent sans rien demander */
    if (typeof window.DeviceOrientationEvent.requestPermission === "function" && debordeEnLargeur()) {
      /* iPhone / iPad (et Chrome récent) : autorisation demandée pendant un toucher du visiteur ;
         tant qu'elle n'est pas donnée, aucune mesure n'arrive et le défilement prend le relais */
      var demander = function () {
        document.removeEventListener("click", demander, true);
        window.DeviceOrientationEvent.requestPermission().catch(function () { /* refus : défilement */ });
      };
      document.addEventListener("click", demander, true);
    }
  }

  /* Départ : directement à la bonne position (pas de glissement au chargement) */
  if (debordeEnLargeur()) { panActuel = panCible = panSelonDefilement(); }

  /* Mouvement doux : la position rejoint la cible progressivement (pas d'à-coups du capteur) */
  (function suivre() {
    if (debordeEnLargeur()) {
      if (!gyroActif) { panCible = panSelonDefilement(); }
      panActuel += (panCible - panActuel) * (reduit ? 1 : 0.08);
    } else {
      panActuel = 0.5;
    }
    var valeur = panActuel.toFixed(4);
    if (document.documentElement.style.getPropertyValue("--pan") !== valeur) {
      document.documentElement.style.setProperty("--pan", valeur);
    }
    requestAnimationFrame(suivre);
  })();

  /* ================================================================
     1. LES SCÈNES : ce qui s'anime dans chaque heure
        zones   : déformations de l'image (type "eau", "vent" ou "chaleur", contour en points)
        lueurs  : lumières qui respirent (x, y, rayon, couleur, période en secondes)
        sources : particules (type, zone ou point d'émission, nombre)
     ================================================================ */
  var SCENES = {
    /* I — L'entrée dans la nuit : ondulations et reflets, halo du soleil couchant, brume et poussière */
    "fond-barque": {
      zones: [
        { type: "eau", points: [[470, 478], [1365, 478], [1365, 690], [1110, 715], [1085, 800], [720, 805], [520, 700], [470, 560]] }
      ],
      lueurs: [
        { x: 928, y: 446, r: 120, couleur: "255,150,70", force: 0.32, periode: 9 },
        { x: 928, y: 560, r: 70, couleur: "255,140,60", force: 0.18, periode: 7 }
      ],
      sources: [
        { type: "eclats", zone: [880, 485, 980, 760], nombre: 46 },          /* reflets du soleil sur l'eau */
        { type: "poussiere", zone: [340, 300, 1400, 720], nombre: 60, couleur: "236,173,110" },
        { type: "brume", zone: [380, 430, 1420, 520], nombre: 14 }
      ]
    },
    /* IV — Ro-Sétaou : flammes irrégulières, distorsions thermiques, braises, volutes de sable au sol */
    "fond-sokar": {
      zones: [
        { type: "chaleur", points: [[620, 470], [790, 470], [800, 585], [630, 590]] },
        { type: "chaleur", points: [[925, 380], [995, 380], [995, 450], [925, 450]] },
        { type: "chaleur", points: [[1150, 380], [1225, 380], [1225, 450], [1150, 450]] }
      ],
      lueurs: [
        { x: 700, y: 545, r: 110, couleur: "255,140,40", force: 0.38, periode: 1.7, vacille: true },
        { x: 958, y: 432, r: 55, couleur: "255,150,50", force: 0.34, periode: 1.3, vacille: true },
        { x: 1188, y: 432, r: 55, couleur: "255,150,50", force: 0.34, periode: 1.5, vacille: true },
        { x: 1336, y: 218, r: 40, couleur: "255,150,50", force: 0.28, periode: 1.9, vacille: true }
      ],
      sources: [
        { type: "braises", points: [[720, 545], [958, 430], [1188, 430], [1336, 218], [745, 185], [1050, 228]], nombre: 70 },
        { type: "sable", zone: [520, 600, 1150, 860], nombre: 34 },
        { type: "poussiere", zone: [900, 520, 1160, 610], nombre: 40, couleur: "198,139,85" }
      ]
    },
    /* XI — La pesée du cœur : pulsation rouge du cœur, rayonnement doré de la plume, poussière dans les faisceaux */
    "fond-pesee": {
      zones: [],
      lueurs: [
        { x: 958, y: 486, r: 42, couleur: "255,60,40", force: 0.55, periode: 1.1, battement: true },
        { x: 1218, y: 488, r: 70, couleur: "255,215,140", force: 0.42, periode: 5 },
        { x: 1185, y: 120, r: 230, couleur: "255,190,110", force: 0.16, periode: 11 }
      ],
      sources: [
        { type: "faisceau", zone: [1040, 0, 1340, 420], nombre: 90 },
        { type: "poussiere", zone: [560, 380, 1320, 640], nombre: 50, couleur: "255,215,145" }
      ]
    },
    /* XII — Les champs de roseaux : roseaux et blé sous la brise, reflets dorés, soleil, pulsations de Khépri */
    "fond-roseaux": {
      zones: [
        { type: "eau", points: [[880, 495], [990, 495], [1075, 585], [1205, 640], [1240, 822], [760, 822], [715, 705], [800, 600], [860, 535]] },
        { type: "vent", points: [[1005, 498], [1470, 478], [1470, 655], [1210, 650], [1060, 605]] },
        { type: "vent", points: [[560, 470], [860, 470], [840, 530], [700, 560], [575, 640]] }
      ],
      lueurs: [
        { x: 928, y: 420, r: 150, couleur: "255,175,80", force: 0.34, periode: 10 },
        { x: 96, y: 294, r: 75, couleur: "255,190,90", force: 0.36, periode: 4.5 }
      ],
      sources: [
        { type: "eclats", zone: [880, 500, 990, 800], nombre: 50 },
        { type: "poussiere", zone: [600, 300, 1450, 700], nombre: 70, couleur: "255,225,163" }
      ]
    }
  };

  /* VII — Apophis : la page « Mes réalisations » n'a pas de classe de fond (son décor est le bloc .decor-scene).
     Particules rougeoyantes autour du serpent ; elles s'éteignent avec lui (voir « lie » dans image()). */
  SCENES.apophis = {
    lie: ".decor-scene__apophis",
    zones: [],
    lueurs: [],
    sources: [
      { type: "braises", points: [[720, 600], [900, 640], [1100, 650], [1300, 560], [760, 420], [1180, 300], [960, 480]], nombre: 55 },
      { type: "poussiere", zone: [600, 300, 1450, 760], nombre: 45, couleur: "190,80,40" }
    ]
  };
  var nomScene = Object.keys(SCENES).filter(function (c) { return document.body.classList.contains(c); })[0];
  if (!nomScene && document.querySelector(".decor-scene")) { nomScene = "apophis"; }

  /* ================================================================
     2. LA TRANSITION D'ARRIVÉE (fin de la transition commencée sur la page précédente)
     ================================================================ */
  var CLE_TRANSITION = "douat-transition";
  var arrivee = null;
  try { arrivee = window.sessionStorage.getItem(CLE_TRANSITION); window.sessionStorage.removeItem(CLE_TRANSITION); } catch (e) { /* ignoré */ }
  /* "video" : on arrive de la vidéo I → IV, dont la dernière image est déjà ce décor : pas de voile */
  if (arrivee && arrivee !== "video" && !reduit) {
    var voileArrivee = document.createElement("div");
    voileArrivee.className = "traversee-voile traversee-voile--" + arrivee + " est-plein";
    voileArrivee.setAttribute("aria-hidden", "true");
    document.body.appendChild(voileArrivee);
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      voileArrivee.classList.remove("est-plein");   /* la nouvelle heure se dévoile (css section 9) */
      setTimeout(function () { voileArrivee.remove(); }, 1600);
    }); });
  }

  /* ================================================================
     3. LA TRANSITION DE DÉPART, au clic sur « Continuer la traversée » (et « Achever » en XII)
        Le menu reste une navigation directe, sans transition (règle validée).
        Le voile dépend de la destination : I→IV ténèbres, IV→VII tempête de sable,
        VII→XI voile de ténèbres, XI→XII lumière dorée du jugement.
     ================================================================ */
  var TYPES = { "veille.html": "tenebres", "realisations.html": "sable", "competences.html": "tenebres", "contact.html": "or" };
  document.addEventListener("click", function (e) {
    var lien = e.target.closest && e.target.closest("a.traversee__lien--suite");
    if (!lien || reduit || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) { return; }
    var cible = (lien.getAttribute("href") || "").split("#")[0];
    var type = TYPES[cible];
    if (!type) { return; }
    var clip = clipPour(cible);   /* section 3b : le clip de cette destination (VII → XI : selon l'état d'Apophis) */
    if (clip && lireVideo(e, lien, clip)) { return; }   /* I → IV, IV → VII, VII → XI et XI → XII : vidéo (section 3b) */
    e.preventDefault();
    try { window.sessionStorage.setItem(CLE_TRANSITION, type); } catch (err) { /* ignoré */ }
    document.documentElement.classList.add("traversee-en-cours");   /* l'interface s'efface (css section 9) */
    var voile = document.createElement("div");
    voile.className = "traversee-voile traversee-voile--" + type;
    voile.setAttribute("aria-hidden", "true");
    document.body.appendChild(voile);
    requestAnimationFrame(function () { voile.classList.add("est-plein"); });
    setTimeout(function () { window.location.href = lien.href; }, 1300);
  });
  /* ================================================================
     3b. LES TRANSITIONS EN VIDÉO (brief docs/consignes-en-cours.md « I → IV — Première traversée »)
        I → IV : clip Gemini de 7,8 s (assets/visuels/animations-douat/transition-i-iv-gemini.mp4),
        muet, sans son, plein écran, cadrage « cover » comme le décor ; il contient déjà la brume
        et le feu de la barque serpentine, et sa dernière image est Ro-Sétaou : la Veille s'ouvre
        dessus, et son titre est révélé par le souffle de sable.
        Sécurités : bouton « Passer la séquence » ; si la lecture échoue ou tarde, la Veille s'ouvre
        directement ; sans JavaScript ou en mouvement réduit, le lien mène directement à la Veille.
     ================================================================ */
  /* IV → VII (ajout 2026-12-13) : clip Gemini de 10 s (transition-iv-vii-gemini.mp4) : Ro-Sétaou,
     une paroi rocheuse passe devant, puis Seth face à Apophis ; sa dernière image est le décor des
     Réalisations (douat-heure-07-apophis-maat-sans-lance.webp). Même mécanique que I → IV. */
  var VIDEOS = {
    "veille.html": "assets/visuels/animations-douat/transition-i-iv-gemini.mp4",
    "realisations.html": "assets/visuels/animations-douat/transition-iv-vii-gemini.mp4",
    /* VII → XI (ajout 2026-12-13) : clip Gemini de 10 s : Seth face à Apophis, un mur de pierre passe
       devant, puis la salle de la pesée du cœur (dernière image = décor des Compétences) */
    "competences.html": "assets/visuels/animations-douat/transition-vii-xi-gemini.mp4",
    /* XI → XII (ajout 2026-12-13) : clip Gemini de 10 s : la balance s'illumine, la lumière dorée
       envahit la salle, un ciel de nuages, puis les Champs de roseaux (dernière image = décor du Contact) */
    "contact.html": "assets/visuels/animations-douat/transition-xi-xii-gemini.mp4"
  };

  /* Images dont la page d'arrivée a besoin dès son premier affichage : la dernière image du clip
     (raccord, css 9e) et le décor. Retour de Yohan (2026-12-12) : au TOUT PREMIER passage, rien n'était
     encore en cache, d'où un bref écran noir entre la vidéo et la Veille. On les télécharge donc
     pendant la vidéo, et on attend qu'elles soient prêtes (2 s au plus) avant d'ouvrir la Veille. */
  var RACCORDS = {
    "veille.html": [
      "assets/visuels/animations-douat/transition-i-iv-derniere-image.webp",
      "assets/visuels/douat-heure-04-ro-setaou.webp"
    ],
    "realisations.html": [
      "assets/visuels/animations-douat/transition-iv-vii-derniere-image.webp",
      "assets/visuels/douat-heure-07-apophis-maat-sans-lance.webp"
    ],
    "competences.html": [
      "assets/visuels/animations-douat/transition-vii-xi-derniere-image.webp",
      "assets/visuels/douat-heure-11-pesee-du-coeur-raccord.webp"
    ],
    "contact.html": [
      "assets/visuels/animations-douat/transition-xi-xii-derniere-image.webp",
      "assets/visuels/douat-heure-12-champs-de-roseaux-khepri-vertical.webp"
    ]
  };

  /* ----- VII → XI : DEUX CLIPS, SELON L'ÉTAT D'APOPHIS (ajout 2026-12-13) -----
     - Apophis encore là (moins de 5 coups, ou disparition pas encore jouée) : clip AVEC le serpent
       (VIDEOS["competences.html"] ci-dessus) ;
     - Apophis vaincu : clip SANS le serpent, qui part du décor « après la victoire »
       (douat-heure-07-sans-apophis.webp).
     Même règle que js/apophis.js pour faire disparaître le serpent : les 5 coups sont portés
     (clés sessionStorage "apophis-blessure-<nom>") ET la disparition a été jouée ("apophis-blessure-fin" = "jouee").
     Les deux clips finissent sur la salle de la pesée, mais leurs dernières images diffèrent un peu :
     chacun a donc la sienne, et la page des Compétences sait laquelle afficher grâce à la clé
     "douat-raccord" (lue par le petit script de son <head>). */
  var APOPHIS_COUPS = ["enquete-soc", "glpi", "stay-shift", "nexi", "radar"];   /* les 5 réalisations (js/apophis.js) */
  var CLE_RACCORD = "douat-raccord";
  function apophisVaincu() {
    try {
      var s = window.sessionStorage;
      if (s.getItem("apophis-blessure-fin") !== "jouee") { return false; }
      return APOPHIS_COUPS.every(function (nom) { return !!s.getItem("apophis-blessure-" + nom); });
    } catch (e) { return false; }   /* sessionStorage refusé : Apophis n'a jamais pu être vaincu */
  }
  var VII_XI_SANS_APOPHIS = {
    src: "assets/visuels/animations-douat/transition-vii-xi-sans-apophis-gemini.mp4",
    images: [
      "assets/visuels/animations-douat/transition-vii-xi-sans-apophis-derniere-image.webp",
      "assets/visuels/douat-heure-11-pesee-du-coeur-raccord.webp"
    ],
    raccord: "vii-xi-sans-apophis"
  };
  /* Le clip à jouer vers une page : { src, images à précharger, raccord } ; null s'il n'y en a pas */
  function clipPour(cible) {
    if (cible === "competences.html" && apophisVaincu()) { return VII_XI_SANS_APOPHIS; }
    if (!VIDEOS[cible]) { return null; }
    return { src: VIDEOS[cible], images: RACCORDS[cible], raccord: "" };
  }
  function prechargerImages(liste) {
    return Promise.all((liste || []).map(function (src) {
      return new Promise(function (ok) {
        var img = new Image();
        img.onload = img.onerror = function () {
          if (img.decode) { img.decode().then(ok, ok); } else { ok(); }
        };
        img.src = src;
      });
    }));
  }

  /* Préchargement : quand le bouton « Continuer » approche de l'écran, le navigateur télécharge déjà le clip */
  var prechargees = {};
  function precharger(src) {
    if (prechargees[src]) { return; }
    var v = document.createElement("video");
    v.preload = "auto"; v.muted = true; v.src = src;
    prechargees[src] = v;
  }
  if (!reduit && "IntersectionObserver" in window) {
    Array.prototype.forEach.call(document.querySelectorAll("a.traversee__lien--suite"), function (a) {
      var cible = (a.getAttribute("href") || "").split("#")[0];
      if (!VIDEOS[cible]) { return; }
      var obs = new IntersectionObserver(function (entrees) {
        /* le clip est choisi au moment où le bouton approche (VII → XI : selon l'état d'Apophis) */
        if (entrees[0].isIntersecting) { obs.disconnect(); precharger(clipPour(cible).src); }
      }, { rootMargin: "0px 0px 600px 0px" });
      obs.observe(a);
    });
  }

  function lireVideo(e, lien, clip) {
    e.preventDefault();
    var parti = false;
    var src = clip.src;
    /* Pendant la vidéo : images de la page d'arrivée et page elle-même téléchargées en avance */
    var imagesPretes = false;
    prechargerImages(clip.images).then(function () { imagesPretes = true; });
    var page = document.createElement("link");
    page.rel = "prefetch"; page.href = lien.href;
    document.head.appendChild(page);
    function partir(type) {
      if (parti) { return; }
      parti = true;
      try {
        window.sessionStorage.setItem(CLE_TRANSITION, type);
        /* quelle dernière image la page d'arrivée doit reprendre (vide = celle par défaut) */
        if (clip.raccord) { window.sessionStorage.setItem(CLE_RACCORD, clip.raccord); }
        else { window.sessionStorage.removeItem(CLE_RACCORD); }
      } catch (err) { /* ignoré */ }
      window.location.href = lien.href;
    }
    document.documentElement.classList.add("traversee-en-cours");   /* l'interface s'efface */
    var bloc = document.createElement("div");
    bloc.className = "traversee-video";
    var video = document.createElement("video");
    video.setAttribute("aria-hidden", "true");
    video.muted = true;                  /* muet : obligatoire pour la lecture automatique */
    video.playsInline = true;            /* iPhone : dans la page, pas en plein écran natif */
    video.setAttribute("playsinline", "");
    video.preload = "auto";
    video.src = src;
    var passer = document.createElement("button");
    passer.type = "button";
    passer.className = "traversee-video__passer";
    passer.textContent = "Passer la séquence";
    passer.addEventListener("click", function () { partir("video"); });
    bloc.appendChild(video);
    bloc.appendChild(passer);
    document.body.appendChild(bloc);
    requestAnimationFrame(function () { bloc.classList.add("est-visible"); });
    passer.focus({ preventScroll: true });

    /* Fin du clip : la vidéo reste figée sur sa dernière image (le navigateur la garde à l'écran
       pendant le chargement de la Veille), puis la Veille reprend cette image et la fond (css 9e) */
    video.addEventListener("ended", function () {
      video.pause();
      if (imagesPretes) { partir("video"); return; }
      /* connexion lente : on reste sur l'image figée jusqu'à ce que le raccord soit prêt (2 s au plus) */
      var attente = setInterval(function () { if (imagesPretes) { clearInterval(attente); partir("video"); } }, 100);
      setTimeout(function () { clearInterval(attente); partir("video"); }, 2000);
    });
    video.addEventListener("error", function () { partir("tenebres"); });  /* fichier introuvable : direct */
    var lecture = video.play();
    if (lecture && lecture.catch) { lecture.catch(function () { partir("tenebres"); }); }
    /* Filet : si le clip ne démarre pas dans les 4 s (réseau lent), ou dure trop, on part quand même */
    var demarre = false;
    video.addEventListener("playing", function () { demarre = true; });
    setTimeout(function () { if (!demarre) { partir("tenebres"); } }, 4000);
    setTimeout(function () { partir("video"); }, 15000);   /* filet : les clips durent tous 10 s au plus (le plus long : 10,0 s) */
    return true;
  }

  /* Retour arrière du navigateur : la page revient du cache, on retire l'état de départ */
  window.addEventListener("pageshow", function (ev) {
    if (!ev.persisted) { return; }
    document.documentElement.classList.remove("traversee-en-cours");
    Array.prototype.forEach.call(document.querySelectorAll(".traversee-voile, .traversee-video"), function (v) { v.remove(); });
  });

  if (reduit || !nomScene) { return; }
  var scene = SCENES[nomScene];

  /* ================================================================
     4. LE CADRAGE « COVER » : image (1672 × 941) → écran
     ================================================================ */
  var echelle = 1, decalX = 0, decalY = 0, vw = 0, vh = 0;
  function cadrer() {
    vw = window.innerWidth; vh = window.innerHeight;
    echelle = Math.max(vw / IMG_L, vh / IMG_H);
    decalX = (vw - IMG_L * echelle) * panActuel;   /* cadrage horizontal (section 0) ; 0,5 = centré */
    decalY = (vh - IMG_H * echelle) / 2;
  }
  function ecranX(x) { return decalX + x * echelle; }
  function ecranY(y) { return decalY + y * echelle; }
  cadrer();

  /* ================================================================
     5. LES DÉFORMATIONS (eau, vent, chaleur) : filtres SVG sur une copie découpée du décor
     ================================================================ */
  var NS = "http://www.w3.org/2000/svg";
  var svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "ambiance-filtres");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", "0"); svg.setAttribute("height", "0");
  /* Réglages par type : fréquence du bruit (x y), amplitude en px, et animation lente de la fréquence */
  var FILTRES = {
    eau:     { freq: ["0.006 0.055", "0.0075 0.068", "0.006 0.055"], echelle: 7,  duree: "9s",  octaves: 2 },
    vent:    { freq: ["0.018 0.004", "0.024 0.006", "0.018 0.004"], echelle: 6,  duree: "6s",  octaves: 1, horizontal: true },
    chaleur: { freq: ["0.03 0.09",   "0.036 0.12",  "0.03 0.09"],   echelle: 4,  duree: "1.6s", octaves: 2 }
  };
  var defs = document.createElementNS(NS, "defs");
  Object.keys(FILTRES).forEach(function (nom) {
    var F = FILTRES[nom];
    var f = document.createElementNS(NS, "filter");
    f.setAttribute("id", "ambiance-" + nom);
    f.setAttribute("x", "0"); f.setAttribute("y", "0"); f.setAttribute("width", "100%"); f.setAttribute("height", "100%");
    var turb = document.createElementNS(NS, "feTurbulence");
    turb.setAttribute("type", "fractalNoise");
    turb.setAttribute("baseFrequency", F.freq[0]);
    turb.setAttribute("numOctaves", String(F.octaves));
    turb.setAttribute("seed", nom === "eau" ? "3" : nom === "vent" ? "8" : "5");
    turb.setAttribute("result", "bruit");
    var anim = document.createElementNS(NS, "animate");   /* le bruit évolue lentement : l'eau « vit » */
    anim.setAttribute("attributeName", "baseFrequency");
    anim.setAttribute("values", F.freq.join(";"));
    anim.setAttribute("dur", F.duree);
    anim.setAttribute("repeatCount", "indefinite");
    turb.appendChild(anim);
    f.appendChild(turb);
    var entree = "bruit";
    if (F.horizontal) {   /* vent : le canal vertical est neutralisé, la déformation est seulement horizontale */
      var cm = document.createElementNS(NS, "feColorMatrix");
      cm.setAttribute("in", "bruit");
      cm.setAttribute("type", "matrix");
      cm.setAttribute("values", "1 0 0 0 0  0 0 0 0 0.5  0 0 0 0 0  0 0 0 1 0");
      cm.setAttribute("result", "bruitH");
      f.appendChild(cm);
      entree = "bruitH";
    }
    var dep = document.createElementNS(NS, "feDisplacementMap");
    dep.setAttribute("in", "SourceGraphic");
    dep.setAttribute("in2", entree);
    dep.setAttribute("scale", String(F.echelle));
    dep.setAttribute("xChannelSelector", "R");
    dep.setAttribute("yChannelSelector", "G");
    f.appendChild(dep);
    defs.appendChild(f);
  });
  svg.appendChild(defs);
  document.body.appendChild(svg);

  var calquesZones = scene.zones.map(function (z) {
    var d = document.createElement("div");
    d.className = "ambiance-zone ambiance-zone--" + z.type;
    d.setAttribute("aria-hidden", "true");
    d.style.filter = "url(#ambiance-" + z.type + ")";
    document.body.appendChild(d);
    return { el: d, zone: z };
  });
  function decouperZones() {
    var amplitude = 10;   /* marge pour que la déformation ne laisse pas de bord vide */
    calquesZones.forEach(function (c) {
      var pts = c.zone.points.map(function (p) { return ecranX(p[0]).toFixed(1) + "px " + ecranY(p[1]).toFixed(1) + "px"; });
      c.el.style.clipPath = "polygon(" + pts.join(",") + ")";
      c.el.style.webkitClipPath = c.el.style.clipPath;
      c.el.style.setProperty("--ambiance-marge", amplitude + "px");
    });
  }
  decouperZones();

  /* ================================================================
     6. LUMIÈRES ET PARTICULES : une toile fixe, derrière le texte
     ================================================================ */
  var toile = document.createElement("canvas");
  toile.className = "ambiance-toile";
  toile.setAttribute("aria-hidden", "true");
  document.body.appendChild(toile);
  var ctx = toile.getContext("2d");
  var dpr = 1;
  function dimensionner() {
    cadrer();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    toile.width = Math.round(vw * dpr); toile.height = Math.round(vh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    decouperZones();
  }
  dimensionner();
  window.addEventListener("resize", dimensionner);

  function hasard(a, b) { return a + Math.random() * (b - a); }

  /* Création d'une particule selon son type (positions dans l'image d'origine) */
  function naitre(src, p, auDemarrage) {
    var z = src.zone, pt;
    p.type = src.type; p.age = 0;
    switch (src.type) {
      case "poussiere":   /* grain qui dérive lentement, monte et redescend */
        p.x = hasard(z[0], z[2]); p.y = hasard(z[1], z[3]);
        p.vx = hasard(2, 7); p.vy = hasard(-2.5, 1.5); p.r = hasard(0.6, 1.7);
        p.vie = hasard(7, 14); p.alpha = hasard(0.35, 0.75); p.couleur = src.couleur; break;
      case "eclats":      /* reflet qui scintille sur l'eau, sur la colonne du soleil */
        var t = Math.random();
        p.y = z[1] + (z[3] - z[1]) * t;
        p.x = (z[0] + z[2]) / 2 + hasard(-1, 1) * (z[2] - z[0]) / 2 * (0.4 + t);
        p.vx = hasard(-1.5, 1.5); p.vy = 0; p.r = hasard(0.8, 2.2) * (0.6 + t * 0.6);
        p.vie = hasard(0.8, 2.4); p.alpha = hasard(0.5, 1); p.couleur = "255,215,150"; break;
      case "brume":       /* nappe de brume très douce, glisse au ras de l'eau */
        p.x = hasard(z[0], z[2]); p.y = hasard(z[1], z[3]);
        p.vx = hasard(3, 8); p.vy = 0; p.r = hasard(60, 130);
        p.vie = hasard(14, 24); p.alpha = hasard(0.05, 0.1); p.couleur = "210,170,140"; break;
      case "braises":     /* braise qui monte d'une flamme en vacillant */
        pt = src.points[Math.floor(Math.random() * src.points.length)];
        p.x = pt[0] + hasard(-14, 14); p.y = pt[1] + hasard(-6, 6);
        p.vx = hasard(-6, 10); p.vy = hasard(-38, -16); p.r = hasard(0.8, 2);
        p.vie = hasard(1.4, 3.4); p.alpha = hasard(0.6, 1); p.couleur = Math.random() < 0.5 ? "255,170,70" : "255,110,40"; break;
      case "sable":       /* volute de sable : traînée allongée qui file au ras du sol */
        p.x = hasard(z[0], z[2]); p.y = hasard(z[1], z[3]);
        p.vx = hasard(14, 30); p.vy = hasard(-3, 1); p.r = hasard(18, 46);
        p.vie = hasard(3, 6); p.alpha = hasard(0.08, 0.16); p.couleur = "205,150,95"; break;
      case "faisceau":    /* poussière dorée qui flotte dans le rayon de lumière */
        p.y = hasard(z[1], z[3]);
        var largeurRayon = 60 + (p.y - z[1]) * 0.55;
        p.x = z[0] + (z[2] - z[0]) * 0.55 - (p.y - z[1]) * 0.35 + hasard(-1, 1) * largeurRayon / 2;
        p.vx = hasard(-2, 2); p.vy = hasard(1, 4); p.r = hasard(0.6, 1.6);
        p.vie = hasard(6, 12); p.alpha = hasard(0.4, 0.9); p.couleur = "255,222,160"; break;
    }
    if (auDemarrage) { p.age = Math.random() * p.vie; }   /* pas d'« éclosion » simultanée au chargement */
    return p;
  }

  var particules = [];
  scene.sources.forEach(function (src) {
    var n = vw < 700 ? Math.ceil(src.nombre * 0.6) : src.nombre;   /* moins de particules sur téléphone */
    for (var i = 0; i < n; i++) { particules.push({ src: src, p: naitre(src, {}, true) }); }
  });

  /* Halo doux, pré-dessiné une fois (plus rapide que de recréer un dégradé à chaque image) */
  var halo = (function () {
    var c = document.createElement("canvas"); c.width = c.height = 64;
    var b = c.getContext("2d"), g = b.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.4, "rgba(255,255,255,.45)"); g.addColorStop(1, "rgba(255,255,255,0)");
    b.fillStyle = g; b.fillRect(0, 0, 64, 64); return c;
  })();

  var precedent = null, enPause = false, panDessine = panActuel;
  document.addEventListener("visibilitychange", function () {
    enPause = document.hidden;
    if (!enPause) { precedent = null; requestAnimationFrame(image); }
  });

  function image(maintenant) {
    if (enPause) { return; }
    var dt = precedent === null ? 0.016 : Math.min((maintenant - precedent) / 1000, 0.05);
    precedent = maintenant;
    var t = maintenant / 1000;
    /* Le cadrage a bougé (gyroscope ou défilement, section 0) : on recale lumières, particules et zones */
    if (panActuel !== panDessine) { panDessine = panActuel; cadrer(); decouperZones(); }
    ctx.clearRect(0, 0, vw, vh);
    /* Scène liée à un élément (Apophis) : les particules suivent son opacité et disparaissent avec lui */
    var force = 1;
    if (scene.lie) {
      var lie = document.querySelector(scene.lie);
      force = lie ? parseFloat(window.getComputedStyle(lie).opacity) : 1;
      if (!(force >= 0)) { force = 1; }
    }

    /* b. Les lumières qui respirent (mode « lighter » : elles éclairent sans masquer) */
    ctx.globalCompositeOperation = "lighter";
    scene.lueurs.forEach(function (L, i) {
      var phase = (t / L.periode + i * 0.37) * Math.PI * 2;
      var niveau;
      if (L.battement) {          /* cœur : deux battements rapprochés, puis repos */
        var c = (t / L.periode) % 1;
        niveau = Math.max(Math.exp(-Math.pow((c - 0.12) / 0.05, 2)), 0.7 * Math.exp(-Math.pow((c - 0.32) / 0.06, 2)));
        niveau = 0.25 + 0.75 * niveau;
      } else if (L.vacille) {     /* flamme : vacillement irrégulier */
        niveau = 0.62 + 0.22 * Math.sin(phase) + 0.12 * Math.sin(phase * 2.7 + 1.3) + 0.06 * Math.sin(phase * 6.1);
      } else {                    /* respiration lente */
        niveau = 0.6 + 0.4 * Math.sin(phase);
      }
      var r = L.r * echelle * (L.vacille ? 1 + 0.05 * Math.sin(phase * 3.3) : 1);
      ctx.globalAlpha = Math.max(0, L.force * niveau);
      ctx.drawImage(tinte(L.couleur), ecranX(L.x) - r, ecranY(L.y) - r, r * 2, r * 2);
    });

    /* c. Les particules */
    for (var i = 0; i < particules.length; i++) {
      var q = particules[i], p = q.p;
      p.age += dt;
      if (p.age >= p.vie) { naitre(q.src, p, false); }
      var k = p.age / p.vie;
      var fondu = Math.min(k * 5, 1) * Math.min((1 - k) * 4, 1);    /* apparaît puis s'éteint en douceur */
      p.x += p.vx * dt; p.y += p.vy * dt;
      var ox = 0, oy = 0, a = p.alpha * fondu;
      if (p.type === "poussiere" || p.type === "faisceau") { ox = Math.sin(t * 0.7 + i) * 3; oy = Math.cos(t * 0.5 + i * 1.3) * 2; }
      if (p.type === "braises") { ox = Math.sin(t * 5 + i) * 2.5; p.vy *= 0.995; }
      if (p.type === "eclats") { a *= 0.5 + 0.5 * Math.sin(t * 9 + i * 2.1); }
      var x = ecranX(p.x) + ox, y = ecranY(p.y) + oy, r = p.r * Math.max(echelle, 0.6);
      ctx.globalAlpha = Math.max(0, a * force);
      if (p.type === "brume" || p.type === "sable") {
        ctx.globalCompositeOperation = "source-over";
        var w = r * (p.type === "sable" ? 3.2 : 2.6), h = r * (p.type === "sable" ? 0.35 : 0.5);
        ctx.drawImage(tinte(p.couleur), x - w, y - h, w * 2, h * 2);
        ctx.globalCompositeOperation = "lighter";
      } else {
        ctx.drawImage(tinte(p.couleur), x - r * 2, y - r * 2, r * 4, r * 4);
      }
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    requestAnimationFrame(image);
  }

  /* Un halo par couleur, mis en cache */
  var cacheTeintes = {};
  function tinte(couleur) {
    if (cacheTeintes[couleur]) { return cacheTeintes[couleur]; }
    var c = document.createElement("canvas"); c.width = c.height = 64;
    var b = c.getContext("2d");
    b.drawImage(halo, 0, 0);
    b.globalCompositeOperation = "source-in";
    b.fillStyle = "rgb(" + couleur + ")"; b.fillRect(0, 0, 64, 64);
    cacheTeintes[couleur] = c;
    return c;
  }

  requestAnimationFrame(image);
})();
