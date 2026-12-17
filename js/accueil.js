/* ================================================================
   FICHIER : js/accueil.js
   RÔLE    : fait fonctionner l'accueil en deux écrans (porte puis panorama)
   AUTEUR  : Yohan Lassablière (code intégré avec Claude, 2026-12-12)
   LIÉ À   : index.html et css/accueil.css

   PLAN DU FICHIER
     1. Signaler que JavaScript fonctionne + porte déjà vue ?
     2. Repérer les éléments de la page
     3. Fonctions : verrouiller / libérer la page, terminer l'introduction
     4. Ouvrir la porte : la suite d'étapes
     5. Déclencheurs : clic ou appui n'importe où, Entrée ou Espace au clavier
     6. Le lien « Accéder directement au portfolio »
   ================================================================ */

/* ----- 1. Signaler que JavaScript fonctionne + porte déjà vue ? -----
   Ce script est chargé dans le <head> : ces lignes s'exécutent AVANT l'affichage,
   donc la porte n'apparaît même pas une fraction de seconde quand elle est sautée. */
document.documentElement.classList.add('js');   // le CSS s'en sert (.js) pour montrer la porte

// La porte ne se joue qu'à la PREMIÈRE arrivée sur le site.
// On le retient dans sessionStorage : une petite mémoire du navigateur, propre à l'onglet,
// effacée quand on ferme l'onglet. Donc :
//   - cliquer sur « Accueil » dans la navigation → pas de porte, l'accueil est déjà ouvert ;
//   - le jury ouvre le lien dans un nouvel onglet → il voit la porte une fois.
// Pour revoir la porte : recharger l'accueil (F5), ou fermer l'onglet et rouvrir le site.
var CLE_PORTE = 'douat-porte-vue';   // nom de la case mémoire (choix libre)

// Recharger l'accueil (F5) = repartir du tout début, porte comprise (retour de Yohan, 2026-12-13 :
// il ne pouvait plus revoir la porte sans fermer l'onglet). Même règle que pour Apophis (js/apophis.js).
function accueilRecharge() {
  try { var nav = performance.getEntriesByType('navigation')[0]; return !!nav && nav.type === 'reload'; }
  catch (e) { return false; }
}
function porteDejaVue() {
  if (accueilRecharge()) { return false; }
  try { return sessionStorage.getItem(CLE_PORTE) === 'oui'; }
  catch (e) { return false; }        // mémoire bloquée par le navigateur : on joue la porte
}
function retenirPorteVue() {
  try { sessionStorage.setItem(CLE_PORTE, 'oui'); } catch (e) { /* rien à faire */ }
}

var introSautee = porteDejaVue();
if (introSautee) {
  // Le CSS (section 4b) cache la porte et affiche directement les lignes du panorama
  document.documentElement.classList.add('intro-vue');
}

