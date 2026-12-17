/* ================================================================
   FICHIER : js/apophis.js
   RÔLE    : VIIe heure, l'affrontement contre Apophis.
             Chaque réalisation choisie porte un coup au serpent : une fissure s'ouvre sur lui,
             sa tête recule, il s'affaiblit ; au dernier coup, il disparaît.
   AUTEUR  : Yohan Lassablière (code intégré avec Claude, 2026-12-12)
   LIÉ À   : realisations.html (décor, 5 fissures, liens a.projet)
             les cinq fiches (data-blessure sur <body>) : "enquete-soc", "glpi", "stay-shift", "nexi", "radar"
             css/immersion.css, section 7 (positions, éclat, dissipation)
             ressources de Work : assets/visuels/apophis/effets/README.md

   DÉROULÉ (décidé avec Yohan, 2026-12-12)
     1. LE COUP EST PORTÉ AU CLIC sur une réalisation de la liste : la fissure court de la base au
        sommet, la tête recule, Apophis s'affaiblit (−10 % d'opacité) ; la fiche s'ouvre 0,95 s après.
        Une réalisation déjà frappée s'ouvre tout de suite (pas de second coup).
     2. AU RETOUR sur la liste, les cicatrices sont toutes là : 1 fiche vue = 1 fissure, 2 = 2, etc.
        Elles restent aussi quand on revient dans la VIIe heure depuis une autre étape ou qu'on recharge.
     3. AU RETOUR APRÈS LE DERNIER COUP : Apophis disparaît sous les yeux (2,5 s) dans la dissipation
        de particules (dissipation-apophis.svg). Ensuite, il reste disparu.
     4. Fiche ouverte sans passer par la liste (lien direct) : le coup est noté sur la fiche
        ("portee") et joué au retour sur la liste, avec la fissure qui court.
     5. NOUVEAU CYCLE (Apophis intact, sans cicatrice) : en rechargeant la liste ou l'accueil (F5), ou en ouvrant un nouvel onglet.
     Mémoire : sessionStorage (propre à l'onglet).

   LA TÊTE QUI RECULE, SANS IMAGE FANTÔME (retour de Yohan, 2026-12-12)
     Déplacer un morceau d'image laissait voir l'original dessous (double trace). On ne déplace plus
     rien : une copie OPAQUE de la zone de la tête est DÉFORMÉE par un filtre SVG (feDisplacementMap).
     La déformation est maximale sur la tête et nulle sur les bords de la zone : la copie recouvre
     exactement l'original et se raccorde sans couture. Même principe, en continu, pour la
     respiration des anneaux.

   MÉMOIRE (clés sessionStorage "apophis-blessure-...")
     "<nom>" = "vue"     : coup porté et montré  → cicatrice
     "<nom>" = "portee"  : coup noté sur une fiche, pas encore montré → fissure qui court au retour
     "fin"   = "a-jouer" : le dernier coup est porté, la disparition reste à montrer ; puis "jouee"
   Si sessionStorage est refusé (mode privé strict), rien ne casse : les liens s'ouvrent normalement.
   ================================================================ */

