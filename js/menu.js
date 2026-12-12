/* ================================================================
   FICHIER : js/menu.js
   RÔLE    : confort du panneau de navigation latéral
   AUTEUR  : Yohan Lassablière (code intégré avec Claude, 2026-12-12)
   LIÉ À   : css/menu.css et le bloc <details class="menu"> de chaque page

   Le menu s'ouvre et se ferme DÉJÀ sans ce fichier (balise <details>).
   Ce script ajoute seulement :
     1. Échap ferme le panneau et rend le focus au cartouche « Menu »
     2. Un clic en dehors du panneau le ferme
   Chargé avec "defer" : il s'exécute une fois la page lue.
   ================================================================ */

(function () {
  var menu = document.querySelector('.menu');
  if (!menu) { return; }                         // page sans menu : on ne fait rien
  var declencheur = menu.querySelector('.menu__declencheur');

  /* ----- 1. Échap ferme le panneau ----- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false;
      declencheur.focus();                       // le clavier retrouve sa place
    }
  });

  /* ----- 2. Clic en dehors du panneau ----- */
  document.addEventListener('click', function (e) {
    if (menu.open && !menu.contains(e.target)) {
      menu.open = false;
    }
  });
})();
