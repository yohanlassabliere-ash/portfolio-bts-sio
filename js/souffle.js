/* ================================================================
   FICHIER : js/souffle.js
   RÔLE    : le SOUFFLE DE SABLE qui révèle les textes, sur toutes les pages.
             Une rafale de grains et de filaments traverse chaque bloc de texte de gauche à droite ;
             le texte apparaît exactement là où la poussière est déjà passée, et les dernières
             lettres se révèlent dans son sillage.
   AUTEUR  : Yohan Lassablière (code intégré avec Claude, 2026-12-12)
   SOURCE  : prototype validé par Yohan « apercu-poussiere-douat-filaments.html » (brief
             docs/consignes-en-cours.md, « Révélation des titres — poussière en filaments »).
             Les réglages de la poussière (nombre de grains, vitesses, tourbillons, couleurs)
             sont repris du prototype à l'identique.
   LIÉ À   : chargé (defer) sur toutes les pages ; css/immersion.css section 8 (neutralise les
             anciens effets CSS quand ce script tourne).

   QUI EST RÉVÉLÉ, ET QUAND (demande de Yohan : « tout le texte, paragraphe par paragraphe ») :
     1. Les TITRES de l'étape (heure + titre h1) : une seule rafale, au chargement.
        Sur l'accueil, la rafale attend que la porte soit ouverte et la lumière dissipée
        (classe "textes-visibles" posée par js/accueil.js).
     2. Chaque BLOC du contenu (paragraphe, sous-titre, liste, tableau, figure, lien de traversée,
        pied de page) : sa propre rafale, au moment où il entre à l'écran en faisant défiler.
        Un gros bloc n'est jamais révélé d'un coup avec les autres : c'est bloc par bloc.

   ACCESSIBILITÉ ET SÉCURITÉ
     - Rien n'est caché sans JavaScript ni en mouvement réduit : tout s'affiche normalement.
     - Le texte masqué reste lu par les lecteurs d'écran (seul l'affichage est masqué).
     - Si un lien caché reçoit le focus au clavier, son bloc s'affiche aussitôt.
     - Le menu n'est jamais concerné. Le dessin passe sous le menu et sous la porte.
     - Filet de sécurité : au bout de 3 s, un bloc est forcément entièrement visible.
   ================================================================ */