(function () {
  "use strict";

  var PREFIXE = "apophis-blessure-";
  var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function lire(cle) { try { return window.sessionStorage.getItem(PREFIXE + cle); } catch (e) { return null; } }
  function ecrire(cle, valeur) { try { window.sessionStorage.setItem(PREFIXE + cle, valeur); } catch (e) { /* ignoré */ } }

  /* --- 0. Recharger N'IMPORTE QUELLE PAGE (F5) = nouveau cycle (demande de Yohan, 2026-12-13 ;
     avant : seulement l'accueil et la liste). Apophis sera intact à la prochaine entrée en VIIe heure.
     Ce script est chargé par les 10 pages du site. --- */
  var recharge = estUnRechargement();
  if (recharge) { nouveauCycle(); }
  /* --- 1. Sur une fiche : noter le coup s'il n'a pas déjà été porté depuis la liste --- */
  var fiche = document.body && document.body.getAttribute("data-blessure");
  /* Fiche ouverte depuis la page Compétences (?depuis=c1…, js/retour.js) : on n'est pas dans
     la VIIe heure, aucun coup n'est porté à Apophis (2026-12-13). */
  var depuisCompetences = /[?&]depuis=c[1-6]\b/.test(window.location.search);
  /* Une fiche RECHARGÉE (F5) ne compte pas de coup : le cycle vient de repartir à zéro */
  if (fiche && !depuisCompetences && !recharge && !lire(fiche)) { ecrire(fiche, "portee"); }

  /* --- 1b. Sur une fiche : le décor montre Apophis TEL QU'IL EST (retour de Yohan, 2026-12-12) ---
     Mêmes calques que sur la liste (css/immersion.css section 7), construits ici : chaque
     cicatrice déjà portée, y compris celle de la fiche ouverte, et l'opacité correspondante.
     Image fixe : pas d'animation pendant la lecture. */
  var FISSURES = [
    ["enquete-soc", "blessure-enquete-soc-hd.png"], ["glpi", "blessure-enquete-soc-hd.png"],
    ["stay-shift", "blessure-nexi-hd.png"], ["nexi", "blessure-nexi-hd.png"], ["radar", "blessure-nexi-hd.png"]
  ];
  if (fiche && document.body.classList.contains("fond-apophis")) {
    var scene = document.createElement("div");
    scene.className = "decor-scene decor-scene--fiche";
    scene.setAttribute("aria-hidden", "true");
    var html = '<div class="decor-scene__cadre"><div class="decor-scene__apophis">' +
      '<img class="apophis-veille" src="assets/visuels/apophis/effets/veille-apophis.svg" alt="">';
    var coups = 0;
    FISSURES.forEach(function (f) {
      var porte = !!lire(f[0]);
      if (porte) { coups++; }
      html += '<img class="blessure blessure--' + f[0] + (porte ? " est-infligee" : "") + '" src="assets/visuels/apophis/effets/' + f[1] + '" alt="">';
    });
    html += "</div></div>";
    scene.innerHTML = html;
    /* Opacité comme sur la liste ; au dernier coup, Apophis reste visible (à 60 %) : sa disparition
       se joue au retour sur la liste, pour être vue. */
    scene.querySelector(".decor-scene__apophis").style.opacity = String(coups >= FISSURES.length && lire("fin") === "jouee" ? 0 : 1 - 0.1 * Math.min(coups, FISSURES.length - 1));
    document.body.insertBefore(scene, document.body.firstChild);
    return;
  }

  var decor = document.querySelector(".decor-scene");
  if (!decor) { return; }   /* pas la liste : rien d'autre à faire */
  var apophis = decor.querySelector(".decor-scene__apophis");
  var cadre = decor.querySelector(".decor-scene__cadre");
  var blessures = Array.prototype.slice.call(decor.querySelectorAll(".blessure[data-blessure]"));
  var total = blessures.length;   /* 5 réalisations = 5 coups */

  /* Lien de la liste → nom de la blessure (le même que data-blessure sur la fiche) */
  var LIENS = {
    "realisation-enquete-soc.html": "enquete-soc",
    "realisation-glpi.html": "glpi",
    "realisation-stay-shift.html": "stay-shift",
    "realisation-nexi-infection.html": "nexi",
    "realisation-radar-evenements.html": "radar"
  };

  function coupsPortes() {
    var n = 0;
    blessures.forEach(function (img) { if (lire(img.getAttribute("data-blessure"))) { n++; } });
    return n;
  }
  /* Opacité d'Apophis : −10 % par coup, 0 quand tout est vu (5 réalisations : 1 ; 0,9 ; … ; 0,6 ; puis 0) */
  function opacitePour(coups) { return coups >= total ? 0 : 1 - 0.1 * coups; }

  function poserOpacite(valeur, animer) {
    if (!animer) {
      apophis.style.transition = "none";
      apophis.style.opacity = String(valeur);
      void apophis.offsetWidth;          /* applique tout de suite, sans transition */
      apophis.style.transition = "";
    } else {
      apophis.style.opacity = String(valeur);   /* la transition CSS (section 7) fait l'effacement */
    }
  }

  /* ================================================================
     2. DÉFORMATIONS SANS FANTÔME : tête (au coup) et anneaux (respiration)
        Zones en coordonnées de l'image 1672 × 941 : x, y, largeur, hauteur,
        et le centre/rayon de la déformation dans la zone (fractions de 0 à 1).
     ================================================================ */
  var ZONES = {
    tete:    { x: 800, y: 200, l: 450, h: 440, cx: 0.44, cy: 0.48, r: 0.38, rouge: 92, vert: 150 },   /* recule vers la droite et le haut */
    anneaux: { x: 555, y: 522, l: 840, h: 215, cx: 0.5,  cy: 0.5,  r: 0.45, rouge: 128, vert: 150 }   /* se soulèvent un peu */
  };
  var NS = "http://www.w3.org/2000/svg";
  var echelles = {};

  function carteDeDeplacement(z) {
    /* Une image dégradée : neutre (gris 128) sur les bords, décalage maximal au centre de la déformation */
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100' preserveAspectRatio='none'>" +
      "<defs><radialGradient id='g' cx='" + z.cx + "' cy='" + z.cy + "' r='" + z.r + "'>" +
      "<stop offset='0' stop-color='rgb(" + z.rouge + "," + z.vert + ",128)'/>" +
      "<stop offset='1' stop-color='rgb(128,128,128)'/></radialGradient></defs>" +
      "<rect width='100' height='100' fill='rgb(128,128,128)'/><rect width='100' height='100' fill='url(#g)'/></svg>";
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  if (!reduit && apophis) {
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "ambiance-filtres");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", "0"); svg.setAttribute("height", "0");
    var defs = document.createElementNS(NS, "defs");
    Object.keys(ZONES).forEach(function (nom) {
      var z = ZONES[nom];
      var f = document.createElementNS(NS, "filter");
      f.setAttribute("id", "apophis-" + nom);
      f.setAttribute("x", "0"); f.setAttribute("y", "0"); f.setAttribute("width", "1"); f.setAttribute("height", "1");
      f.setAttribute("color-interpolation-filters", "sRGB");   /* sinon le gris 128 ne serait pas « neutre » */
      var img = document.createElementNS(NS, "feImage");
      img.setAttribute("href", carteDeDeplacement(z));
      img.setAttribute("preserveAspectRatio", "none");
      img.setAttribute("result", "carte");
      var dep = document.createElementNS(NS, "feDisplacementMap");
      dep.setAttribute("in", "SourceGraphic");
      dep.setAttribute("in2", "carte");
      dep.setAttribute("scale", "0");
      dep.setAttribute("xChannelSelector", "R");
      dep.setAttribute("yChannelSelector", "G");
      f.appendChild(img); f.appendChild(dep); defs.appendChild(f);
      echelles[nom] = dep;

      /* La copie opaque de la zone : même image, même cadrage que la couche d'Apophis */
      var copie = document.createElement("div");
      copie.className = "apophis-deforme apophis-deforme--" + nom;
      copie.style.left = (z.x / 1672 * 100) + "%";
      copie.style.top = (z.y / 941 * 100) + "%";
      copie.style.width = (z.l / 1672 * 100) + "%";
      copie.style.height = (z.h / 941 * 100) + "%";
      copie.style.backgroundSize = (1672 / z.l * 100) + "% " + (941 / z.h * 100) + "%";
      copie.style.backgroundPosition = (z.x / (1672 - z.l) * 100) + "% " + (z.y / (941 - z.h) * 100) + "%";
      copie.style.filter = "url(#apophis-" + nom + ")";
      /* Bords fondus : la copie est opaque là où elle se déforme, puis s'efface vers les bords
         (où la déformation est nulle) : aucun trait de raccord, aucune double trace. */
      var masque = "radial-gradient(ellipse " + (Math.min(z.cx, 1 - z.cx) * 100) + "% " + (Math.min(z.cy, 1 - z.cy) * 100) + "% at " + (z.cx * 100) + "% " + (z.cy * 100) + "%, #000 80%, transparent 100%)";
      copie.style.webkitMaskImage = masque;
      copie.style.maskImage = masque;
      apophis.insertBefore(copie, apophis.firstChild);   /* sous l'œil, la matière noire et les fissures */
    });
    svg.appendChild(defs);
    document.body.appendChild(svg);

    /* Respiration des anneaux : lente, en continu (7 s) */
    (function respirer(maintenant) {
      echelles.anneaux.setAttribute("scale", (Math.sin(maintenant / 1000 * Math.PI * 2 / 7) * 7).toFixed(2));
      requestAnimationFrame(respirer);
    })(0);
  }

  /* Le recul de la tête : 0 → recul franc → léger rebond → repos, en 0,9 s */
  function reculerTete() {
    if (!echelles.tete) { return; }
    var debut = null;
    function pas(maintenant) {
      if (debut === null) { debut = maintenant; }
      var t = (maintenant - debut) / 900;
      var valeur = t < 0.2 ? 90 * (t / 0.2) : 90 * Math.exp(-(t - 0.2) * 5) * Math.cos((t - 0.2) * 9);
      echelles.tete.setAttribute("scale", t >= 1 ? "0" : valeur.toFixed(2));
      if (t < 1) { requestAnimationFrame(pas); }
    }
    requestAnimationFrame(pas);
  }

  /* ================================================================
     3. LE COUP, AU CLIC SUR UNE RÉALISATION
     ================================================================ */
  document.addEventListener("click", function (e) {
    var lien = e.target.closest && e.target.closest("a.projet");
    if (!lien || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) { return; }
    var cle = LIENS[(lien.getAttribute("href") || "").split("#")[0]];
    var img = cle && decor.querySelector('.blessure[data-blessure="' + cle + '"]');
    if (!img || lire(cle)) { return; }   /* déjà frappée : la fiche s'ouvre normalement */

    ecrire(cle, "vue");
    var coups = coupsPortes();
    if (reduit) {                         /* mouvement réduit : coup noté, fiche ouverte sans attendre */
      if (coups >= total) { ecrire("fin", "jouee"); }
      return;
    }
    e.preventDefault();
    img.style.animationDelay = "0s, 1.1s";   /* la fissure court tout de suite */
    img.classList.add("est-infligee", "est-nouvelle");
    reculerTete();
    if (coups >= total) { ecrire("fin", "a-jouer"); }   /* la disparition sera montrée au retour */
    else { poserOpacite(opacitePour(coups), true); }
    setTimeout(function () { window.location.href = lien.href; }, 950);
  });

  /* ================================================================
     4. À CHAQUE AFFICHAGE DE LA LISTE (arrivée, retour, bouton Retour du navigateur)
     ================================================================ */
  /* Recharger la liste (F5) = NOUVEAU CYCLE : Apophis revient intact, sans cicatrice
     (demande de Yohan, 2026-12-12). Les cicatrices restent pour tout le reste : retour d'une fiche,
     passage par une autre heure, bouton Retour du navigateur. */
  function estUnRechargement() {
    try {
      var nav = window.performance.getEntriesByType("navigation")[0];
      return !!nav && nav.type === "reload";
    } catch (e) { return false; }
  }
  /* Efface toute la mémoire d'Apophis (toutes les clés "apophis-blessure-…") */
  function nouveauCycle() {
    try {
      for (var i = window.sessionStorage.length - 1; i >= 0; i--) {
        var cle = window.sessionStorage.key(i);
        if (cle && cle.indexOf(PREFIXE) === 0) { window.sessionStorage.removeItem(cle); }
      }
    } catch (e) { /* ignoré */ }
  }

  function afficher(evenement) {
    if (!(evenement && evenement.persisted) && estUnRechargement()) { nouveauCycle(); }
    var nouvelles = 0;
    blessures.forEach(function (img) {
      var etat = lire(img.getAttribute("data-blessure"));
      img.classList.remove("est-nouvelle");
      img.style.animationDelay = "";
      if (etat === "portee") {            /* coup noté sur une fiche ouverte directement : il se joue maintenant */
        img.classList.add("est-infligee", "est-nouvelle");
        ecrire(img.getAttribute("data-blessure"), "vue");
        nouvelles++;
      } else if (etat === "vue") {
        img.classList.add("est-infligee");   /* la cicatrice est là */
      } else {
        img.classList.remove("est-infligee");
      }
    });
    if (!apophis || total === 0) { return; }

    var coups = coupsPortes();
    var avant = coups - nouvelles;
    if (coups >= total && lire("fin") !== "jouee") { avant = Math.min(avant, total - 1); }   /* la disparition reste à montrer */
    poserOpacite(opacitePour(avant), false);

    if (coups > avant) {
      if (nouvelles) { reculerTete(); }
      poserOpacite(opacitePour(coups), !reduit);
      if (coups >= total) {
        ecrire("fin", "jouee");
        if (!reduit) { dissiper(); }
      }
    }
  }

  /* Dissipation finale : image neuve à chaque fois (l'animation SVG redémarre), retirée vers 2,5 s */
  function dissiper() {
    var ancienne = cadre.querySelector(".apophis-dissipation");
    if (ancienne) { ancienne.remove(); }
    var img = document.createElement("img");
    img.className = "apophis-dissipation";
    img.alt = "";
    img.src = "assets/visuels/apophis/effets/dissipation-apophis.svg?t=" + Date.now();
    setTimeout(function () { cadre.appendChild(img); }, 900);   /* quand l'effacement commence */
    setTimeout(function () { img.remove(); }, 900 + 2500);
  }

  /* "pageshow" : premier affichage ET retour depuis le cache du navigateur (bouton Retour) */
  window.addEventListener("pageshow", afficher);
})();