document.addEventListener('DOMContentLoaded', function () {

  /* ----- 2. Repérer les éléments de la page ----- */
  var porte = document.querySelector('.porte');
  if (!porte || introSautee) { return; }       // pas de porte, ou porte déjà vue : on ne fait rien

  retenirPorteVue();   // dès cette première arrivée, les prochains passages sauteront la porte

  var scene = porte.querySelector('.porte__cadre');   // la double porte, activable au clavier
  var acces = porte.querySelector('.porte__acces');
  var panorama = document.querySelector('.panorama');
  // Après la porte, le focus clavier va au contenu (l'ancien lien « À propos » du panorama
  // a laissé place au titre h1, comme sur les autres étapes : 2026-12-12)
  var lienReal = document.querySelector('.panorama__lien') || document.getElementById('contenu');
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

  var lancee = false;     // la porte a-t-elle déjà été déclenchée ? (évite un double clic)
  var termine = false;

  /* ----- 2b. LA VIDÉO DE LA PORTE (clip Gemini, 2026-12-13) -----
     assets/visuels/animations-douat/ouverture-porte-gemini.mp4 : 10 s, muet.
     Version du 2026-12-17 (nouveau halo, choisie par Yohan ; l'ancienne est gardée sous le nom
     ouverture-porte-gemini-v1-ancien.mp4) : un trait de lumière fend la porte, puis un halo à rayons
     éclate au joint (0 à 5 s), la lumière dorée envahit l'écran, puis le lac apparaît et la
     caméra se pose sur le cadrage exact du panorama vers 7,3 s (dernière image ≈ douat-heure-01-variante-b.webp).
     Le clip est gardé entier : le couper plus tôt casserait ce raccord.
     Sa 1re image est la porte fermée (même image que porte-gros-plan.png), sa dernière
     le lac de la Ire heure (même image que le panorama) : la porte s'ouvre sans saut.
     Elle est téléchargée dès l'arrivée, pendant que le visiteur lit le nom sur la porte.
     Si elle manque ou ne démarre pas, l'ancienne ouverture en CSS (section 4b) prend le relais. */
  // ?v=… : le clip a changé sous le même nom ; ce suffixe oblige le navigateur à oublier l'ancien
  var SRC_VIDEO = 'assets/visuels/animations-douat/ouverture-porte-gemini.mp4?v=20261217-1';
  var T_FONDU_VIDEO = 900;   // fondu de la dernière image vers le vrai panorama (css/accueil.css 6g)
  var video = null;
  if (!reduit) {
    video = document.createElement('video');
    video.className = 'porte__video';
    video.setAttribute('aria-hidden', 'true');
    video.muted = true;                 // muet : obligatoire pour la lecture automatique
    video.playsInline = true;           // iPhone : dans la page, pas en plein écran natif
    video.setAttribute('playsinline', '');
    video.preload = 'auto';
    video.src = SRC_VIDEO;
    porte.insertBefore(video, porte.querySelector('.porte__textes'));
  }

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
  scene.focus();       // la porte reçoit le focus : Entrée ou Espace suffit au clavier

  /* ----- 4. Ouvrir la porte : la suite d'étapes ----- */
  function ouvrir() {
    if (lancee) { return; }                    // déjà en cours : on ignore les clics suivants
    lancee = true;
    porte.classList.add('porte--ouverture');   // le CSS retire le curseur "main"

    if (reduit) {                              // mouvement réduit : pas d'animation
      terminer(false);
      return;
    }

    if (video) { ouvrirEnVideo(); } else { ouvrirSansVideo(); }
  }

  /* ----- 4a. Ouverture en vidéo ----- */
  function ouvrirEnVideo() {
    var demarre = false, repli = false;
    porte.classList.add('porte--video');        // le texte s'efface (css 6g)
    function versRepli() {                       // la vidéo ne vient pas : ouverture en CSS
      if (demarre || repli || termine) { return; }
      repli = true;
      video.remove();
      porte.classList.remove('porte--video');
      ouvrirSansVideo();
    }
    function finir() {                           // dernière image = panorama : on fond la porte
      if (termine || porte.classList.contains('porte--fin-video')) { return; }
      porte.classList.add('porte--fin-video');
      setTimeout(function () { terminer(false); }, T_FONDU_VIDEO);
    }
    video.addEventListener('playing', function () { demarre = true; porte.classList.add('porte--video-lue'); });
    video.addEventListener('ended', finir);
    video.addEventListener('error', versRepli);
    var lecture = video.play();
    if (lecture && lecture.catch) { lecture.catch(versRepli); }
    setTimeout(versRepli, 2500);                 // pas démarrée en 2,5 s (réseau lent) : repli
    setTimeout(finir, 15000);                    // filet : la vidéo dure 10 s (garder ce délai plus long)
    // Échap : passer la séquence
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && demarre) { finir(); }
    });
  }

  /* ----- 4b. Ouverture sans vidéo (ancienne animation en CSS, gardée en secours) ----- */
  function ouvrirSansVideo() {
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
  }

  /* ----- 5. Déclencheurs ----- */
  // Clic à la souris ou appui au doigt N'IMPORTE OÙ sur la porte (textes compris)…
  porte.addEventListener('click', function (e) {
    if (e.target.closest('.porte__acces')) { return; }   // …sauf sur le lien d'accès direct
    ouvrir();
  });

  // Au clavier : Entrée ou Espace quand la porte a le focus
  scene.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
      e.preventDefault();      // Espace ferait sinon défiler la page
      ouvrir();
    }
  });

  /* ----- 6. Le lien « Accéder directement au portfolio » ----- */
  acces.addEventListener('click', function (e) {
    e.preventDefault();         // on gère nous-mêmes : fermer l'intro puis aller au contenu
    terminer(true);
  });
});
