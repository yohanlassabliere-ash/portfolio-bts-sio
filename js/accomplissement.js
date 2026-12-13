/* =====================================================================
   CLÔTURE DE LA TRAVERSÉE (page Contact, XIIe heure)
   Brief « Animation de la douzième heure et clôture », validé par Yohan :
     « Achever la traversée » → la barque gagne le soleil levant : la lumière envahit
     progressivement l'écran, fondu doré → écran final « XII — L'accomplissement »,
     avec « Recommencer la traversée ».

   Déroulé :
     1. L'interface s'efface (classe traversee-en-cours, comme les autres transitions).
     2. Un halo doré part du soleil, grandit jusqu'à couvrir l'écran (2,6 s), puis l'écran
        final apparaît par-dessus (css/immersion.css, section 9f).
     3. « Recommencer la traversée » efface la mémoire de la visite (porte, cicatrices
        d'Apophis) puis ramène à l'accueil : la traversée repart du seuil.
     4. « Revenir aux Champs de roseaux » referme l'écran final (coordonnées, menu…).

   Sans JavaScript : le lien mène à l'écran final, affiché en bas de la page.
   Mouvement réduit : l'écran final s'affiche tout de suite, sans halo.
   ===================================================================== */
(function () {
  "use strict";

  /* ----- 1. Repérer le lien « Achever la traversée » et l'écran final (page Contact uniquement) ----- */
  var lien = document.querySelector(".traversee__lien--fin");
  var ecran = document.getElementById("accomplissement");
  if (!lien || !ecran) { return; }
  var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var html = document.documentElement;

  /* ----- 2. Préparer l'écran final -----
     Avec JavaScript, l'écran final est caché tant que la traversée n'est pas achevée */
  html.classList.add("accomplissement-js");
  /* L'écran final quitte <main> (qui s'efface pendant la séquence) pour se poser directement dans <body> */
  document.body.appendChild(ecran);

  /* ----- 3. Montrer / refermer l'écran final ----- */
  function montrerEcran() {
    html.classList.add("accomplissement-ouvert");
    ecran.focus({ preventScroll: true });   /* lecteurs d'écran et clavier : on arrive sur l'écran final */
  }

  function fermer() {
    html.classList.remove("accomplissement-ouvert", "traversee-en-cours");
    var halo = document.querySelector(".lumiere-solaire");
    if (halo) { halo.remove(); }
    lien.focus({ preventScroll: true });
  }

  /* ----- 4. Placer le halo sur le soleil du décor -----
     Le halo part du soleil peint dans le décor : (925, 408) dans l'illustration de 1672 × 941.
     On refait le calcul du recadrage « cover » (et du panoramique --pan sur téléphone) pour
     trouver où ce point tombe à l'écran. */
  function placerSurLeSoleil(halo) {
    var vw = window.innerWidth, vh = window.innerHeight;
    var e = Math.max(vw / 1672, vh / 941);
    var pan = parseFloat(getComputedStyle(html).getPropertyValue("--pan")) || 0.5;
    halo.style.left = Math.round((vw - 1672 * e) * pan + 925 * e) + "px";
    halo.style.top = Math.round((vh - 941 * e) * 0.5 + 408 * e) + "px";
  }

  /* ----- 5. Clic sur « Achever la traversée » : la lumière monte, puis l'écran final ----- */
  lien.addEventListener("click", function (e) {
    e.preventDefault();
    if (reduit) { montrerEcran(); return; }
    html.classList.add("traversee-en-cours");            /* l'interface s'efface */
    var halo = document.createElement("div");
    halo.className = "lumiere-solaire";
    halo.setAttribute("aria-hidden", "true");
    placerSurLeSoleil(halo);
    document.body.appendChild(halo);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { halo.classList.add("est-visible"); });
    });
    setTimeout(montrerEcran, 2600);                       /* l'écran final se lève dans la lumière */
  });

  /* ----- 6. « Recommencer la traversée » -----
     Recommencer : oublier la visite pour repartir du seuil (porte de l'accueil, Apophis intact) */
  var recommencer = ecran.querySelector(".accomplissement__recommencer");
  if (recommencer) {
    recommencer.addEventListener("click", function () {
      try {
        for (var i = window.sessionStorage.length - 1; i >= 0; i--) {
          var cle = window.sessionStorage.key(i);
          if (cle && (cle.indexOf("apophis-") === 0 || cle.indexOf("douat-") === 0)) {
            window.sessionStorage.removeItem(cle);
          }
        }
      } catch (err) { /* stockage indisponible : on recommence quand même */ }
    });
  }

  /* ----- 7. « Revenir aux Champs de roseaux » (ou touche Échap) : refermer l'écran final ----- */
  var retour = ecran.querySelector(".accomplissement__retour");
  if (retour) {
    retour.addEventListener("click", function (e) { e.preventDefault(); fermer(); });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && html.classList.contains("accomplissement-ouvert")) { fermer(); }
  });

  /* ----- 8. Retour arrière du navigateur -----
     Bouton Retour du navigateur vers cette page restaurée depuis le cache : état de départ */
  window.addEventListener("pageshow", function (e) { if (e.persisted) { fermer(); } });
})();