(function () {
  "use strict";

  var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canvas = document.createElement("canvas");
  var ctx = canvas.getContext && canvas.getContext("2d");
  if (reduit || !ctx || !document.body.classList.contains("immersif")) { return; }

  /* Ce script prend le relais des anciens effets CSS (css/immersion.css section 8) */
  document.documentElement.classList.add("souffle-js");

  /* ---------- 1. LA TOILE DE DESSIN : fixée sur tout l'écran, ne capte aucun clic ---------- */
  canvas.className = "souffle-toile";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  var dpr = 1, largeur = 0, hauteur = 0;
  function dimensionner() {
    dpr = Math.min(window.devicePixelRatio || 1, Math.min(window.innerWidth, window.innerHeight) < 700 ? 1.25 : 2);
    largeur = window.innerWidth; hauteur = window.innerHeight;
    canvas.width = Math.round(largeur * dpr); canvas.height = Math.round(hauteur * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  dimensionner();
  window.addEventListener("resize", dimensionner);

  /* Le « tampon » d'un grain : un petit nuage ambré, flou sur les bords (identique au prototype) */
  var tampon = (function () {
    var c = document.createElement("canvas"); c.width = c.height = 96;
    var b = c.getContext("2d"), g = b.createRadialGradient(48, 48, 0, 48, 48, 48);
    g.addColorStop(0, "rgba(218,167,107,.9)");
    g.addColorStop(0.35, "rgba(205,152,91,.58)");
    g.addColorStop(1, "rgba(179,113,62,0)");
    b.fillStyle = g; b.fillRect(0, 0, 96, 96);
    return c;
  })();

  /* TÉLÉPHONE (retour de Yohan, 2026-12-12 : trop long et saccadé) : rafale plus courte, 70 % des
     grains (section 2) et une toile moins fine, pour garder un mouvement fluide sur un petit processeur. */
  var TELEPHONE = Math.min(window.innerWidth, window.innerHeight) < 700;
  var DUREE = TELEPHONE ? 1.1 : 1.55;   /* secondes pour qu'une rafale traverse son bloc (prototype : 1,9) */
  var RAPPORT = DUREE / 1.9;         /* rapport appliqué à tous les temps du prototype */
  var MASQUE_CACHE = "linear-gradient(transparent, transparent)";
  function masquer(el, valeur) { el.style.webkitMaskImage = valeur; el.style.maskImage = valeur; }
  function borner(v, min, max) { return Math.max(min, Math.min(max, v)); }

  /* ---------- 2. UNE RAFALE : la poussière traverse un groupe d'éléments ----------
     elements : les lignes à révéler ensemble (titres) ou un seul bloc (paragraphe…). */
  var rafales = [];
  var animation = 0;

  function lancerRafale(elements, estTitre) {
    var sy = window.scrollY, sx = window.scrollX;
    var boites = elements.map(function (el) {
      var r = el.getBoundingClientRect();
      /* coordonnées dans la PAGE : la rafale suit le texte si l'on fait défiler pendant l'effet */
      return { x: r.left + sx, y: r.top + sy, w: r.width, h: r.height, front: -100, el: el, fini: false };
    }).filter(function (b) { return b.w > 0 && b.h > 0; });
    if (!boites.length) { elements.forEach(function (el) { masquer(el, ""); }); return; }

    var origine = Math.min.apply(null, boites.map(function (b) { return b.x; })) - 95;
    var droite = Math.max.apply(null, boites.map(function (b) { return b.x + b.w; }));
    var haut = boites[0].y, bas = boites[boites.length - 1].y + boites[boites.length - 1].h;
    var h = Math.max(bas - haut, 1);
    /* DUREE : le prototype traversait en 1,9 s ; légèrement accéléré à 1,55 s (retour de Yohan, 2026-12-12).
       Tous les temps de la rafale suivent ce rapport (RAPPORT = 1,55 / 1,9). */
    var vitesse = (droite - origine + 110) / DUREE;

    /* Nombre de grains : 785 dans le prototype validé (apercu-poussiere-douat-filaments.html, trois lignes
       de titre). Consigne de GPT validée par Yohan (2026-12-13) : la rafale du TITRE reçoit toujours ses
       785 grains (avant : selon sa surface, souvent moins) ; un bloc de texte en reçoit selon sa taille.
       Téléphone : 70 % des grains (avant : 45 %, jugé trop clairsemé). */
    var surface = (droite - origine) * h;
    /* Encore plus dense (retour de Yohan, 2026-12-13) : DENSITE multiplie tout (1 = prototype). */
    var DENSITE = 1.5;
    var base = (estTitre ? 785 : borner(surface / 260, 260, 785)) * DENSITE;
    var nombre = Math.round(base * (TELEPHONE ? 0.7 : 1));
    var graine = 33948 + rafales.length * 7919;
    function hasard() { graine = (Math.imul(graine, 1664525) + 1013904223) >>> 0; return graine / 4294967296; }
    var seuilFin = Math.round(nombre * 0.44);       /* 345 / 785 dans le prototype : gros flocons, puis grains fins */
    var grains = [];
    for (var i = 0; i < nombre; i++) {
      var fin = i > seuilFin;
      var bande = hasard() < 0.61 ? 0.37 : 0.68;
      grains.push({
        depart: 0.68 * RAPPORT * Math.pow(hasard(), 1.37),
        y: borner(bande + (hasard() + hasard() - 1) * 0.44, 0, 1),
        vx: vitesse * (0.88 + hasard() * 0.23),
        vy: (hasard() - 0.48) * (fin ? 23 : 42),
        phase: hasard() * Math.PI * 2,
        rayon: fin ? 0.4 + hasard() * 0.65 : 4 + hasard() * 12,
        /* gros flocons 1,5 fois plus opaques que le prototype (0,026 + 0,067) : nuage plus épais (2026-12-13) */
        opacite: fin ? 0.11 + hasard() * 0.26 : 0.039 + hasard() * 0.1,
        vie: (1.04 + hasard() * 1.35) * RAPPORT,
        fin: fin
      });
    }
    boites.forEach(function (b) { masquer(b.el, MASQUE_CACHE); });
    rafales.push({ boites: boites, grains: grains, origine: origine, haut: haut, h: h, vitesse: vitesse, debut: null });
    if (!animation) { animation = requestAnimationFrame(dessiner); }
  }

  /* ---------- 3. LE DESSIN, image par image (toutes les rafales en cours) ---------- */
  function dessiner(maintenant) {
    var sy = window.scrollY, sx = window.scrollX;
    ctx.clearRect(0, 0, largeur, hauteur);
    for (var r = rafales.length - 1; r >= 0; r--) {
      var R = rafales[r];
      if (R.debut === null) { R.debut = maintenant; }
      var t = (maintenant - R.debut) / 1000;
      var traverses = R.boites.map(function () { return []; });

      for (var i = 0; i < R.grains.length; i++) {
        var p = R.grains[i], age = t - p.depart;
        if (age <= 0 || age >= p.vie) { continue; }
        /* Un vent commun pousse les grains ; les plus fins montent, les plus gros retombent (prototype) */
        var k = 1 - Math.exp(-age / RAPPORT * 3.1);
        var x = R.origine + p.vx * age + Math.sin(p.phase + age * 6) * k * 8;
        var remous = R.h * (0.13 * Math.sin((x - R.origine) / 103 + p.y * 5) + 0.047 * Math.sin(x / 32 + p.phase)) * k;
        var y = R.haut + R.h * p.y + remous + p.vy * age + (p.fin ? 15 : -8) * age * age;
        var a = p.opacite * Math.min(age * 11, 1) * Math.pow(1 - age / p.vie, 0.8);
        var rayon = p.rayon * (p.fin ? 1 : 1 + age * 0.48);
        ctx.globalAlpha = a;
        ctx.drawImage(tampon, x - sx - rayon * 1.72, y - sy - rayon * 0.64, rayon * 3.44, rayon * 1.28);
        if (p.fin && a > 0.031) {
          for (var b = 0; b < R.boites.length; b++) {
            var B = R.boites[b];
            if (y >= B.y - 14 && y <= B.y + B.h + 14) { traverses[b].push(x); }
          }
        }
      }
      ctx.globalAlpha = 1;

      /* Le texte se révèle là où la poussière fine est passée (69e centile des grains observés) */
      var tousFinis = true;
      R.boites.forEach(function (B, n) {
        if (B.fini) { return; }
        var ech = traverses[n];
        if (ech.length > 7) {
          ech.sort(function (u, v) { return u - v; });
          B.front = Math.max(B.front, ech[Math.floor(ech.length * 0.69)] - B.x);
        }
        if (t > 2.05 * RAPPORT) { B.front = Math.max(B.front, R.origine + R.vitesse * (t - 0.13 * RAPPORT) - B.x); }
        if (B.front >= B.w + 17 || t > 3 * RAPPORT) { masquer(B.el, ""); B.fini = true; return; }
        tousFinis = false;
        masquer(B.el, "linear-gradient(90deg, #000 " + (B.front - 17) + "px, transparent " + B.front + "px)");
      });
      if (t >= 2.65 * RAPPORT && tousFinis) { rafales.splice(r, 1); }
    }
    if (rafales.length) { animation = requestAnimationFrame(dessiner); }
    else { ctx.clearRect(0, 0, largeur, hauteur); animation = 0; }
  }

  /* ---------- 4. QUOI RÉVÉLER ---------- */
  var titres = Array.prototype.slice.call(document.querySelectorAll(
    "body > header .heure, body > header h1, .panorama .heure, .panorama h1, main > .heure, main > h1"));

  /* Les blocs : tout élément de texte du contenu et du pied de page, sans doublon
     (un paragraphe dans une liste suit sa liste ; les titres sont déjà traités). */
  /* Ajout 2026-12-13 (retours de Yohan) : chaque compétence dépliable (main details) est révélée par
     son propre nuage, une par une comme des paragraphes (et non toute la liste d'un seul bloc) ;
     les formulaires (main form) aussi. */
  var SELECTEUR_BLOCS = "main p, main h2, main h3, main ul, main ol, main dl, main table, main figure, main .traversee, main details, main form, footer p";
  var blocs = Array.prototype.slice.call(document.querySelectorAll(SELECTEUR_BLOCS)).filter(function (el) {
    if (titres.indexOf(el) !== -1) { return false; }
    if (el.closest(".menu, .porte, .decor-scene")) { return false; }
    var parent = el.parentElement && el.parentElement.closest("main ul, main ol, main dl, main table, main figure, main .traversee, main details, main form, main p");
    return !parent;
  });

  /* Tout est caché d'emblée (titres et blocs) : il n'y a pas de clignotement avant la rafale */
  titres.concat(blocs).forEach(function (el) { masquer(el, MASQUE_CACHE); el.setAttribute("data-souffle", "attente"); });

  function reveler(el, groupe) {
    var liste = (groupe || [el]).filter(function (e) { return e.getAttribute("data-souffle") === "attente"; });
    if (!liste.length) { return; }
    liste.forEach(function (e) { e.setAttribute("data-souffle", "fait"); });
    lancerRafale(liste, !!groupe);   /* groupe = les lignes du titre (section 5) */
  }

  /* Clavier : un lien encore caché qui reçoit le focus fait apparaître son bloc tout de suite */
  document.addEventListener("focusin", function (e) {
    var el = e.target.closest && e.target.closest("[data-souffle='attente']");
    if (el) { el.setAttribute("data-souffle", "fait"); masquer(el, ""); }
  });

  /* Impression (ou enregistrement en PDF) : tout le texte est montré, même ce qui n'a pas défilé */
  window.addEventListener("beforeprint", function () {
    titres.concat(blocs).forEach(function (el) { el.setAttribute("data-souffle", "fait"); masquer(el, ""); });
  });

  /* Les blocs se révèlent en entrant à l'écran, l'un après l'autre (180 ms d'écart) */
  var file = [], minuterie = 0;
  function enchainer() {
    var el = file.shift();
    if (el) { reveler(el); }
    minuterie = file.length ? setTimeout(enchainer, 180) : 0;
  }
  function ajouterALaFile(el) { if (file.indexOf(el) === -1) { file.push(el); } if (!minuterie) { enchainer(); } }

  function demarrer() {
    if (titres.length) { reveler(null, titres); }
    var observateur = "IntersectionObserver" in window ? new IntersectionObserver(function (entrees) {
      entrees.forEach(function (en) {
        if (en.isIntersecting) { observateur.unobserve(en.target); ajouterALaFile(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }) : null;
    /* Les blocs déjà visibles partent juste après les titres */
    setTimeout(function () {
      blocs.forEach(function (el) {
        if (observateur) { observateur.observe(el); } else { reveler(el); }
      });
    }, titres.length ? 650 : 0);
  }

  /* ---------- 5. DÉPART : tout de suite, ou après la porte sur l'accueil ---------- */
  var panorama = document.querySelector(".panorama");
  var porteVisible = panorama && document.querySelector(".porte") &&
                     document.documentElement.classList.contains("js") &&
                     !document.documentElement.classList.contains("intro-vue");
  if (porteVisible && !panorama.classList.contains("textes-visibles")) {
    var attente = new MutationObserver(function () {
      if (panorama.classList.contains("textes-visibles")) { attente.disconnect(); demarrer(); }
    });
    attente.observe(panorama, { attributes: true, attributeFilter: ["class"] });
  } else {
    /* Quand démarrer :
       - arrivée normale : 250 ms, le temps que le décor s'affiche ;
       - après la vidéo I → IV : 1,5 s, fin du fondu de raccord (css/immersion.css 9e) ;
       - après un voile de transition (ténèbres, sable, or : js/ambiance.js section 2) : 1,1 s.
         Retour de Yohan (2026-12-13) : sans cette attente, le nuage de sable du titre jouait SOUS
         le voile qui se retire (voile au-dessus de la toile), et restait presque invisible.
         Ce script passe avant js/ambiance.js : il lit le type de transition avant qu'il soit effacé. */
    var transition = null;
    try { transition = window.sessionStorage.getItem("douat-transition"); } catch (e) { /* ignoré */ }
    var reduitArrivee = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var delai = 250;
    if (document.documentElement.classList.contains("arrivee-video")) { delai = 1500; }
    else if (transition && transition !== "video" && !reduitArrivee) { delai = 1100; }
    setTimeout(demarrer, delai);
  }
})();
