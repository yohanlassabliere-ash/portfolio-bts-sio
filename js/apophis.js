/* ================================================================
   FICHIER : js/apophis.js
   RÔLE    : VIIe heure, l'affrontement contre Apophis.
             Chaque réalisation consultée porte un coup au serpent :
             au retour sur « Mes réalisations », une fissure apparaît sur lui.
   AUTEUR  : Yohan Lassablière (code intégré avec Claude, 2026-12-12)
   LIÉ À   : realisations.html (affiche les blessures)
             realisation-nexi-infection.html, realisation-enquete-soc.html (portent le coup)
             css/immersion.css, section 7 (position et éclat des blessures)
   CONSIGNE : assets/visuels/apophis/blessures-statiques/README.md

   COMMENT ÇA MARCHE
     1. Sur une fiche, <body data-blessure="nexi"> (ou "enquete-soc") : à l'ouverture,
        on note dans la mémoire de l'onglet (sessionStorage) que ce coup est porté.
     2. Sur la liste, chaque <img class="blessure" data-blessure="..."> est affichée
        si son coup a été porté. La PREMIÈRE fois, elle reçoit un éclat (classe est-nouvelle).
     3. Les deux fissures restent si les deux fiches ont été vues ; revoir une fiche
        ne crée pas de nouvelle blessure.
     3b. Apophis s'efface d'autant : quand toutes les réalisations ont été vues, il a disparu
        (souhait de Yohan, 2026-12-12). Voir effacerApophis() plus bas.
     4. Bouton Retour du navigateur : la page peut revenir depuis le cache sans se recharger.
        L'événement "pageshow" relit l'état à chaque affichage, même dans ce cas.

   MÉMOIRE (sessionStorage, propre à l'onglet, effacée à sa fermeture)
     clé "apophis-blessure-nexi" ou "apophis-blessure-enquete-soc"
       "portee" = coup porté, pas encore montré   → fissure + éclat
       "vue"    = déjà montrée une fois           → fissure seule
   Si le navigateur refuse sessionStorage (mode privé strict), rien ne casse :
   simplement, aucune blessure n'apparaît.
   ================================================================ */

(function () {
  "use strict";

  var PREFIXE = "apophis-blessure-";

  /* --- Lire / écrire la mémoire de l'onglet, sans planter si elle est refusée --- */
  function lire(cle) {
    try { return window.sessionStorage.getItem(PREFIXE + cle); } catch (e) { return null; }
  }
  function ecrire(cle, valeur) {
    try { window.sessionStorage.setItem(PREFIXE + cle, valeur); } catch (e) { /* ignoré */ }
  }

  /* --- 1. Sur une fiche : porter le coup (une seule fois) --- */
  var fiche = document.body && document.body.getAttribute("data-blessure");
  if (fiche && !lire(fiche)) {
    ecrire(fiche, "portee");
  }

  /* --- 2. Sur la liste : afficher les blessures, puis effacer Apophis d'autant --- */
  function afficherBlessures() {
    var blessures = document.querySelectorAll(".blessure[data-blessure]");
    var total = blessures.length;   /* nombre de réalisations = nombre de coups pour l'abattre */
    var dejaVues = 0;               /* coups montrés lors d'une visite précédente */
    var nouvelles = 0;              /* coups portés depuis la dernière visite de la liste */

    for (var i = 0; i < total; i++) {
      var img = blessures[i];
      var cle = img.getAttribute("data-blessure");
      var etat = lire(cle);

      img.classList.remove("est-nouvelle");
      if (etat === "portee") {
        img.classList.add("est-infligee", "est-nouvelle");   /* le coup vient d'être porté : éclat */
        ecrire(cle, "vue");
        nouvelles++;
      } else if (etat === "vue") {
        img.classList.add("est-infligee");                    /* déjà vue : la fissure reste */
        dejaVues++;
      }
    }

    effacerApophis(total, dejaVues, dejaVues + nouvelles);
  }

  /* --- 3. Effacement progressif d'Apophis ---
     Opacité = 1 − (coups portés / total). Avec 2 réalisations : 1, puis 0,5, puis 0 (disparu).
     On part de l'opacité de la visite précédente, puis on passe à la nouvelle : la transition
     CSS (css/immersion.css, section 7) fait l'effacement sous les yeux de l'examinateur. */
  function effacerApophis(total, avant, apres) {
    var apophis = document.querySelector(".decor-scene__apophis");
    var decor = document.querySelector(".decor-scene");
    if (!apophis || total === 0) { return; }

    /* Effacement suspendu tant que le décor sans Apophis manque (data-effacement="attente"
       dans realisations.html) : sinon, seules les blessures s'estomperaient à l'écran. */
    if (!decor || decor.getAttribute("data-effacement") !== "actif") {
      apophis.style.opacity = "";
      return;
    }

    var opaciteAvant = 1 - avant / total;
    var opaciteApres = 1 - apres / total;

    apophis.style.transition = "none";            /* 1. se placer sans animation à l'état précédent */
    apophis.style.opacity = String(opaciteAvant);
    void apophis.offsetWidth;                     /*    (oblige le navigateur à appliquer ce départ) */
    apophis.style.transition = "";                /* 2. rendre la transition du CSS */
    apophis.style.opacity = String(opaciteApres); /* 3. et laisser Apophis s'effacer jusqu'au nouvel état */
  }

  /* "pageshow" se déclenche au premier affichage ET au retour depuis le cache du navigateur */
  window.addEventListener("pageshow", afficherBlessures);
})();
