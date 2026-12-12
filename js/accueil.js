/* ================================================================
   FICHIER : js/accueil.js
   RÔLE    : fait fonctionner l'accueil en deux écrans (porte puis panorama)
   AUTEUR  : Yohan Lassablière (code intégré avec Claude, 2026-12-12)
   LIÉ À   : index.html et css/accueil.css

   PLAN DU FICHIER
     1. Signaler que JavaScript fonctionne
     2. Repérer les éléments de la page
     3. Fonctions : verrouiller / libérer la page, terminer l'introduction
     4. Le clic sur « Entrer dans la Douât » : la suite d'étapes
     5. Le lien « Accéder directement au portfolio »
   ================================================================ */

/* ----- 1. Signaler que JavaScript fonctionne -----
   Ce script est chargé dans le <head> : cette ligne s'exécute avant l'affichage.
   Le CSS s'en sert (.js) pour cacher la porte quand JavaScript est absent. */
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {

  /* ----- 2. Repérer les éléments de la page ----- */
  var porte = document.querySelector('.porte');
  if (!porte) { return; }                       // page sans porte : on ne fait rien

  var bouton = porte.querySelector('.porte__bouton');
  var acces = porte.querySelector('.porte__acces');
  var panorama = document.querySelector('.panorama');
  var lienReal = document.querySelector('.panorama__lien');
  var contenu = document.getElementById('contenu');
  // Ce qui est derrière la porte : on le rend "inerte" (ni cliquable ni tabulable) pendant l'intro
  var derriere = document.querySelectorAll('body > header, .panorama, main, footer');

  // Mouvement réduit demandé par le visiteur ?
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Durées en millisecondes : à garder cohérentes avec css/accueil.css (section 1)
  var T_GRAVURES = 900;   // les gravures s'illuminent
  var T_BATTANTS = 700;   // les battants ont commencé à s'ouvrir quand la lumière démarre
  var T_LUMIERE = 1800;   // la lumière monte jusqu'à couvrir l'écran
  var T_FONDU = 1400;     // la lumière s'estompe

  var termine = false;

  /* ----- 3. Fonctions ----- */
  function verrouiller(oui) {
    document.body.classList.toggle('intro-ouverte', oui);
    derriere.forEach(function (el) {
      if (oui) { el.setAttribute('inert', ''); } else { el.removeAttribute('inert'); }
    });
  }

  // Termine l'intro : cache la porte, fait apparaître les deux lignes.
  // versContenu = true quand le visiteur a pris le lien direct.
  function terminer(versContenu) {
    if (termine) { return; }
    termine = true;
    porte.classList.add('etape-fin');
    verrouiller(false);
    if (versContenu) {
      // Lien direct : on affiche les lignes tout de suite et on va au contenu
      panorama.classList.add('textes-visibles');
      contenu.scrollIntoView();
      contenu.focus({ preventScroll: true });
    } else {
      // Fin normale : les lignes apparaissent doucement (le délai de la 2e est dans le CSS)
      setTimeout(function () { panorama.classList.add('textes-visibles'); }, 300);
      if (lienReal) { lienReal.focus({ preventScroll: true }); }
    }
  }

  verrouiller(true);   // dès le chargement, la porte bloque la page derrière
  bouton.focus();      // le bouton reçoit le focus : Entrée ou Espace suffit au clavier

  /* ----- 4. Le clic sur « Entrer dans la Douât » ----- */
  bouton.addEventListener('click', function () {
    bouton.disabled = true;                    // évite un double clic

    if (reduit) {                              // mouvement réduit : pas d'animation
      terminer(false);
      return;
    }

    // Étape 1 : les gravures s'illuminent
    porte.classList.add('etape-gravures');

    // Étape 2 : les battants s'ouvrent (juste après les gravures)
    setTimeout(function () {
      if (!termine) { porte.classList.add('etape-battants'); }
    }, T_GRAVURES);

    // Étape 3 : la lumière dorée monte depuis le joint (pendant l'ouverture)
    setTimeout(function () {
      if (!termine) { porte.classList.add('etape-lumiere'); }
    }, T_GRAVURES + T_BATTANTS);

    // Étape 4 : la lumière couvre l'écran, puis s'estompe et laisse voir le panorama
    setTimeout(function () {
      if (!termine) { porte.classList.add('etape-fondu'); }
    }, T_GRAVURES + T_BATTANTS + T_LUMIERE);

    // Étape 5 : fin, les deux lignes apparaissent
    setTimeout(function () {
      terminer(false);
    }, T_GRAVURES + T_BATTANTS + T_LUMIERE + T_FONDU);
  });

  /* ----- 5. Le lien « Accéder directement au portfolio » ----- */
  acces.addEventListener('click', function (e) {
    e.preventDefault();         // on gère nous-mêmes : fermer l'intro puis aller au contenu
    terminer(true);
  });
});
