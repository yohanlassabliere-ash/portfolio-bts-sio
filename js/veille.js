/* ================================================================
   FICHIER : js/veille.js
   RÔLE    : à l'ouverture du dépliant « Explorer 40 ans de cyberattaques », place
             le titre du dépliant en haut de l'écran : le tableau reste facile à retrouver.
   AUTEUR  : Yohan Lassablière (code intégré avec Claude, 2026-12-17)
   Sans ce script, le dépliant s'ouvre quand même (balise <details> native).
   ================================================================ */
(function () {
  "use strict";
  var depliant = document.getElementById("chronologie");
  if (!depliant) { return; }
  var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  depliant.addEventListener("toggle", function () {
    if (depliant.open) {
      depliant.scrollIntoView({ behavior: reduit ? "auto" : "smooth", block: "start" });
    }
  });
  /* Un lien d'accès direct (#chronologie…) ouvre le dépliant avant de s'y rendre */
  window.addEventListener("hashchange", function () {
    if (/^#chronologie/.test(location.hash)) { depliant.open = true; }
  });
})();
