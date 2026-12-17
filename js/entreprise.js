/* ================================================================
   FICHIER : js/entreprise.js
   RÔLE    : déclenche, une seule fois, la lumière chaude du bloc « Mon entreprise
             et mes missions » quand il entre à l'écran (css/accueil.css, section 8c).
   AUTEUR  : Yohan Lassablière (code intégré avec Claude, 2026-12-17)
   Sans ce script, ou en mouvement réduit, le bloc reste éclairé de façon fixe.
   ================================================================ */
(function () {
  "use strict";
  var bloc = document.getElementById("mon-entreprise");
  if (!bloc || !("IntersectionObserver" in window)) { return; }
  var obs = new IntersectionObserver(function (entrees) {
    if (entrees[0].isIntersecting) {
      bloc.classList.add("est-eclairee");   /* le CSS joue l'animation */
      obs.disconnect();                     /* une seule fois */
    }
  }, { threshold: 0.35 });
  obs.observe(bloc);
})();
