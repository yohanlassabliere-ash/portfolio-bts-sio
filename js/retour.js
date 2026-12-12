/* =====================================================================
   RETOUR VERS LA PAGE D'ORIGINE (demande de Yohan, 2026-12-13)
   Une même fiche de réalisation s'ouvre depuis deux pages :
     - la liste « Mes réalisations » (VIIe heure, Apophis) → « Retour aux réalisations » (par défaut) ;
     - la page Compétences (XIe heure) → « Retour aux compétences ».
   Les liens de la page Compétences portent « ?depuis=c1 » (c1 à c6 : la compétence d'où l'on vient).

   1. Sur une fiche : si l'adresse contient ?depuis=cN, le bouton de retour devient
      « Retour aux compétences » et mène à competences.html#cN.
   2. Sur la page Compétences : si l'adresse finit par #cN, cette compétence est rouverte
      et amenée à l'écran.
   Sans JavaScript : le bouton garde « Retour aux réalisations » (rien ne casse).
   ===================================================================== */
(function () {
  "use strict";

  /* --- 1. Sur une fiche de réalisation --- */
  var depuis = null;
  try { depuis = new URLSearchParams(window.location.search).get("depuis"); } catch (e) { /* vieux navigateur */ }
  if (depuis && /^c[1-6]$/.test(depuis)) {
    /* Les DEUX boutons de retour de la fiche : celui du haut (« ← Retour à mes réalisations »,
       p.retour) et celui du bas (« Retour aux réalisations », .traversee__lien) */
    Array.prototype.forEach.call(document.querySelectorAll('.retour a[href="realisations.html"]'), function (a) {
      a.href = "competences.html#" + depuis;
      a.textContent = "\u2190 Retour à mes compétences";
    });
    Array.prototype.forEach.call(document.querySelectorAll('a.traversee__lien[href="realisations.html"]'), function (a) {
      a.href = "competences.html#" + depuis;
      a.textContent = "Retour aux compétences";
    });
  }

  /* --- 2. Sur la page Compétences : rouvrir la compétence d'origine --- */
  var cible = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
  if (cible && cible.classList.contains("competence")) {
    cible.open = true;
    /* après l'affichage du décor, pour que la position soit juste */
    setTimeout(function () { cible.scrollIntoView({ block: "center" }); }, 60);
  }
})();
