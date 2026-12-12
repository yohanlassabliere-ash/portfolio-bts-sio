/* ================================================================
   FICHIER : js/apophis.js
   RÔLE    : VIIe heure, l'affrontement contre Apophis.
             Chaque réalisation consultée porte un coup au serpent :
             au retour sur « Mes réalisations », une fissure apparaît sur lui.
   AUTEUR  : Yohan Lassablière (code intégré avec Claude, 2026-12-12)
   LIÉ À   : realisations.html (affiche les blessures)
             les cinq fiches portent le coup (data-blessure sur <body>) :
               realisation-enquete-soc.html "enquete-soc", realisation-glpi.html "glpi",
               realisation-stay-shift.html "stay-shift", realisation-nexi-infection.html "nexi",
               realisation-ashn.html "ashn"
             Le nombre de coups pour faire disparaître Apophis = le nombre d'IMAGES de blessure dans
             realisations.html : 5, une par réalisation (refonte VII, 2026-12-12). Au dernier coup,
             Apophis disparaît dans une dissipation de particules (section 3 ci-dessous).
             css/immersion.css, section 7 (position et éclat des blessures)
   CONSIGNE : assets/visuels/apophis/blessures-statiques/README.md

   COMMENT ÇA MARCHE
     1. Sur une fiche, <body data-blessure="nexi"> (ou "enquete-soc") : à l'ouverture,
        on note dans la mémoire de l'onglet (sessionStorage) que ce coup est porté.
     2. Sur la liste, chaque <img class="blessure" data-blessure="..."> est affichée
        si son coup a été porté. La PREMIÈRE fois, elle reçoit un éclat (classe est-nouvelle).
     3. Les fissures restent cumulées (une par fiche vue) ; revoir une fiche
        ne crée pas de nouvelle blessure.
     3b. Apophis s'efface d'autant : quand toutes les réalisations ont été vues, il a disparu
        (souhait de Yohan, 2026-12-12). Voir effacerApophis() plus bas.
     4. Bouton Retour du navigateur : la page peut revenir depuis le cache sans se recharger.
        L'événement "pageshow" relit l'état à chaque affichage, même dans ce cas.
     5. AU DÉBUT, AUCUNE BLESSURE (règle de Yohan) : Apophis redevient intact quand on entre
        dans la VIIe heure depuis une autre étape, ou quand on recharge la liste.
        Les blessures ne s'additionnent qu'en allant d'une fiche à la liste.
        C'est pourquoi ce script est chargé sur TOUTES les pages (il note la provenance).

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

  /* --- 0. D'où vient le visiteur ? (clé "apophis-blessure-provenance")
     "fiche"   : il sort d'une fiche de réalisation → il revient de porter un coup ;
     "ailleurs": il vient d'une autre étape (Accueil, Veille, Compétences, Contact) ;
     "liste"   : il était sur la liste elle-même.
     Ce script est chargé sur TOUTES les pages pour tenir cette information à jour. */
  var PROVENANCE = "provenance";
  var fiche = document.body && document.body.getAttribute("data-blessure");
  var estListe = !!document.querySelector(".decor-scene");

  /* --- 1. Sur une fiche : porter le coup (une seule fois) --- */
  if (fiche) {
    if (!lire(fiche)) { ecrire(fiche, "portee"); }
    ecrire(PROVENANCE, "fiche");
  } else if (!estListe) {
    ecrire(PROVENANCE, "ailleurs");   /* une autre étape : la prochaine entrée dans la VIIe heure repart de zéro */
  }

  /* --- 1b. Remise à zéro : Apophis redevient intact, sans aucune blessure ---
     Règle de Yohan : AU DÉBUT, pas de blessure. Les coups ne s'additionnent que pendant les
     allers-retours entre la liste et les fiches. On repart donc de zéro quand le visiteur
     ENTRE dans la VIIe heure depuis une autre étape, ou quand il RECHARGE la liste (F5). */
  function remettreAZero(blessures) {
    for (var i = 0; i < blessures.length; i++) {
      blessures[i].classList.remove("est-infligee", "est-nouvelle");
      try { window.sessionStorage.removeItem(PREFIXE + blessures[i].getAttribute("data-blessure")); } catch (e) { /* ignoré */ }
    }
  }
  function estUnRechargement() {
    try {
      var nav = window.performance.getEntriesByType("navigation")[0];
      return !!nav && nav.type === "reload";
    } catch (e) { return false; }
  }

  /* --- 2. Sur la liste : afficher les blessures, puis effacer Apophis d'autant --- */
  function afficherBlessures(evenement) {
    var blessures = document.querySelectorAll(".blessure[data-blessure]");
    var total = blessures.length;   /* nombre de réalisations = nombre de coups pour l'abattre */
    var dejaVues = 0;               /* coups montrés lors d'une visite précédente */
    var nouvelles = 0;              /* coups portés depuis la dernière visite de la liste */
    if (total === 0) { return; }    /* pas la liste : rien à afficher */

    /* evenement.persisted = page ressortie du cache par le bouton Retour (pas un vrai chargement) */
    var depuisLeCache = !!(evenement && evenement.persisted);
    if (lire(PROVENANCE) !== "fiche" || (!depuisLeCache && estUnRechargement())) {
      remettreAZero(blessures);
    }
    ecrire(PROVENANCE, "liste");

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

  /* --- 3. Effacement d'Apophis (cadrage VII validé par Yohan, 2026-12-12) ---
     Chaque coup l'affaiblit un peu : opacité = 1 − 0,1 × coups portés (5 réalisations : 1 ; 0,9 ; 0,8 ; 0,7 ; 0,6).
     Au DERNIER coup (toutes les réalisations vues) : opacité 0, Apophis a disparu, et la dissipation
     (particules sombres et dorées) se joue en même temps. On part de l'état de la visite précédente,
     puis on passe au nouveau : la transition CSS (section 7) fait l'effacement sous les yeux.
     Mouvement réduit : le CSS coupe la transition, l'état final s'affiche directement. */
  function opaciteApres(coups, total) { return coups >= total ? 0 : 1 - 0.1 * coups; }

  function effacerApophis(total, avant, apres) {
    var apophis = document.querySelector(".decor-scene__apophis");
    var decor = document.querySelector(".decor-scene");
    if (!apophis || total === 0) { return; }
    if (!decor || decor.getAttribute("data-effacement") !== "actif") { apophis.style.opacity = ""; return; }

    apophis.style.transition = "none";            /* 1. se placer sans animation à l'état précédent */
    apophis.style.opacity = String(opaciteApres(avant, total));
    void apophis.offsetWidth;                     /*    (oblige le navigateur à appliquer ce départ) */
    apophis.style.transition = "";                /* 2. rendre la transition du CSS */
    apophis.style.opacity = String(opaciteApres(apres, total));   /* 3. et laisser Apophis s'effacer */

    if (apres > avant) {
      /* Réaction au coup : la tête recule (classe retirée puis remise pour rejouer l'animation) */
      decor.classList.remove("est-frappe");
      void decor.offsetWidth;
      decor.classList.add("est-frappe");
      /* Dernier coup : dissipation, image neuve à chaque fois (l'animation SVG redémarre), retirée vers 2,5 s */
      if (apres >= total && avant < total) {
        var cadre = decor.querySelector(".decor-scene__cadre");
        var ancienne = cadre.querySelector(".apophis-dissipation");
        if (ancienne) { ancienne.remove(); }
        var img = document.createElement("img");
        img.className = "apophis-dissipation";
        img.alt = "";
        img.src = "assets/visuels/apophis/effets/dissipation-apophis.svg?t=" + Date.now();
        setTimeout(function () { cadre.appendChild(img); }, 900);   /* au moment où l'effacement commence */
        setTimeout(function () { img.remove(); }, 900 + 2500);
      }
    }
  }
  /* "pageshow" se déclenche au premier affichage ET au retour depuis le cache du navigateur */
  window.addEventListener("pageshow", afficherBlessures);
})();
