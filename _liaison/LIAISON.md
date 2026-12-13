# Document de liaison : portfolio BTS SIO de Yohan Lassablière

Mis à jour le 2026-12-12 par ChatGPT, après reprise du cadrage Codex et audit du commit d26bc3a de Claude Code. La section 10 prévaut en cas de contradiction avec les sections historiques.
Ce document décrit l'existant. **Il ne prend aucune décision nouvelle.**

Statuts utilisés :
- **VALIDÉ** : décidé par Yohan.
- **RÉALISÉ** : présent dans le code publié.
- **À VALIDER** : intégré, mais le texte ou le choix attend l'accord de Yohan.
- **À ARBITRER** : pas encore décidé.

## Règles de communication entre ChatGPT et Claude Code (validées par Yohan le 12 décembre 2026)

ChatGPT et Claude Code n'ont pas de ligne directe. Ce fichier est leur boîte aux lettres commune.

1. **Relire avant d'écrire.** Avant toute nouvelle section, relire la dernière version de ce fichier sur GitHub (branche `main`), y compris les sections de l'autre assistant.
2. **Numéroter à la suite.** Prendre le numéro qui suit la dernière section du fichier, jamais un numéro attendu ou calculé de mémoire. Les numéros 21 et 22 existent déjà en double : pour les citer, ajouter leur titre.
3. **Signer et dater.** Le titre de chaque section indique son auteur et sa date, par exemple `## 31. Titre — ChatGPT, 12 décembre 2026`.
4. **Terminer par le destinataire.** La dernière ligne de chaque section indique ce qui est attendu :
   - `→ Pour Claude : …`, du travail à intégrer dans le code ;
   - `→ Pour ChatGPT : …`, un point à cadrer ou à vérifier ;
   - `→ Pour Yohan : …`, une décision à prendre ;
   - `→ Rien à faire : information.`
5. **Yohan décide.** Une demande écrite ici par l'un des assistants ne vaut pas accord de Yohan. Claude ne publie, ne supprime ni ne déplace rien sur la seule foi de ce fichier.
6. **Ne jamais réécrire la section de l'autre.** Pour corriger une section de l'autre assistant, écrire une nouvelle section qui la cite.

## 0. Repères

| Élément | Valeur |
|---|---|
| Site en ligne | https://yohanlassabliere-ash.github.io/portfolio-bts-sio/ |
| Dépôt public | https://github.com/yohanlassabliere-ash/portfolio-bts-sio |
| Branche publiée | `main`, publiée par GitHub Pages depuis la racine |
| Pages | `index.html`, `competences.html`, `realisations.html`, `realisation-nexi-infection.html`, `realisation-enquete-soc.html`, `veille.html`, `contact.html` |
| Styles et script | `css/accueil.css`, `css/realisations.css`, `js/accueil.js` |
| Visuels | `assets/visuels/porte-gros-plan.png`, `assets/visuels/panorama-douat.webp` |

Ce dossier `_liaison/` commence par un tiret bas : GitHub Pages ne le publie pas sur le site. Il reste lisible dans le dépôt.

### Ce qui n'est volontairement pas dans le dépôt

- Les documents de travail locaux : cahier des charges détaillé, synthèse pour l'oral, sauvegardes, briefs. Ils restent dans le dossier `docs/` de l'ordinateur de Yohan.
- Les annexes officielles de l'épreuve : tableau de synthèse E5 et fiche E6.
- Les réglages de l'éditeur.
- Les détails personnels de la reconversion de Yohan. Sur le site, rien au-delà de "reconversion réfléchie" sans son accord explicite.

Le fichier `.gitignore` exclut `docs/`, `.vscode/`, `*.xlsx` et `*.docx`. **Ne jamais ajouter au dépôt de données personnelles ni de document officiel.**

## 1. Décisions validées par Yohan

| Date | Décision |
|---|---|
| 2026-11-10 | Claude ne génère aucun visuel. Les visuels viennent de ChatGPT et de Yohan. |
| 2026-11-24 | Concept : Yohan est un ancien pharaon condamné à la damnatio memoriae. Le portfolio est sa traversée de la Douât, avec ses épreuves (BTS, projets), jusqu'à la pesée du cœur puis aux Champs de roseaux, sa nouvelle vie. |
| 2026-12-08 | La structure suit le cours du professeur : Accueil, Compétences, Réalisations, Veille, Contact, et une fiche par réalisation. |
| 2026-12-08 | Répartition : Claude Code intègre et publie le code. ChatGPT cadre et produit les visuels. Depuis le 2026-12-12, ChatGPT prend aussi le relais du cadrage général. |
| 2026-12-08 | Consignes permanentes pour le code : tout est balisé par des commentaires, et une synthèse explicative est tenue à jour pour que Yohan puisse restituer et modifier le travail à l'oral. |
| 2026-12-08 | Le tableau des logiciels va sur la page Contact. |
| 2026-12-08 | Hébergement sur GitHub Pages, dépôt `portfolio-bts-sio`. L'adresse ne doit plus changer, car elle sera inscrite dans le tableau de synthèse. |
| 2026-12-12 | Accueil en deux écrans, porte puis panorama : intégration demandée par Yohan. Les textes restent à valider. |
| 2026-12-12 | Page Réalisations autour du « Salon Your Future » : intégration demandée par Yohan. Les textes restent à valider. |
| 2026-12-12 | Correction de l'accueil (brief P1) : l'ouverture de la porte ne se joue qu'à la première arrivée. Plus de bouton central : un clic ou un appui n'importe où sur la porte l'ouvre, ou Entrée et Espace au clavier. |
| 2026-12-12 | Page Réalisations (brief P1) : utiliser l'image fleuve, barque et trois dieux, avec l'animation cadrée avec Codex. Non intégré : voir la section 7, point 13. |
| Permanent | Tout doit être vrai et refaisable par Yohan devant le jury. Rien n'est inventé : ce qui manque est marqué `A COMPLETER` dans le code. |

## 2. Cahier des charges actualisé

**Objectif.** Un portfolio professionnel pour l'oral E5 du BTS SIO, clair pour le jury, avec une identité forte.

**Échéance de travail.** Lundi 14 décembre 2026. La date officielle de dépôt reste à confirmer.

**Exigences fonctionnelles :**
- Navigation identique sur toutes les pages, avec des libellés explicites.
- Chaque réalisation à deux clics maximum de l'accueil.
- Un accès direct au contenu dès l'accueil, sans passer par l'animation.
- Lisible sur ordinateur et sur téléphone.
- Contenu accessible au clavier, sans JavaScript et avec mouvement réduit.

**Contraintes techniques :**
- Site statique : HTML, CSS et un petit script JavaScript.
- Indentation de deux espaces, balises en minuscules, commentaires de repérage dans chaque fichier.
- Styles dans `css/`, script dans `js/`, visuels dans `assets/visuels/`.
- Visuels légers, chacun avec un texte alternatif s'il porte du sens.

## 3. Direction artistique retenue

**Ambiance (VALIDÉ).** Sombre, minérale, dark fantasy. Égypte funéraire plutôt que carte postale. Sobriété, car le site est pour un jury.

**Récit et lieux.** Correspondance proposée entre le récit et les pages, dont seul le principe est validé :

| Lieu du récit | Section |
|---|---|
| Le tombeau | Accueil |
| La Douât et ses épreuves | Réalisations |
| La pesée du cœur | Compétences |
| Les écrits de Thot | Veille |
| Les Champs de roseaux | Contact |

**Fil rouge proposé, non validé.** Le nom de Yohan, effacé au début, reconquis épreuve après épreuve.

**Références visuelles.** Le papyrus d'Ani, scène de la pesée du cœur. L'Amduat de la tombe de Thoutmôsis III. La tombe de Néfertari. Les reliefs martelés d'Hatshepsout et d'Akhenaton.

**Ce qui est implémenté aujourd'hui (RÉALISÉ, non arbitré comme définitif) :**
- Couleurs : or `#f0c060`, texte blanc chaud `#f6ecd6`, pierre sombre `#17140f`, pierre claire `#221d15`.
- Fond provisoire du panorama de l'accueil : dégradé brun-noir, remplaçable par la variable `--panorama-fond` en tête de `css/accueil.css`.
- Police : Georgia, avec repli sur une police à empattements.
- Visuels : porte égyptienne en gros plan sur l'accueil, fleuve du panorama en bandeau sur la page Réalisations.

**Règles pour les visuels.** Un seul paragraphe de style réutilisé à chaque génération. Pas de faux hiéroglyphes ni de texte généré dans les images. Fichiers légers.

## 4. Fonctionnalités

| Fonctionnalité | Statut | Fichiers |
|---|---|---|
| Navigation à cinq entrées sur toutes les pages | RÉALISÉ | toutes les pages |
| Accueil : porte, gravures qui s'illuminent, battants qui s'ouvrent, lumière dorée, puis panorama et deux lignes | RÉALISÉ, rythme à valider sur téléphone | `index.html`, `css/accueil.css`, `js/accueil.js` |
| Accueil : repli sans JavaScript, mouvement réduit, accès clavier, lien d'accès direct | RÉALISÉ | idem |
| Accueil : porte jouée une seule fois par onglet. Retour par « Accueil » sans porte. Mémoire `sessionStorage`, effacée à la fermeture de l'onglet | RÉALISÉ le 2026-12-12, test navigateur à faire | `js/accueil.js` section 1, `css/accueil.css` section 6f |
| Accueil : toute la porte est cliquable et tactile, sans bouton. Entrée ou Espace au clavier. Le lien d'accès direct est conservé | RÉALISÉ le 2026-12-12, test navigateur à faire | `index.html` 2b, `js/accueil.js` section 5 |
| Page Réalisations : image fleuve, barque et trois dieux en fond, avec l'animation cadrée avec Codex | EN ATTENTE, éléments manquants | `realisations.html`, `css/realisations.css` |
| Page Réalisations : bandeau du fleuve, deux lignes cliquables séparées par un filet d'or | RÉALISÉ, focus clavier à vérifier | `realisations.html`, `css/realisations.css` |
| Fiche Nexi : Infection, sept rubriques et lien de retour | RÉALISÉ, contenu vide | `realisation-nexi-infection.html` |
| Fiche Enquête SOC, sept rubriques et lien de retour | RÉALISÉ, contenu vide | `realisation-enquete-soc.html` |
| Page Compétences avec matrice compétences et réalisations | Structure seule | `competences.html` |
| Page Veille, tableau Sujet, Ce que j'en retiens, Source | Structure seule | `veille.html` |
| Page Contact avec tableau des logiciels et lien GitHub | RÉALISÉ, adresse mail absente | `contact.html` |
| Styles des pages Compétences, Veille et Contact | Prévu, non fait | aucune feuille de style |
| Panorama définitif sur l'accueil | Prévu, non fait | variable `--panorama-fond` |
| Reflets et clapotis activable du fleuve | Prévu, finition P3 | aucun |
| Mini-vidéo de transition d'environ cinq secondes | Idée, à rouvrir | aucun |
| Pages Parcours, Projet professionnel, Mentions légales | Recommandées par le cours, non faites | aucun |

## 5. Contenus déjà rédigés

**Accueil.**
- Porte : « Yohan Lassablière », « BTS SIO, option SISR », lien « Accéder directement au portfolio ». À VALIDER. Le bouton a été retiré : « Entrer dans la Douât » n'est plus visible et sert seulement de libellé pour les lecteurs d'écran.
- Panorama : « Première heure de la nuit », « Mes réalisations ». À VALIDER.
- Titre : « Bonjour rejeton d'Apep ! ». Texte de Yohan, jugé risqué devant un jury.
- À propos : « Je me nomme Yohan », « Ancien pharaon oublié... Damnatio memoriae ! ». Texte de Yohan.
- Objectifs : Infiltration, Défense, Rétro-ingénierie. Texte de Yohan.
- Une journée : « 8h : Réveil », « 12h : Bouffe », « 23h : Dodo ». Texte de Yohan, provisoire.
- Création : lien « Ma première abomination » vers le jeu Nexi : Infection.
- Titre de l'onglet : « Ma Doûat... ».

**Réalisations.** « Salon Your Future », « Mes réalisations », « Nexi : Infection » avec « Modifier un jeu par le code · SLAM », « Enquête SOC » avec « Découvrir l'analyse d'un incident · SISR ». À VALIDER.

**Contact.** Titre « Contact », sous-titre « Mon champ de roseaux », tableau : Cisco Packet Tracer, labo virtuel de simulation réseau ; GitHub, mise en ligne de projets liés au codage ; Thunderbird, regroupement de boîtes mails. Lien « Mon GitHub ».

**Non rédigés.** Les sept rubriques des deux fiches, les compétences, la veille, les passions, l'introduction du contact et l'adresse mail.

## 6. Contraintes imposées par le professeur

Sources : https://www.reussirmonbtssio.com/tp/fiche-portfolio-attendus et https://www.reussirmonbtssio.com/cours/projet-e5/portfolio. La fiche est en partie réservée aux comptes connectés. Les chapitres du cours sur le règlement, les compétences, le tableau de synthèse et la grille n'ont pas encore été lus.

- **Cinq sections** : Accueil / À propos, Compétences, Réalisations, Veille, Contact. Le jury doit s'y retrouver en dix secondes.
- **Fiche de réalisation** : Contexte, Objectif, Démarche, Résultat, Compétences, Bilan, plus deux à quatre preuves. La démarche contient au moins un choix argumenté, du type « j'ai choisi X plutôt que Y parce que ».
- **Preuves** : viser au moins une trace datée par réalisation, avec des noms de fichiers parlants.
- **Compétences** : intitulés exacts du référentiel, deux à quatre par réalisation, pas la même partout.
- **Veille** : au moins deux sujets, au format Sujet, Ce que j'en retiens, Source.
- **Vérité** : tout doit être vrai et refaisable par l'étudiant.
- **Accès** : portfolio ouvert sans compte ni mot de passe, à une adresse stable jusqu'à la fin de l'oral. Un portfolio inaccessible coûte dix points.
- **Après le dépôt** : ne plus changer l'adresse ni remanier le contenu, seulement corriger les coquilles.
- **Tests** : navigation privée, autre ordinateur, téléphone en données mobiles.
- **Honnêteté** : mention conseillée « portfolio web construit avec une IA, relu et adapté par moi », avec une capture.
- **Design** : le jury note les compétences, pas le design. Un site sobre et clair vaut mieux qu'un site animé.

## 7. Points restant à arbitrer

1. **Option SISR confirmée.** Nexi : Infection peut être présenté comme création SLAM du salon, mais pas comme AP SISR évaluée. La sélection des deux réalisations évaluées reste à valider.
2. **Les textes marqués À VALIDER** de l'accueil et de la page Réalisations.
3. **Le titre « Bonjour rejeton d'Apep ! »** et le registre familier de la journée type.
4. **L'orthographe de Douât.** Le titre de l'onglet écrit « Doûat ».
5. ~~**Le titre principal manquant** de la page Réalisations.~~ Résolu le 2026-12-12 : « Mes réalisations » est devenu le `h1`.
6. **Le poids de l'image de la porte**, d'environ 2,5 Mo, lourd pour un téléphone en données mobiles.
7. **Le panorama définitif** est validé (`assets/visuels/panorama-douat.webp`) ; intégration et cadrage mobile restent à faire.
8. **L'hébergement.** GitHub Pages est en service. Un plan antérieur de ChatGPT prévoyait Vercel. Une seule adresse finale doit être retenue avant de remplir le tableau de synthèse.
9. **Canal des consignes.** Ce document de liaison GitHub est le point de coordination actuel ; Claude doit le rapprocher de `docs/consignes-en-cours.md` en local, sans écraser les travaux non synchronisés.
10. **La date officielle de dépôt** et les consignes de l'établissement.
11. **Les pages recommandées par le cours** : Parcours, Projet professionnel, Mentions légales.
12. **Le contenu réel de l'Enquête SOC**, qui doit être vrai et refaisable.
13. **Le fond animé de la page Réalisations, non intégré faute d'éléments.**
    - L'image fleuve, barque et trois dieux est déjà dans le dépôt : `assets/visuels/panorama-douat.webp`, 1672 × 941 px. Elle sert déjà de bandeau de 30 % de la hauteur d'écran, cadré sur l'eau. Les dieux y sont donc à peine visibles.
    - À préciser : le cadrage voulu, soit le bandeau actuel, soit l'image en fond plein écran derrière la liste, soit l'image entière en haut.
    - L'animation cadrée dans la discussion Codex n'a été retrouvée dans aucun fichier du projet, et Claude Code n'a pas accès à cette discussion. Il faut la décrire précisément : ce qui bouge, la durée, si elle tourne en boucle, si elle est déclenchée ou activable, et son comportement en mouvement réduit.
    - Seule trace écrite : « reflets et clapotis activable du fleuve », prévu en finition P3. Ce n'est pas assez précis pour être intégré sans inventer.
14. **Aucune indication visible pour ouvrir la porte** depuis le retrait du bouton. Le curseur devient une main à la souris, mais rien n'est affiché sur téléphone. Ajouter un court texte, par exemple « touchez la porte », serait un nouveau contenu, donc à décider.

## 8. Prochaines étapes

**P1, indispensable avant lundi :**
- Écrire l'accroche, l'À propos et les passions, à partir des faits fournis par Yohan.
- Remplir la fiche Nexi : Infection, avec au moins une trace datée.
- Remplir les compétences avec les intitulés exacts du référentiel.
- Écrire deux sujets de veille avec leurs sources.
- Ajouter l'adresse mail de contact.
- Tester le site en navigation privée et sur téléphone, puis reporter l'adresse dans le tableau de synthèse.

**P2, si possible :** remplir la fiche Enquête SOC, donner un style sobre aux pages Compétences, Veille et Contact, préparer le tableau de synthèse.

**P3, s'il reste du temps :** panorama définitif sur l'accueil, reflets et clapotis du fleuve, mini-vidéo.

## 9. Mode de travail pour la suite

- **Les briefs pour Claude Code** suivent ce format : Priorité, Objectif, Fichiers concernés, Contenu exact, Critères de réussite, Hors périmètre. Moins de 300 mots.
- **Les textes rédigés par ChatGPT** sont des brouillons à partir des faits de Yohan, marqués « A VALIDER PAR YOHAN ».
- **Claude Code** n'intègre que ce que Yohan valide, garde le code balisé, et ne publie qu'avec son accord.
- **Le budget de Claude Code est limité** : regrouper les demandes par page.

## 10. Reprise du cadrage Codex et corrections prioritaires — 12 décembre 2026

Cette section actualise et prime sur les indications antérieures contradictoires. Source : échange Codex transmis par Yohan et corrections explicites de Yohan, puis lecture des fichiers GitHub au commit d26bc3a. Ne pas publier la conversation brute ni les documents personnels.

### 10.1 Décisions et attentes validées
- Ambition : site cinématographique, immersif, original, fluide et professionnel ; pas une simple décoration égyptienne, ni une interface à boutons et encadrés vieillissants. Le jury doit pouvoir accéder directement aux cinq rubriques. Parcours narratif guidé mais jamais obligatoire ; quelques étapes fortes, pas douze écrans imposés.
- Porte fermée : gros plan de pierre bord à bord, joint vertical central, disque solaire ailé, pas de décor ou d'encadrement extérieur. Visuel validé : `assets/visuels/porte-gros-plan.png`. Identité et formation sur la pierre : « Yohan Lassablière », « BTS SIO, option SISR ». Le texte « Entrer dans la Douât » peut servir d'indication discrète, mais **aucun bouton visuel** pour l'ouverture : cliquer/toucher n'importe où sur la scène. Conserver clavier, accès direct distinct et mouvement réduit.
- L'introduction ne doit pas se rejouer lors d'un retour par Accueil. Proposition technique : état de session, sans imposer une persistance entre visites distinctes (à valider si nécessaire).
- Séquence : le sceau égyptien se soulève/se déverrouille avant les battants ; la lumière dorée apparaît pendant leur ouverture, envahit progressivement l'écran sans flash blanc puis s'efface pour révéler le paysage. Effet de bande-annonce, pas de barre lumineuse ni de tracés vectoriels artificiels. Le rythme exact doit être jugé en mouvement, cible initiale de 2–3 s.
- Panorama validé : `assets/visuels/panorama-douat.webp`, vue depuis la barque solaire, Seth proche à droite, Oupouaout à la proue, Rê sous son sanctuaire, fleuve au centre. Après dissipation de la lumière, apparition élégante et successive de « Première heure de la nuit » et « Mes réalisations » (lien). Ne pas répéter l'identité sur cet écran. Préserver le décor, notamment Seth et la proue en portrait.
- La scène doit vivre : ondulations/reflets discrets localisés sur l'eau ; souhait de mouvements très légers des têtes des divinités sans effet de marionnette ; clapotis doux contre la coque, activable et désactivable, volume faible. Pas d'animation massive de toute l'image. Le mouvement des divinités demande un essai technique, pas une promesse de résultat. Source audio candidate mentionnée dans Codex : https://sfxmint.com/sounds/water-lapping-04 (licence et boucle à vérifier avant intégration).
- Réalisations : liste sobre de titres cliquables ouvrant des fiches distinctes ; pas de texte envahissant le panorama, ni de cartes chargées. Le groupe Salon Your Future relie Nexi : Infection et Enquête SOC. Le rendu actuel en bandeau tronqué ne convient pas à Yohan : réutiliser le panorama validé avec les trois dieux et la barque visibles et les animations d'ambiance attendues ; la composition finale (plein écran, hauteur, placement des titres) reste à cadrer avec Yohan, ne pas inventer.
- Récit : Seth dès la première heure, retrouvé à la septième heure face à Apophis ; Apophis éventuellement suggéré au loin avant sa rencontre (détail proposé, à valider). Pesée du cœur en conclusion pour les compétences. Écrits de Thot pour la veille et Champs de roseaux pour le contact restent des correspondances à finaliser. Ne pas imposer de métaphore technique artificielle.
- Option SISR confirmée. Nexi : Infection est une création SLAM du salon, distincte des AP SISR évaluées. Enquête SOC : atelier de découverte d'analyse d'incident ; Nexi : jeu modifiable par le visiteur, avec possibilité de repartir avec sa version et le code. Deux réalisations bien documentées plutôt que beaucoup de fiches superficielles ; choix des réalisations évaluées à confirmer, pistes SISR : Enquête SOC, GLPI, Wireshark. Ne pas inventer de contributions personnelles ni de preuves. La vidéo de démonstration Nexi (ex. modification des PV 100 à 999, à vérifier sur le vrai jeu) est facultative, après les priorités.

### 10.2 Audit du code publié (d26bc3a)
| Point | Constat |
|---|---|
| Porte gros plan | Présente dans le dépôt ; animation actuelle déclenchée uniquement par le bouton |
| Retour Accueil | Aucun stockage d'état ; l'intro se relance |
| Sceau | Le CSS applique un filtre de luminosité à l'ensemble des battants et une lueur verticale au joint ; aucun calque de sceau animé précisément |
| Chronologie | JS : 900 + 700 + 1800 + 1400 ms = 4800 ms avant fin de l'intro ; texte après délai supplémentaire. CSS : le calque lumière est dans le cadre masqué au fondu, raccord à vérifier/corriger |
| Panorama accueil | Variable CSS encore égale à un dégradé provisoire, pas au WebP validé |
| Réalisations | Le WebP est référencé, mais bandeau de 30vh (min 12rem), recadrage 58 %, fondu vers pierre ; liste présente, aucune animation ni audio |
| Aperçu Codex | `assets/visuels/apercu-ouverture-douat.mp4` absent de main (404) ; génération locale lancée, intégrité non confirmée après interruption quota. Prévu : 1280×720, 30 fps, 90 images, 3 s, sceau soulevé, battants, zoom léger, lumière et panorama |

### 10.3 Avant toute intégration : rapprochement local / GitHub
**P1 — Contrôle non destructif.** Claude vérifie le dossier local Mon-site, le statut Git et les différences avec main, le fichier `docs/consignes-en-cours.md` et l'existence/intégrité de l'aperçu MP4 (durée, lecture, rendu). Signaler les écarts et conserver les travaux non suivis. Ne pas écraser, commiter ou publier de code sans accord de Yohan. Le dossier local n'est pas accessible depuis ChatGPT dans cette conversation.

### 10.4 Brief suivant (à intégrer après contrôle et accord)
**Priorité : P1.** Objectif : remettre l'accueil en conformité fonctionnelle et visuelle avant les finitions. Fichiers : index.html, css/accueil.css, js/accueil.js et ressources validées. Supprimer le bouton visuel d'ouverture ; rendre la scène interactive sur toute sa surface avec clavier et accès direct. Ne pas rejouer l'intro au retour Accueil. Rétablir le panorama validé et les deux lignes. Reprendre le sceau et le raccord doré selon 10.1 ; vérifier l'aperçu Codex s'il existe avant de choisir la technique. Tester première visite, retour, double clic, accès direct, clavier, mouvement réduit, sans JS, mobile et fluidité réelle. Hors périmètre : nouvelle image, réécriture des fiches, publication sans accord. Les changements de composition de Réalisations feront l'objet d'un brief séparé après validation.

### 10.5 Priorités pédagogiques et suivi
Les cinq pages doivent être complètes pour le rendu de travail, avec deux réalisations solides, compétences justifiées, veille (deux sujets réellement étudiés et sourcés), contact et navigation vérifiée. Le choix du contact public et des sujets de veille reste à cadrer. Conserver l'adresse GitHub Pages existante. Mettre à jour la synthèse pédagogique locale après chaque intégration ; expliquer en français les mécanismes, choix, tests et limites. Mettre à jour ce même document de liaison après les décisions validées. Aucun code n'a été changé par ChatGPT dans cette mise à jour.

## 11. Navigation immersive et contrôle local — 12 décembre 2026

Cette section complète et prime sur les dispositions contradictoires antérieures.

### Décisions de Yohan
- Remplacer le bandeau horizontal permanent des cinq sections par un panneau latéral ouvrant, discret. Garder les cinq libellés explicites, l'accès direct pour le jury et l'accessibilité clavier. Le côté, l'icône et le style précis restent à arbitrer.
- Après l'ouverture de la porte, conserver le panorama de la première heure et le lien « Mes réalisations » vers la liste. Sur la page de liste, révéler progressivement le titre « Mes réalisations », puis les intitulés des ateliers un à un, par un effet de sable/poussière qui dévoile les caractères. Pas d'apparition simultanée. Le minutage et le rendu précis restent à valider. Prévoir un affichage immédiat sans JS ou avec mouvement réduit.
- Dans les fiches, proposer un petit bouton « Continuer la traversée », ainsi qu'un retour vers la liste. La destination de la progression reste à arbitrer ; ne pas imposer un ordre entre Veille et Compétences avant validation. La traversée reste facultative grâce au panneau latéral.
- Yohan souhaite produire l'animation d'ouverture à partir des visuels validés via son compte Gemini. ChatGPT cadre le mouvement et le prompt ; aucun accès au compte Gemini ni génération vidéo par ce compte n'est confirmé. Ne pas substituer un rendu non validé.

### Contrôle local communiqué par Claude
- Au moment du contrôle, GitHub était en avance du seul commit documentaire 9e41c7a ; aucun commit local absent du dépôt et aucune modification locale des fichiers suivis. Code identique.
- Ressources non suivies en local : assets/visuels/apercu-ouverture-douat.mp4 et porte-fermee.png (selon rapport Claude). Ne pas les publier automatiquement.
- Aperçu MP4 local vérifié par Claude : 1,49 Mo, 3 s, 90 images, 1280 × 720, 30 fps, lecture intégrale sans erreur. À 1,5 s, large bande verticale beige unie. Intégrité technique confirmée par Claude, qualité esthétique non validée. ChatGPT propose de ne pas l'intégrer telle quelle.
- docs/consignes-en-cours.md contient encore l'ancien brief Réalisations. Récupérer le document de liaison actualisé avant toute intégration ; rapprocher les consignes locales sans écraser les fichiers non suivis.
- Aucun changement de code demandé dans ce commit documentaire. Prochaine étape : cadrage visuel et ordre de traversée avec Yohan, puis brief d'intégration validé.

## 12. Mouvement de traversée du panorama — 12 décembre 2026

**Souhait exprimé par Yohan :** animer les falaises latérales du panorama validé de la barque pour donner la sensation d'avancer sur le fleuve, en cohérence avec la traversée. Conserver la scène et son identité visuelle.

**Proposition technique à valider sur aperçu :** parallaxe en profondeur ; falaises proches défilant lentement vers les bords, reliefs éloignés moins mobiles, horizon quasi stable, eau animée, barque et divinités relativement stables avec éventuellement un balancement léger. Éviter un zoom uniforme de toute l'image, les déformations des personnages, les raccords de boucle visibles et tout déplacement du texte HTML. Une image unique ne contient pas les zones occultées : un rendu vidéo image-vers-vidéo ou des calques séparés peuvent être nécessaires. Tester la boucle, le cadrage mobile, le poids et le mode mouvement réduit. Le mouvement doit rester discret pour le jury. L'outil et la méthode définitive restent à choisir après comparaison des rendus ; Gemini est envisagé avec Yohan, sans accès ni génération confirmés à ce stade. Aucun code ni visuel modifié dans ce commit documentaire.

## 13. Ordre narratif de la traversée — 12 décembre 2026

Cette section prévaut sur les ordres narratifs antérieurs. Yohan souhaite intégrer « À propos » à l'accueil, avant la première heure, et préfère explicitement la Bibliothèque de Thot à la simple appellation « Écrits de Thot ».

Ordre retenu pour le cadrage :
1. Seuil : porte et introduction cinématographique.
2. Accueil / À propos : présentation et contexte du parcours, avant les réalisations.
3. Première heure : Mes réalisations, liste et fiches.
4. Bibliothèque de Thot : Veille.
5. Pesée du cœur : Compétences.
6. Contact : conclusion du parcours, associée aux Champs de roseaux conformément au concept antérieur.

Le panneau latéral conserve l'accès direct aux cinq sections. « Continuer la traversée » suit cet ordre ; dans les fiches de réalisation, maintenir aussi le retour à la liste. La scène exacte du prologue, la répartition des visuels existants entre accueil et réalisations, les transitions, les textes et la place de la rencontre avec Apophis restent à préciser avec Yohan. Proposition non validée : progression visuelle de l'obscurité vers la lumière au fil du parcours. Ne pas modifier le code à partir de ces seules orientations sans brief d'intégration validé.

## 14. Attribution définitive des premières heures et réserve cybersécurité — 12 décembre 2026

Cette section prévaut sur les correspondances contradictoires antérieures, notamment la section 13.
- Première heure de la nuit = Accueil / À propos, avec le panorama déjà validé de la barque et des trois divinités. Conserver l'idée du déplacement sur le fleuve.
- Quatrième heure de la nuit, domaine de Sokar = Mes réalisations. Le franchissement des obstacles et l'effort symbolisent l'apprentissage et les projets. Nouveau visuel à cadrer avec Yohan ; aucun visuel définitif choisi.
- Septième heure = rencontre et combat de Seth avec Apophis, à réserver à une partie cybersécurité distincte. Yohan souhaite conserver cette étape dans le concept. Contenu et intégration selon le temps disponible ; pistes : TP sur Petya, Stuxnet et un troisième logiciel malveillant dont le nom reste à retrouver. Ne pas inventer les travaux ni leurs résultats. Ne pas publier une section vide ; son emplacement dans la navigation directe reste à arbitrer.
- Ensuite : Bibliothèque de Thot (Veille), Pesée du cœur (Compétences), Champs de roseaux (Contact).
- La progression guidée et le panneau latéral restent acquis. L'étape cybersécurité peut être ajoutée ultérieurement entre Réalisations et Veille sans bloquer la version initiale ; proposition de mise en œuvre, pas de nouveau choix graphique validé.
Aucun code modifié. Prochaine décision : représentation visuelle du domaine de Sokar.

## 15. Première heure — présentation progressive au scroll

**Validé par Yohan :** l'accueil / À propos prend la forme d'un récit progressif au scroll, sobre, élégant et cinématographique, sur le panorama validé de la barque et des trois divinités. Le visiteur maîtrise son rythme de lecture ; le paysage continue de vivre discrètement en arrière-plan. Éviter les gros pavés, encadrés massifs et effets ostentatoires. Conserver le panneau latéral, la lisibilité et l'accès direct, ainsi qu'un repli sans JS et en mouvement réduit.

**Proposition de découpage éditorial, textes à valider :** arrivée (« Première heure de la nuit »), passé professionnel, tournant de la reconversion informatique, ambition en cybersécurité. En fin de présentation, « Continuer la traversée » mène au domaine de Sokar / Réalisations. Les textes exacts, la disposition et les effets précis restent à cadrer avec Yohan. Aucun détail personnel sensible à publier sans accord explicite. Aucun code modifié.

## 16. Intégration Claude Code : navigation latérale et révélation de la Première heure — 12 décembre 2026

Brief P1 « vraie logique de traversée », publié sur GitHub avec l'accord de Yohan. L'intégration a été alignée sur les sections 11 et 13 : là où le brief et ces sections divergeaient, les sections les plus récentes ont été suivies.

| Élément | Ce qui est fait | Où |
|---|---|---|
| Navigation | Le bandeau horizontal est supprimé. Un cartouche « Menu » discret, en haut à droite avec une icône à trois traits, ouvre un panneau latéral qui glisse depuis la droite. Il contient Accueil, Réalisations, Compétences, Veille et Contact, et la page en cours apparaît en or. C'est une balise `<details>`, qui s'ouvre sans JavaScript. Échap et un clic à côté le ferment, grâce à `js/menu.js`. | `css/menu.css`, `js/menu.js`, header de `index.html`, `realisations.html` et des deux fiches |
| Porte | Inchangée : elle s'ouvre sur le panorama de la Première heure, avec le lien « Mes réalisations », comme le demande la section 11. | `js/accueil.js`, identique au commit 158d233 |
| Mes réalisations | Révélation progressive par un balayage de sable : un masque en dégradé glisse de gauche à droite, et le texte passe de flou, doré et poudreux à net. Ordre : a « Première heure de la nuit », b « Mes réalisations » avec « Salon Your Future », c « Atelier Nexi : Infection », d « Enquête SOC ». Le décalage est de 0,8 s et chaque balayage dure 1,6 s, réglables par variables. L'effet est en CSS seul, donc il marche aussi sans JavaScript. En mouvement réduit, tout est affiché d'emblée. | `realisations.html`, `css/realisations.css` section 5b |
| Titre | « Mes réalisations » devient le `h1` de la page, qui n'en avait pas. Le libellé du premier atelier devient « Atelier Nexi : Infection », comme dans le brief. | `realisations.html` |
| Fiches | Ajout en bas de chaque fiche de « Retour aux réalisations » et de « Continuer la traversée », bouton doré. Les deux mènent à `veille.html`, selon l'ordre de la section 13. Le lien de retour en haut de fiche est conservé. | les deux fiches, `css/realisations.css` section 6b |

**Restent à arbitrer :**
- **Le côté, l'icône et le style du menu.** C'est une proposition de Claude ; la section 11 laisse ces choix ouverts.
- **Le rendu et le minutage du sable.** C'est un balayage ligne par ligne, pas encore caractère par caractère. À juger en mouvement.
- **Les pages Compétences, Veille et Contact.** Elles n'ont toujours aucune feuille de style, ni le nouveau menu. Elles affichent leur ancienne liste de liens.
- **« Continuer la traversée » depuis la Veille, puis les Compétences.** Ces boutons sont à ajouter quand ces pages seront traitées.
- **Le doublon de « Première heure de la nuit ».** Le texte apparaît sur le panorama de l'accueil et en tête de « Mes réalisations ».
- **Tests.** Rien n'a été testé dans un navigateur, car le serveur local a été refusé. Seuls la syntaxe, les accolades, les liens internes et les titres ont été contrôlés.
- **Écart avec la section 14, arrivée pendant l'intégration :** « Mes réalisations » y devient la **Quatrième heure, domaine de Sokar**, et la Première heure revient à l'Accueil et à l'À propos. La page publiée affiche encore « Première heure de la nuit » en premier élément, comme dans le brief. Il faudra la remplacer par « Quatrième heure de la nuit » ou par un autre libellé, après accord de Yohan. Le bouton « Continuer la traversée » des fiches mène à la Veille, ce qui reste cohérent tant que l'étape cybersécurité, la Septième heure, n'existe pas.
- **Écart corrigé le 2026-12-12 avec l'accord de Yohan :** la page « Mes réalisations » affiche désormais « Quatrième heure de la nuit » en premier élément. Le panorama de l'accueil garde « Première heure de la nuit ».
- **Retrait le 2026-12-12, à la demande de Yohan :** le texte « Salon Your Future » est retiré de la page « Mes réalisations ».

## 16. Accueil / À propos — structure éditoriale validée

Yohan valide la proposition éditoriale précédente, y compris la transformation de « Dans ma peau une journée » en quotidien d'alternant et le déplacement du tableau des logiciels de Contact vers Accueil / À propos. Cette section prévaut sur les décisions antérieures concernant les logiciels et l'ancien contenu d'index.html.

### Contenu retenu pour l'accueil
- Ouverture : « I — Première heure de la nuit », « Damnatio memoriae », « Un nom effacé. Une histoire à reconstruire. »
- 01 — Mon identité / Qui suis-je ? : « Yohan Lassablière, ancien directeur dans la restauration, aujourd'hui étudiant en BTS SIO, option SISR, et en alternance dans un service informatique. »
- 02 — Mon parcours / Une nouvelle existence : « Après plusieurs années dans le management et la gestion opérationnelle, j'ai choisi de donner une nouvelle direction à mon parcours professionnel en me tournant vers l'informatique. »
- 03 — Mes univers / Au-delà de l'informatique : Soulslike — « La persévérance, le défi et la découverte. » ; Mythologie égyptienne — « Un univers de symboles, de dualité et de transformation. » ; Mangas seinen — « Des récits complexes et des personnages confrontés à leurs propres limites. »
- 04 — Mes ambitions / Ma destination : « Évoluer dans la cybersécurité et me spécialiser dans les tests d'intrusion. » Axes d'intérêt : infiltration, défense, rétro-ingénierie (ne pas les présenter comme des compétences déjà maîtrisées).
- 05 — Mon quotidien / Au fil de la traversée : proposition rédactionnelle « Entre formation et alternance au sein du service informatique d'une enseigne de restauration, je confronte mes connaissances théoriques aux besoins concrets de l'entreprise. Chaque journée représente une occasion d'apprendre, d'expérimenter et de progresser. »
- 06 — Mes outils / Les instruments de ma traversée : Cisco Packet Tracer (simulation réseau), Wireshark (capture et analyse du trafic), VirtualBox (virtualisation et tests), GLPI (gestion de parc et incidents), GitHub (versions et publication de projets), Thunderbird (messageries). N'afficher que les usages réels ; ne pas revendiquer un déploiement professionnel de GLPI. Présentation légère des outils et usages ; logos facultatifs, à utiliser seulement s'ils sont disponibles et adaptés.
- Conclusion : « Continuer la traversée » vers « IV — Le domaine de Sokar », page Réalisations.

### Brief d'intégration regroupé — Accueil (P1)
Objectif : remplacer les anciens textes de l'accueil par le récit au scroll validé, sans dégrader le parcours d'ouverture. Fichiers : index.html, css/accueil.css, js/accueil.js, contact.html (déplacement des outils uniquement), fichiers menu si nécessaire. Respecter les décisions 10 à 16 dans leur ordre de mise à jour : porte plein écran cliquable, une seule intro par session, panneau latéral, panorama de la barque réservé à la première heure / À propos, progression au scroll, textes lisibles sur fond vivant. Remplacer « Bonjour rejeton d'Apep ! », les horaires familiers et le lien de création isolé ; déplacer les créations vers Réalisations. Corriger l'orthographe Douât. Pas de gros encadrés ni de galerie d'images de passions imposée ; privilégier l'élégance et la lisibilité. Conserver accès direct, clavier, repli sans JS et mouvement réduit. Le paragraphe quotidien et les intitulés secondaires sont des propositions rédactionnelles issues du cadrage accepté ; ajustements éditoriaux possibles avec Yohan. Les animations vidéo définitives (Gemini, sceau et mouvement du paysage) ne sont pas encore disponibles/validées : ne pas inventer de ressources ni remplacer les visuels validés. Tester mobile et ordinateur, navigation et bouton de progression. Garder les commentaires français et la synthèse pédagogique à jour. Pas de publication du code sans accord de Yohan.

## 17. Ordre définitif de la traversée — 12 décembre 2026

Validé par Yohan : placer la Bibliothèque de Thot avant les Réalisations, afin de symboliser l'acquisition des connaissances avant leur mise en pratique.

Ordre : Seuil (porte), I — Accueil / À propos, Bibliothèque de Thot (Veille), IV — Domaine de Sokar (Réalisations), VII — Apophis (Cybersécurité, facultatif), Pesée du cœur (Compétences), Champs de roseaux (Contact).

Cette décision prévaut sur les liens et ordres indiqués aux sections 13 à 16. Le bouton « Continuer la traversée » de l'accueil doit désormais mener à veille.html ; celui de Veille à realisations.html ; celui des Réalisations à Compétences si l'étape Cybersécurité n'est pas prête. Adapter également l'ordre du panneau latéral en conservant les cinq sections obligatoires et leurs libellés explicites. Le contenu éditorial de l'accueil reste validé et ne doit pas être rouvert. L'illustration du domaine de Sokar a été validée et placée dans le dossier partagé selon Yohan ; emplacement exact non vérifié. Règle artistique : même barque, mêmes divinités, même vue à la première personne, décor évolutif. Aucun changement de code dans ce commit.

## 18. Animation de la traversée entre les sections

**Exigence exprimée par Yohan :** distinguer la consultation libre via le menu et la traversée guidée. Au clic sur « Continuer la traversée », montrer une véritable sensation d'avancement de la barque vers le domaine suivant. Rendu fluide, dynamique, élégant. Pendant la lecture, les côtés peuvent rester fixes et l'eau être animée ; ce choix reste ouvert.

**Proposition technique de ChatGPT, à valider sur aperçu :** animations ambiantes discrètes (eau, reflets, flammes, poussière, éventuellement léger balancement), puis transition réutilisable : effacement des textes, déplacement apparent du décor et remous, brume masquant le changement de domaine, dévoilement du nouveau panorama et titre. Durée indicative 3–5 s, à tester. Préserver la composition à la première personne, les trois dieux et la barque. Une séparation des calques ou une vidéo image-vers-vidéo peut être nécessaire ; ne pas prétendre qu'un zoom uniforme produit une vraie parallaxe. Menu direct et mode mouvement réduit : accès rapide sans animation imposée. Précharger les ressources utiles et prévoir un repli sans JS. Ne pas intégrer une animation non validée. Illustration Bibliothèque de Thot générée et appréciée par Yohan ; aucun chemin de fichier partagé vérifié. Aucun code modifié.

## 19. Correction impérative de direction artistique — immersion plein écran

**Validé explicitement par Yohan :** la proposition de transition de la section 18 lui convient. En revanche, il rejette le rendu actuel décrit dans Réalisations : bandeau horizontal illustré suivi d'une page marron contenant les textes et choix, aspect fenêtre ancienne. Cette correction est transversale et prioritaire : l'illustration constitue le fond immersif de chaque domaine, pas un bandeau décoratif. Le paysage et la barque restent visibles pendant la lecture et les interactions. Les textes HTML et liens apparaissent directement par-dessus, sobres et élégants, avec révélation progressive. Pas de grands panneaux opaques, ni de succession image puis fond marron, ni de rupture de composition. Préserver la lisibilité par un voile localisé, ombres discrètes ou gradient léger si nécessaire ; ne pas masquer l'illustration. Conserver le menu latéral accessible, la navigation directe, le scroll piloté par le visiteur et la transition de déplacement de la barque au clic sur Continuer la traversée. L'avancement à travers les domaines doit donner l'impression de rester dans un seul monde, sur le modèle de l'immersion progressive évoquée par Yohan dans son autre site. 

**Piste d'intégration pour Claude :** fond plein viewport persistant derrière le contenu (calque fixe ou sticky selon besoins et compatibilité mobile), contenu en flux superposé, pas de bannière recadrée à 30vh ; vérifier cadrage mobile, contraste, focus, scroll et mouvement réduit. Les détails CSS et la disposition exacte restent libres sous ces contraintes ; ne pas confondre progression entre sections et obligation de scroll horizontal. Appliquer à Accueil, Veille, Réalisations, Compétences, Contact et future Cybersécurité. Pour les fiches longues, prévoir une lecture accessible sans abandonner la cohérence du fond. Conserver les textes d'accueil déjà validés. Audit visuel réel encore à faire ; le défaut actuel est rapporté par Yohan, pas observé directement par ChatGPT. Aucun code modifié dans ce commit.

## 20. Clôture de l'accueil et correction de la navigation Réalisations

Yohan indique que Claude a réalisé les corrections de fond immersif ; les animations restent à faire et le rendu n'a pas été vérifié directement par ChatGPT. Le bouton « Poursuivre la traversée » est présent dans les fiches de réalisation mais absent de la page qui regroupe les réalisations. Correction demandée : ajouter le bouton sur realisations.html après la liste, vers Compétences (Pesée du cœur), ou vers Cybersécurité uniquement si cette étape est effectivement prête. Ne pas supprimer automatiquement les boutons des fiches ; conserver le retour à la liste et éviter toute navigation forcée.

Priorité immédiate : clôturer Accueil / À propos. Vérifier l'intégration complète des textes et rubriques validés en section 16, avec le fond immersif de la section 19. Ne pas réécrire le contenu sans accord. Le bouton final doit mener à veille.html (Bibliothèque de Thot), conformément à la section 17. Les animations définitives seront traitées séparément. Ensuite seulement, passer au contenu de Veille ; illustration générée, contenu de veille non encore cadré. Aucun code modifié par ChatGPT dans ce commit.

## 21. Intégration Claude Code : décor plein écran (application de la section 19) — 12 décembre 2026

Publié avec l'accord de Yohan. Aucun bandeau ne subsiste sur le site.

| Élément | Ce qui est fait | Où |
|---|---|---|
| Principe | Nouvelle feuille partagée. Le décor du domaine est un calque fixe (`body::before`, `position: fixed`) qui couvre tout l'écran : le texte défile par-dessus et le paysage reste en place. Une page immersive porte `immersif` et une classe d'illustration sur `<body>`. | `css/immersion.css` |
| Illustrations | Copies WebP allégées, les originaux PNG restant à la racine du dossier local, non publiés. Sokar : 222 Ko au lieu de 2,4 Mo. Thot : 286 Ko au lieu de 2,6 Mo. | `assets/visuels/domaine-sokar.webp`, `assets/visuels/bibliotheque-thot.webp` |
| Accueil | La barque est le décor fixe de toute la page. Le panorama est transparent, avec un voile en bas pour les deux lignes. À propos, passions et la suite défilent sur ce même paysage, avec un voile en dégradé localisé sous les textes à gauche. Il n'y a plus de fond blanc. | `index.html` (`immersif fond-barque`), `css/accueil.css` section 8 |
| Veille | La Bibliothèque de Thot occupe tout l'écran. Le menu latéral remplace l'ancienne liste de liens. Le titre et le tableau sont posés sur le décor, avec des filets d'or et sans cases opaques. | `veille.html` (`page-domaine immersif fond-thot`) |
| Mes réalisations | Le domaine de Sokar occupe tout l'écran. Les textes sont en colonne à gauche, sous un voile dégradé, et la barque, Seth et le domaine restent visibles à droite. Le survol est une lueur dorée transparente. | `realisations.html` (`page-liste immersif fond-sokar`), `css/realisations.css` section 4 |
| Fiches | Sokar en fond, avec un voile plus dense pour la lecture longue (74 à 80 %), l'image restant perceptible. | les deux fiches (`page-fiche immersif fond-sokar`) |
| Section 17 | L'ordre du menu devient Accueil, Veille, Réalisations, Compétences, Contact. « Continuer la traversée » des fiches mène aux Compétences, l'étape Cybersécurité n'existant pas encore. | menus des pages, bas des fiches |

**Pas encore fait ou à vérifier :**
- **Compétences et Contact** n'ont ni illustration (Pesée du cœur, Champs de roseaux), ni style, ni menu latéral.
- **Le bouton « Continuer la traversée »** n'existe pas encore sur l'accueil et sur la Veille. Il viendra avec le brief éditorial de l'accueil, section 16.
- **L'animation de transition** entre domaines (section 18) n'est pas faite.
- **Les tests** : le site n'a pas été vu dans un navigateur, faute de serveur local autorisé. Il faut vérifier le contraste, le cadrage sur mobile et le défilement sur iPhone.
- **Ajouté ensuite, à la demande de Yohan (section 20 de ChatGPT) :** bouton « Continuer la traversée » sur `realisations.html`, après la liste, vers `competences.html`. Il apparaît en dernier dans le balayage de sable (`apparition--5`). Les boutons des fiches sont conservés.

## 22. « Continuer la traversée » sur chaque étape, en lien souligné — 12 décembre 2026

Demande de Yohan : le site simule la traversée de la Douât, et chaque catégorie en est une étape. Le lien « Continuer la traversée » doit donc figurer partout. Style voulu : un texte souligné de type lien, et non plus un bouton jaune.

| Étape | « Continuer la traversée » mène à |
|---|---|
| I — Accueil / À propos (`index.html`) | Veille |
| Bibliothèque de Thot (`veille.html`) | Réalisations |
| IV — Domaine de Sokar (`realisations.html` et les deux fiches) | Compétences ; les fiches gardent aussi « Retour aux réalisations » |
| Pesée du cœur (`competences.html`) | Contact |
| Champs de roseaux (`contact.html`) | Aucun lien : c'est la dernière étape |

- **Style :** il est commun à toutes les étapes et se trouve dans `css/immersion.css`, section 6, et non plus dans `realisations.css`. Le texte est souligné, en or et un peu plus grand pour « Continuer », suivi d'une flèche. « Retour » est en blanc chaud. Il n'y a ni cadre ni fond plein.
- **Compétences et Contact** ont maintenant le menu latéral et le cadre commun (`page-domaine immersif`), sur un fond de nuit sombre en attendant les illustrations de la Pesée du cœur et des Champs de roseaux.
- **Quand l'étape VII — Apophis (Cybersécurité) existera**, il faudra insérer son lien entre Réalisations et Compétences.
- **Tests :** rien n'a encore été vu dans un navigateur.

## 21. Bibliothèque de Thot — démarrage de la veille

Yohan accepte les deux grandes thématiques proposées : cybermenaces et sécurité offensive. Il indique n'avoir pas encore pratiqué de veille et souhaite apprendre la méthode. Ne pas inventer d'historique, de lectures ou d'analyses. Date de démarrage du cadrage : 12 décembre 2026. Propositions de périmètres restant à valider : évolution des ransomwares et moyens de protection des entreprises ; évolution des outils de pentest et d'identification des vulnérabilités dans un cadre autorisé. Proposer une collecte RSS, une sélection régulière, des fiches de lecture datées, sourcées et reformulées par Yohan. Distinguer TP historiques et veille d'actualité. Page immersive Bibliothèque de Thot : introduction, méthode, sources, deux sujets et analyses datées, progression vers Réalisations. Aucun article ni outil de collecte effectivement configuré à ce stade. Aucun code modifié.

## 22. Choix des deux sujets de veille — 12 décembre 2026

Yohan choisit de conserver l'évolution des logiciels malveillants (ransomwares, virus et autres familles) afin d'étudier l'ingéniosité des attaquants, et de remplacer le sujet outils de pentest par l'impact de l'intelligence artificielle sur la cybersécurité, côté menace et côté protection, dans une perspective SISR. Cette décision prévaut sur les propositions antérieures de la section 21.

Problématiques rédactionnelles proposées :
1. Comment les logiciels malveillants évoluent-ils pour contourner les mécanismes de protection, et comment les entreprises adaptent-elles leurs défenses ? Axes : ransomwares, virus, vers, chevaux de Troie, infection, propagation, dissimulation, détection et protection ; comparaisons historiques avec Petya et Stuxnet possibles, sans confondre TP historiques et veille actuelle.
2. Comment l'intelligence artificielle transforme-t-elle les cybermenaces et les moyens de défense des systèmes d'information ? Axes : phishing, deepfakes, automatisation offensive, risques propres aux systèmes IA ; détection d'anomalies, analyse de menaces, assistance SOC et réponse aux incidents. Distinguer capacités démontrées, annonces commerciales et hypothèses.

Pour limiter les recoupements : sujet 1 centré sur les malwares et leur évolution ; sujet 2 centré sur le rôle spécifique de l'IA. Les formulations finales, sources RSS et premières fiches de lecture restent à valider et à réaliser avec Yohan. Ne pas inventer d'historique de veille. Aucun code modifié.

## 23. Numérotation des heures — continuité narrative

Yohan souhaite conserver une numérotation cohérente des étapes : I — À propos, II — Bibliothèque de Thot (Veille), IV — Domaine de Sokar (Réalisations), VII — Apophis (Cybersécurité facultative). La Bibliothèque de Thot devient explicitement la deuxième heure de notre adaptation, sans prétendre qu'elle constitue la deuxième heure historique de l'Amdouat. Il n'est pas nécessaire de représenter les douze heures ; conserver leur ordre. Les correspondances de la Pesée du cœur et des Champs de roseaux restent à arbitrer. Adapter titres, transitions et indications de destination en conséquence, sans rouvrir le contenu validé de l'accueil. Aucun code modifié par ChatGPT.


## 24. Refonte des correspondances mythologiques — 12 décembre 2026

Décisions de Yohan, prioritaires sur les attributions antérieures (notamment sections 17 à 23) : I — Accueil / À propos inchangé ; IV — Ro-Sétaou, domaine de Sokar : Veille technologique ; VII — Affrontement contre Apophis : Mes réalisations. La bibliothèque de Thot est retirée du parcours principal, car elle ne constitue pas une heure de l'Amdouat. La section Cybersécurité autonome perd son attribution VII ; son devenir reste à arbitrer. Les deux sujets de veille validés restent inchangés.

IV : obscurité, désert souterrain, chemins sinueux, barque serpentine tractée, serpents et adaptation aux obstacles. Correspondance pédagogique : exploration, anticipation des menaces et adaptation technologique. Rê à tête de bélier. VII : Apophis entrave le voyage solaire ; protection de Mehen, magie d'Isis et neutralisation du serpent par les forces divines. Rê à tête de faucon selon notre convention artistique. Métaphore validée : Apophis comme boss, chaque réalisation représente un coup porté contre lui. Modalités interactives non arrêtées ; ne pas imposer de combat pour consulter les fiches.

Compétences : auparavant Pesée du cœur, sans numéro arrêté ; cette scène relève du Livre des morts, chapitre 125, et non d'une heure de l'Amdouat. Nouvelle correspondance à arbitrer, ainsi que le devenir de la cybersécurité. Contact : Champs de roseaux, XII et Khépri selon adaptation antérieure ; distinguer ce lieu de la renaissance canonique de la XIIe heure.

Règles de cadrage : Amdouat comme référence principale, vérifier chaque heure et ses scènes avant illustration ; documenter lieux, divinités, attributs, événements, symbolique, correspondance pédagogique, éléments visuels essentiels, sources et écarts volontaires. Convention artistique : I–V Rê bélier, VI–XI Rê faucon, XII Khépri scarabée (pas une succession canonique de formes dans l'Amdouat). Conserver la barque, la continuité immersive et la lisibilité pour le jury. Ne pas inventer de scènes présentées comme historiques. Réexaminer les visuels existants, sans prétendre les avoir inspectés. Ne pas modifier le code ni supprimer les anciens visuels à ce stade ; cadrage en cours avec Yohan, intégration ultérieure par Claude.


## 25. Validation des heures XI et XII — 12 décembre 2026

Yohan valide la convergence narrative entre l'Amdouat (voyage de Rê) et le Livre des morts (jugement et destinée de son âme, métaphore de sa reconversion). XI — Le renouvellement du temps / La pesée du cœur (Livre des morts, chapitre 125) : Mes compétences. Le titre doit conserver le numéro et l'intitulé de l'heure de l'Amdouat, accompagné de la mention du passage du Livre des morts. Intitulé français thématique proposé, non présenté comme traduction littérale du nom antique. Illustration : Anubis, balance, cœur, plume de Maât, Thot, Ammit, Osiris ; Rê faucon selon convention artistique. La pesée n'est pas une scène canonique de l'heure XI ; rapprochement assumé avec la justice cosmique de cette heure. XII — La renaissance solaire / Les champs de roseaux (Livre des morts, chapitre 110) : Contact. L'admission de l'âme dans les champs de roseaux accompagne la renaissance solaire. Rê déjà présent dans la barque prend sa forme de Khépri, scarabée : ne pas ajouter un second scarabée indépendant. Proposition visuelle : horizon lumineux, champs fertiles, canaux paisibles, contraste avec les ténèbres précédentes. Les champs de roseaux ne constituent pas le lieu canonique de l'heure XII de l'Amdouat. Conserver la continuité de la barque et des personnages. Parcours validé I À propos, IV Veille, VII Réalisations, XI Compétences, XII Contact ; autres heures non attribuées, cybersécurité autonome à arbitrer. Aucun code ni visuel modifié.


## 26. Cybersécurité transversale — 12 décembre 2026

Décision validée par Yohan : abandonner la catégorie autonome Cybersécurité. Intégrer les contenus pertinents aux catégories existantes selon leur nature : IV Veille (malwares et IA en cybersécurité), VII Réalisations (TP, projets et activités de sécurité réellement effectués et documentés), XI Compétences (acquis démontrés et reliés au référentiel BTS SIO). Éviter les doublons et ne pas inventer de réalisations. Aucun domaine ou heure supplémentaire nécessaire pour la cybersécurité. Parcours principal définitivement retenu à ce stade : I À propos → IV Veille → VII Réalisations → XI Compétences → XII Contact. Cette décision remplace les mentions antérieures de cybersécurité autonome facultative ou à arbitrer. Claude devra respecter cette structure lors de l'intégration ; aucun code ni visuel modifié par ChatGPT.


## 27. Audit illustration I — 12 décembre 2026

Illustration panorama-douat.webp inspectée depuis GitHub. Correction d'identification par Yohan : le dieu à la proue est Oupouaout, l'Ouvreur des chemins, et non Anubis. Seth est un choix scénaristique volontaire de Yohan. Rê à tête de bélier avec disque solaire. Conserver la composition, la barque, les personnages et le décor. Yohan accepte l'ajout de babouins accueillant Rê, motif de la première heure de l'Amdouat ; proposition de placement sur les berges, bras levés en adoration, sans surcharge. Retouche ciblée à réaliser et valider ; aucun visuel ni code modifié à ce stade.


## 28. Variantes de l'heure I et audit de l'heure IV — 12 décembre 2026

I : Yohan souhaite comparer deux variantes avant de choisir : A, panorama actuel avec babouins sur les falaises rocheuses, bras levés en adoration ; B, interprétation de l'horizon occidental (Akhet, passage encadré par deux massifs montagneux, évocation du soleil couchant) avec babouins. Aucun paysage réaliste unique n'est imposé par le texte. Préserver les trois divinités et la continuité de la barque. Ne pas remplacer l'original avant validation.

IV : domaine-sokar.webp inspecté directement depuis GitHub. Rê bélier, Oupouaout, Seth et ambiance sombre cohérents avec notre adaptation ; fleuve navigable incompatible avec le passage aride caractéristique, barque serpentine, chemins en zigzag et serpents absents. Refonte importante proposée : désert souterrain, barque transformée avec têtes de serpent à proue et poupe, tractée par quatre divinités, souffle de feu éclairant le chemin, portes et serpents ailés/à pattes/multicéphales ; Thot présentant l'œil sacré à Sokar comme scène possible. Garder POV et trio ; sculptures de faucons éventuellement conservées comme liberté artistique. Référence vérifiée : https://www.rct.uk/collection/1145263/amduat-the-fourth-hour ; complément https://www.factum-arte.com/resources/files/ff/project_related_materials/hours_leaflet_pdf_web_1.pdf . Composition précise à valider avec Yohan. Bibliothèque de Thot abandonnée ; Yohan prévoit de supprimer son illustration, aucune suppression effectuée par ChatGPT. Aucun code ni visuel modifié.


## 29. Équilibre mythologie et fonction du portfolio — 12 décembre 2026

Yohan valide la refonte de l'illustration IV (Ro-Sétaou, domaine de Sokar) pour corriger ses incohérences majeures. Règle transversale : rechercher un équilibre entre fidélité aux motifs mythologiques essentiels, interprétation réaliste et artistique, et exigences du portfolio BTS SIO. Ne pas reproduire exhaustivement les fresques au détriment de la lisibilité, de la navigation ou des contenus pédagogiques. Préserver la continuité immersive, les personnages récurrents et les espaces de lecture. Les détails de composition restent à valider sur illustration. Aucun code ni visuel modifié.

## 30. Intégration Claude Code : alignement sur le parcours I, IV, VII, XI, XII — 12 décembre 2026

J'ai appliqué les sections 24 à 26 au code. Aucun visuel n'a été supprimé.

| Page | Heure affichée au-dessus du titre | Fond |
|---|---|---|
| `index.html` | Première heure de la nuit (inchangé) | barque, panorama |
| `veille.html` | Quatrième heure de la nuit, Ro-Sétaou, le domaine de Sokar | `domaine-sokar.webp`, l'image actuelle en attendant sa refonte (section 28) |
| `realisations.html` et les deux fiches | Septième heure de la nuit, L'affrontement contre Apophis | nuit sombre, en attendant l'illustration |
| `competences.html` | Onzième heure de la nuit, Le renouvellement du temps · La pesée du cœur (Livre des morts, chapitre 125) | nuit sombre |
| `contact.html` | Douzième heure de la nuit, La renaissance solaire · Les champs de roseaux (Livre des morts, chapitre 110) | nuit sombre |

- La classe `.fond-thot` est supprimée. Le fichier `bibliotheque-thot.webp` reste dans le dépôt jusqu'à ce que Yohan décide de le retirer.
- Le style de l'heure (`.heure` et `.heure__lieu`) est désormais commun à toutes les pages : il a été déplacé dans `css/immersion.css`, section 4b.
- Les liens « Continuer la traversée » suivaient déjà l'ordre validé. Seuls leurs commentaires ont changé.
- Les classes à ajouter quand les illustrations seront prêtes sont `fond-apophis`, `fond-pesee` et `fond-roseaux`.
- Les intitulés thématiques XI et XII reprennent les propositions de la section 25. Yohan doit encore les valider.
- **Numérotation :** les sections 21 et 22 existent en double, une de Claude et une de ChatGPT. À ne pas confondre.
- **Tests :** rien n'a encore été vu dans un navigateur.

## 31. Intégration des nouvelles illustrations des heures I et IV — Claude Code, 12 décembre 2026

Yohan a déposé deux illustrations, déjà au format WebP en 1672 × 941. Elles sont branchées en fond plein écran.

| Heure | Nouveau fichier | Page | Remplace |
|---|---|---|---|
| I — Première heure (À propos) | `assets/visuels/douat-heure-01-variante-b.webp` (horizon occidental, babouins, section 28, variante B) | `index.html`, derrière la porte et en décor fixe | `panorama-douat.webp` |
| IV — Ro-Sétaou, domaine de Sokar (Veille) | `assets/visuels/douat-heure-04-ro-setaou.webp` (désert, barque serpent tractée, portes, serpents) | `veille.html` | `domaine-sokar.webp` |

- Les anciennes images restent dans `assets/visuels/`. Pour revenir en arrière, il suffit de changer une ligne dans `css/immersion.css` (section 1) et une dans `css/accueil.css`.
- Pour l'heure I, seule la variante B a été déposée. La comparaison avec la variante A prévue en section 28 n'a pas eu lieu.
- Tests : le rendu n'a pas été vu dans un navigateur.

→ Pour Yohan : confirmer la variante B comme image définitive de l'heure I, ou déposer la variante A pour comparer.

## 32. Heure I validée ; VIIe heure : Apophis et ses blessures — Claude Code, 12 décembre 2026

**Heure I :** Yohan valide la variante B (`douat-heure-01-variante-b.webp`) comme image définitive. Cela clôt le point laissé ouvert en section 31.

**VIIe heure, Apophis (Réalisations) :** l'intégration suit la consigne la plus récente déposée avec les images, `assets/visuels/apophis/blessures-statiques/README.md`.

- **Fond :** `douat-heure-07-apophis-maat-sans-lance.webp`. Sur `realisations.html`, le fond est un bloc `.decor-scene` qui reproduit le cadrage « cover » et porte les calques. Sur les deux fiches, c'est le fond simple `.fond-apophis`.
- **Blessures :** une fissure par réalisation, positionnée en pourcentages d'après `placement.json`, donc fidèle au serpent sur toutes les tailles d'écran. Le code est dans `css/immersion.css`, section 7, et dans `js/apophis.js`.
- **Fonctionnement :**
  - Ouvrir une fiche porte le coup (`data-blessure` sur `<body>`, mémorisé dans `sessionStorage`, donc par onglet).
  - Au retour sur la liste, la fissure apparaît tout de suite, avec un bref éclat la première fois seulement. Il n'y a pas d'éclat en mouvement réduit.
  - Les deux fissures restent visibles si les deux fiches ont été vues, et revoir une fiche ne crée pas de nouvelle blessure.
  - Le bouton Retour du navigateur est géré grâce à l'événement `pageshow`.
- **Accessibilité :** les calques sont purement décoratifs (`aria-hidden`, `pointer-events: none`) et les liens restent cliquables.
- **Fichiers non utilisés,** laissés en place et non publiés : `douat-heure-07-apophis.webp`, `-lit-sec`, `-maat`, ainsi que les calques animés décrits dans `apophis/calques.json` (tête, anneaux, œil, bras de Seth, `blessure-1` à `blessure-3`, étincelles). Ils pourront servir à une animation plus riche plus tard.
- **Tests :**
  - Vu dans le navigateur intégré, sur le fichier local : le cadrage est correct sur écran étroit et en 1280 × 720, et les fissures, affichées de force, tombent sur les anneaux.
  - La mémoire d'onglet n'a pas pu être testée dans cet aperçu, qui l'interdit. Elle reste à essayer sur le site en ligne.
  - En grand écran, la fissure Nexi se trouve derrière la colonne de texte de la liste, sous le voile sombre : elle y est moins visible.

→ Pour Yohan : essayer le parcours en ligne (ouvrir une fiche, revenir, constater la fissure) et dire si la fissure Nexi est assez visible.

## 33. Apophis : blessures agrandies et effacement progressif — Claude Code, 12 décembre 2026

Retour de Yohan après essai en ligne : les fissures sont trop petites, elles couvrent à peine une ou deux écailles. De plus, Apophis doit s'effacer à chaque réalisation vue, jusqu'à disparaître complètement quand l'examinateur les a toutes consultées.

**Ce qui est fait dans le code :**
- **Fissures agrandies 2,5 fois,** autour du centre donné par `placement.json` (`css/immersion.css`, section 7). Les PNG d'origine font environ 60 × 70 px : agrandis, ils restent nets sur téléphone mais deviennent un peu flous sur grand écran.
- **Mécanisme d'effacement :** le décor a maintenant deux couches.
  - En dessous, le décor sans Apophis.
  - Au-dessus, le décor complet avec ses fissures, dont l'opacité vaut 1 − coups portés / nombre de réalisations. Avec deux réalisations, elle passe de 100 % à 50 %, puis à 0 %.
  - À chaque retour sur la liste, le coup apparaît, puis Apophis s'efface en 2,5 s. Ce calcul est dans `js/apophis.js`, fonction `effacerApophis`.
  - Le total s'adapte tout seul si une réalisation est ajoutée.

**Ce qui manque : le décor SANS Apophis.** Aucun fichier déposé n'en contient. `douat-heure-07-apophis-lit-sec.webp` montre le même serpent. Les calques `apophis-tete` et `apophis-anneaux` ne découpent qu'une partie du corps, si bien que les boucles du fond resteraient visibles. Tant que ce décor manque, la couche du dessous reprend la même image, et l'effacement ne se voit pas.

Image attendue :
- même scène, même cadrage et même taille (1672 × 941), avec Rê faucon, Maât, Seth et la barque à l'identique ;
- Apophis entièrement retiré : le désert et les falaises sombres apparaissent là où il se trouvait ;
- nom suggéré : `assets/visuels/douat-heure-07-sans-apophis.webp`.

Une fois l'image déposée, il suffit de changer une adresse dans `css/immersion.css`, section 7 (`.decor-scene__cadre`).

Facultatif : des fissures en plus haute définition, d'environ 150 × 170 px, rendraient mieux sur grand écran. Le format reste un PNG transparent, sur le même centre.

→ Pour ChatGPT : produire avec Yohan le décor de la VIIe heure sans Apophis, au cadrage strictement identique.

## 34. XIe heure : la pesée du cœur en fond de Compétences — Claude Code, 12 décembre 2026

Yohan a déposé `assets/visuels/douat-heure-11-pesee-du-coeur-raccord.webp` (1672 × 941). L'image est conforme à la section 25 :
- Anubis à la balance, avec le cœur et la plume de Maât ;
- Thot qui écrit, Ammit couchée, Osiris sur son trône ;
- au premier plan, la barque avec Rê faucon, Maât et Seth.

Intégration : classe `.fond-pesee` dans `css/immersion.css` (section 1), posée sur le `<body>` de `competences.html`. Le texte, à gauche, passe au-dessus de Rê et de Maât, sous le voile. La scène du jugement reste visible au centre et à droite.

Rendu vu dans le navigateur intégré, sur le fichier local, en écran étroit.

Hors image, une remarque déjà présente avant ce changement : la page affiche deux fois « Compétences », dans le h1 et dans le titre h2 de la première section.

→ Pour Yohan : il reste l'illustration de la XIIe heure (Champs de roseaux, page Contact) et le décor de la VIIe heure sans Apophis (section 33).

**Correctif, même jour :** Yohan constate en ligne que les blessures n'apparaissent pas au retour. La cause : les fissures sont posées sur la couche d'Apophis, qui s'efface. Faute de décor sans Apophis, seules les fissures s'estompaient, à moitié après la première fiche, puis totalement après la seconde. L'effacement est donc suspendu (``data-effacement="attente"`` sur ``.decor-scene`` dans ``realisations.html``, vérifié par ``js/apophis.js``), et les fissures restent pleinement visibles. Une fois le décor sans Apophis déposé, il faudra brancher son adresse dans ``css/immersion.css``, section 7, puis passer l'attribut à ``"actif"``.


## 35. XIIe heure — composition finale validée par Yohan — 12 décembre 2026

Contact : La renaissance solaire / Les Champs de roseaux. Fusion artistique assumée de la fin du voyage solaire de l'Amdouat et des Champs de roseaux du Livre des morts (chapitre 110), sans présenter la scène comme une restitution historique littérale.

Composition validée : même point de vue immersif depuis la barque ; Rê sous sa forme de Khépri (scarabée), à gauche à son emplacement habituel, sans second scarabée ; Maât assise à droite, remplaçant Seth, symbolisant l'ordre cosmique restauré ; un pharaon debout de dos à la proue, coiffé du némès, vêtu de lin blanc et d'ornements dorés, contemplant les Champs de roseaux. Le pharaon symbolise le défunt justifié et le visiteur arrivé au terme de son parcours. Cette configuration de l'équipage est une liberté artistique.

La barque quitte les dernières ténèbres de la Douât, avec des parois évoquant le passage du serpent régénérateur, vers un paysage monumental de champs fertiles, roseaux, blé, palmiers et canaux paisibles. Soleil levant entre deux montagnes, lumière dorée et halo autour du pharaon ; symétrie narrative avec l'horizon occidental de la première heure. Palette or, vert et ambre, réalisme cinématographique, atmosphère sacrée et apaisée, sans aspect touristique. Shou accueillant le soleil à l'horizon reste une option non arbitrée, non obligatoire. Préserver la lisibilité du contenu HTML, le cadrage panoramique et la cohérence des illustrations existantes.

Correction de continuité confirmée par Yohan : Maât remplace Oupouaout à la proue des heures VII et XI ; Seth reste à droite dans ces deux scènes. Les visuels VII et XI ont été produits. La XIIe heure peut être générée immédiatement sur cette base. Aucun code ni visuel modifié par ChatGPT.

## 36. Blessures d'Apophis : règle du départ, luminosité, définition — Claude Code, 12 décembre 2026

Retour de Yohan après essai en ligne : les fissures sont pixelisées et pas assez lumineuses. Surtout, elles sont présentes dès le départ, alors que la règle est la suivante : aucune blessure au début, puis une blessure de plus à chaque réalisation consultée.

**Corrigé dans le code :**
- **Départ sans blessure.** La mémoire d'onglet gardait les coups d'un essai à l'autre, même après Ctrl+F5. Désormais, Apophis redevient intact :
  - quand le visiteur entre dans la VIIe heure depuis une autre étape (Accueil, Veille, Compétences, Contact) ;
  - quand il recharge la liste.

  Les coups ne s'additionnent que dans les allers-retours entre une fiche et la liste. `js/apophis.js` note la provenance du visiteur ; il est donc chargé sur toutes les pages.
- **Luminosité.** Le voile de lecture passait par-dessus les fissures et les assombrissait de 50 à 60 % sur téléphone. Il passe maintenant dessous (`css/immersion.css`, section 7). Les fissures ont aussi un double halo orangé qui rougeoie doucement, sans mouvement en mode réduit. Un éclaircissement fort a été écarté, car l'orange saturait et virait au vert.

**Reste à produire, et seul ChatGPT peut le faire : des fissures en haute définition.** Les PNG actuels font 59 × 69 et 72 × 69 px, alors qu'ils sont affichés à environ 2,5 fois cette taille : c'est la cause de la pixelisation. Fichiers attendus :
- même tracé et même couleur, fond transparent ;
- environ 4 fois plus grands : `blessure-nexi.png` vers 590 × 690 px et `blessure-enquete-soc.png` vers 720 × 690 px ;
- même centre que dans `placement.json`, avec un tracé lumineux (cœur clair, bord orangé) ;
- à déposer sous les mêmes noms dans `assets/visuels/apophis/blessures-statiques/`. Aucun code à changer : les positions et les tailles sont déjà en pourcentages.

Rendu de la luminosité vu dans le navigateur intégré, sur le fichier local. La règle du départ sera testée en ligne après publication, car l'aperçu local bloque la mémoire d'onglet.

→ Pour ChatGPT : produire les deux fissures en haute définition décrites ci-dessus. Pour rappel, le décor de la VIIe heure sans Apophis est demandé en section 33.

## 37. Blessures d'Apophis : propagation et asymétrie — Claude Code, 12 décembre 2026

Retour de Yohan : les fissures ont l'air « posées », comme un autocollant, et font trop symétriques, trop carrées. Elles devraient apparaître de la base jusqu'au sommet, avec deux tailles et deux dispositions différentes, tout en suivant le corps d'Apophis.

Changements dans `css/immersion.css`, section 7 :
- **Propagation :** au coup porté, la fissure court de sa base à son sommet en 1,1 s. La découpe `clip-path` descend de 100 % à 0, le long de l'inclinaison de la fissure, dans un éclat. La fissure rougeoie ensuite.
- **Asymétrie :** chaque fissure garde son centre (`placement.json`), donc reste sur les anneaux.
  - Nexi : 3 fois sa taille d'origine (177 × 207), inclinée de −22°.
  - SOC : 1,8 fois (130 × 124), retournée en miroir et inclinée de 30°.
- **Vérifications :** dans le navigateur intégré, j'ai figé l'animation à mi-course (seul le bas de la fissure est visible) et relevé les inclinaisons. La finesse du rendu reste limitée par la petite taille des PNG : les fissures haute définition sont toujours demandées en section 36.

→ Pour Yohan : juger l'effet en ligne (fiche, puis retour). Les tailles et les angles se règlent en une ligne chacun.

## 38. Souffle de sable sur les titres ; XIIe heure en fond de Contact — Claude Code, 12 décembre 2026

**Souffle de sable** (brief `docs/consignes-en-cours.md`, finition validée par Yohan) :
- **Effet commun** dans `css/immersion.css`, section 8 (classe `souffle`) :
  - révélation de gauche à droite par un masque au bord irrégulier et doux ;
  - liseré de poussière ambrée grainée sur le front du balayage, qui s'éteint à la fin ;
  - les lettres restent en place et finissent nettes, dans leur couleur normale ;
  - réglages : 650 ms par ligne, 150 ms entre deux départs, flou de 1,5 px au plus.
- **Accueil** (`css/accueil.css`, section 2) : « Première heure de la nuit », puis « À propos », révélés dès que la barque est visible, grâce au signal `textes-visibles` de `js/accueil.js`.
  - Au retour sur l'accueil (`intro-vue`) et en mouvement réduit, le texte s'affiche tout de suite.
  - Sans JavaScript, tout reste visible.
- **Scènes :** l'heure et le titre de la Veille, des Compétences et du Contact (classes `souffle--auto`, `souffle--1` et `souffle--2`). Le menu, les paragraphes et les tableaux sont lisibles immédiatement.
- **Écart avec le brief :** le brief cite « Mes réalisations » comme deuxième ligne de l'accueil. Depuis la refonte (sections 16 et 20), cette ligne est le lien « À propos ». L'effet lui est appliqué, sans changer aucun texte.
- **Non modifié :** la page Réalisations garde son balayage de sable d'origine (`css/realisations.css`, section 5b), dont le souffle est dérivé.
- **Vérifié** dans le navigateur intégré, avec l'animation figée à mi-course : le texte est caché avant la porte, révélé de gauche à droite, avec les délais 0 et 0,15 s, et l'état final est net. Le contraste final est inchangé et le lien reste dans l'ordre de tabulation.

**XIIe heure :** `assets/visuels/douat-heure-12-champs-de-roseaux-khepri-vertical.webp` (1672 × 941, panoramique malgré son nom) est posé en fond de `contact.html` (classe `.fond-roseaux`). L'image est conforme à la section 35 : Khépri, le pharaon de dos à la proue, Maât assise à droite, et les champs de roseaux au soleil levant entre deux montagnes. Les cinq étapes ont désormais leur illustration.

→ Pour Yohan : juger le souffle en ligne (porte de l'accueil, puis chaque scène) et dire s'il faut l'étendre aux lignes de Réalisations.


## 39. Socle commun des animations — validation Yohan, 12 décembre 2026

La session Work ayant généré les illustrations prend en charge la réalisation de toutes les animations visuelles. Claude coordonne leur intégration et les interactions du site ; éviter toute modification concurrente des mêmes fichiers, convenir des responsabilités avant intégration. Les cinq illustrations sont désormais intégrées selon la section 38.

Socle validé : mouvement subtil de la barque adapté au milieu (navigation sur l'eau ou traction terrestre en IV), profondeur/parallaxe lorsque les calques le permettent, éclairages dynamiques, particules atmosphériques propres à chaque environnement, transitions donnant la sensation d'une progression physique dans la Douât. Préserver les illustrations validées, le cadrage, les personnages, la lisibilité et la navigation. Ne pas déplacer artificiellement tout le décor comme un bloc pour simuler un mouvement indépendant. Prévoir une version statique de secours et respecter prefers-reduced-motion. Éviter les boucles avec raccord visible, les effets excessifs et les ressources trop lourdes. Conserver le souffle de sable déjà intégré (section 38) et les interactions d'Apophis existantes ; ne pas les écraser.

Work peut démarrer ce socle sans attendre le cadrage des animations spécifiques à chaque heure et des transitions détaillées, qui restent à définir avec Yohan. Choix des techniques et découpage des calques à confirmer selon les ressources réellement disponibles. Documenter les ressources produites, leur placement, leur déclenchement et les limites techniques. Aucun code ni visuel modifié par ChatGPT dans cette mise à jour.


## Animation de la première heure et règle de déplacement — validation Yohan

Règle commune prioritaire : la barque ne progresse physiquement que lorsque le visiteur poursuit la traversée. Pendant la lecture, elle reste sur place, avec animations ambiantes et léger balancement adapté au milieu ; pas de défilement continu du paysage. Parallaxe de déplacement réservée à la transition.

I — animations validées : léger mouvement vertical de la barque, ondulations et reflets du soleil couchant, mouvements discrets des bras des babouins adorateurs, brume légère et poussière, diminution très progressive de la luminosité solaire, respiration presque imperceptible des divinités, profondeur des falaises lors du déplacement. Rythme lent, majestueux et mystérieux. Work adapte la réalisation aux calques disponibles, sans compromettre la lecture ni modifier les illustrations originales. Aucun code modifié par ChatGPT.


## 40. L'accueil au gabarit des autres étapes — Claude Code, 12 décembre 2026

Demande de Yohan : la Première heure (Accueil / À propos) doit ressembler aux autres étapes.
- **Avant :** après la porte, un écran plein à part, avec deux lignes centrées en bas (« Première heure de la nuit » et un lien « À propos »).
- **Maintenant :** même en-tête que la Veille, les Compétences et le Contact, en haut à gauche :
  - « Première heure de la nuit » ;
  - le lieu, « L'horizon occidental » (variante B validée, section 28) ;
  - le titre `h1` « À propos » ;
  - le contenu suit directement, sur le même voile continu (classe `page-domaine`).
- **Gardé :** la porte, le décor fixe de la barque, et le souffle de sable sur l'heure puis le titre après l'ouverture de la porte. Après la porte, le focus clavier va au contenu.
- **Fichiers :** `index.html` (section 2c et classe du body), `css/accueil.css` (section 2), `js/accueil.js` (cible du focus).
- **À arbitrer :** la page garde aussi sa rubrique « - A propos » juste en dessous du titre, ce qui fait doublon. Les textes de l'accueil validés en section 16 ne sont pas encore intégrés.

→ Pour Yohan : valider le nom du lieu « L'horizon occidental » et dire si la rubrique « - A propos » doit disparaître au profit des textes de la section 16.


## Animation de la quatrième heure — validation Yohan

IV — Ro-Sétaou : volutes de sable au sol, flammes irrégulières et reflets sur les roches, ondulations lentes des serpents et mouvements de tête/langue, légers mouvements organiques des extrémités de la barque serpentine, ombres dynamiques et distorsions thermiques discrètes. Pendant la lecture, les quatre divinités tractrices restent sur place, sous tension. Au déclenchement de la poursuite de la traversée, elles reprennent leur effort et la barque avance lourdement dans le désert souterrain. Atmosphère oppressante et inquiétante, sans gêner la lecture. Faisabilité des mouvements individuels à vérifier par Work. Aucun code ni visuel modifié par ChatGPT.


## Animation de la septième heure — validation Yohan

VII — Apophis : arrivée intacte, respiration profonde, mouvements organiques, yeux incandescents, matière noire s'écoulant de la gueule, Seth vigilant, particules sombres et rougeoyantes. Chaque réalisation distincte consultée déclenche un impact, fissure lumineuse se propageant de la base au sommet, réaction physique (recul, tremblement, grondement facultatif), blessures cumulatives et effacement progressif. Après consultation de toutes les réalisations, désagrégation finale en particules sombres et dorées, dissipation des ténèbres et retour au calme : neutralisation jusqu'au prochain cycle, pas destruction définitive. Navigation libre, aucune obligation de combattre pour accéder aux contenus ou poursuivre. Work coordonne les ressources et animations avec Claude, en préservant la mécanique existante et le décor sans Apophis nécessaire à l'effacement. Respect du mouvement réduit et de la lisibilité. Faisabilité et état réel du code à vérifier avant intégration. Aucun code ni visuel modifié par ChatGPT.


## Animation de la onzième heure — validation Yohan

XI — Pesée du cœur : oscillations lentes des plateaux, battements subtils du cœur et pulsation rouge, ondulation et rayonnement doré de la plume de Maât, gestes discrets d'Anubis et de Thot écrivant, respiration d'Ammit et regard fixé sur le cœur, Osiris immobile et majestueux, flammes vacillantes, poussières dorées et faisceaux sacrés. Au clic sur Poursuivre la traversée : stabilisation de la balance à l'équilibre, illumination de la plume, propagation de lumière dorée dans le tribunal, Ammit baisse la tête, puis départ de la barque vers XII. Jugement favorable, défunt juste de voix (Maâ-Kherou). Séquence artistique non conditionnée à la consultation de toutes les compétences ; navigation libre et mouvement réduit. Work vérifie la faisabilité du détourage et des mouvements, coordonne l'intégration avec Claude. Aucun code ni visuel modifié par ChatGPT.


## Animation de la douzième heure et clôture — validation Yohan

XII — Champs de roseaux : ondulations naturelles des roseaux et du blé, reflets dorés et petites vagues, rayonnement solaire doux, pulsations dorées de Khépri, mouvements subtils de la plume et des vêtements de Maât, pharaon immobile contemplant l'horizon avec vêtements animés par la brise, particules dorées, oiseaux lointains et faisceaux lumineux. Rythme apaisant. Barque stationnaire pendant la lecture.

Clôture validée : bouton « Achever la traversée », puis progression lente de la barque vers le soleil levant, envahissement progressif de l'écran par la lumière et fondu doré. Écran final : « XII — L'ACCOMPLISSEMENT », « Toute fin est une renaissance. », « Merci d'avoir partagé ma traversée. », Yohan Lassablière, BTS SIO — SISR, lien fonctionnel « Recommencer la traversée ». Coordonnées accessibles sans déclencher la séquence ; navigation libre, alternative sans mouvement et sans blocage. Work réalise les animations selon faisabilité, Claude intègre en coordination. Aucun code ni visuel modifié par ChatGPT.


## Transitions immersives — validation Yohan

Au clic sur « Poursuivre la traversée », effacement progressif de l'interface, mise en mouvement de la barque, défilement avec profondeur, masque naturel permettant le changement de décor, dévoilement de la nouvelle heure, immobilisation de la barque et révélation des titres par le souffle de sable existant. Durée cible : 2 à 3 secondes. I vers IV : engloutissement dans les ténèbres ; IV vers VII : tempête de sable et apparition d'Apophis ; VII vers XI : voile de ténèbres vers le tribunal ; XI vers XII : lumière dorée du jugement ; XII vers fin : immersion dans la lumière solaire. Préserver la navigation libre, une alternative immédiate en mouvement réduit et la lisibilité. Work et Claude coordonnent les ressources et l'intégration selon faisabilité. Cadrage artistique terminé ; réalisation et tests restent à effectuer. Aucun code ni visuel modifié par ChatGPT.

## 41. Textes définitifs de l'accueil et nom de la Première heure — Claude Code, 12 décembre 2026

Décisions de Yohan du 12 décembre :
- **Nom du lieu de la Première heure :** « L'entrée dans la nuit ». Il remplace « L'horizon occidental », proposé en section 40.
- **Ancien contenu de l'accueil :** les rubriques A propos, passions, objectifs, journée et créations étaient l'exercice du TP. Elles sont remplacées par les textes validés en section 16.

Fichiers modifiés :
- `index.html` : textes repris mot pour mot de la section 16.
  - Ouverture : « Damnatio memoriae » puis « Un nom effacé. Une histoire à reconstruire. »
  - Six rubriques numérotées, de 01 Mon identité à 06 Mes outils.
  - Les axes d'intérêt sont présentés comme des intérêts, pas comme des compétences.
  - GLPI est présenté sans déploiement professionnel.
  - Le lien vers l'ancienne création (Nexi) est retiré de l'accueil : Nexi est déjà une réalisation.
- `contact.html` : le tableau des logiciels est passé sur l'accueil (rubrique 06, six outils). Il reste à la page l'introduction à compléter et le lien GitHub.
- `css/accueil.css`, section 8 : styles de l'ouverture, des surtitres numérotés et de la liste « Mes univers ».

Je n'ai vérifié que la mise en page statique, en local. Aucune animation n'est ajoutée sur les rubriques : elles relèvent de Work (section 39).

→ Pour Work : partir de cette structure de l'accueil (`index.html`, section 3) pour les animations de la Première heure.

## 42. Souffle de sable à chaque arrivée sur l'accueil — Claude Code, 12 décembre 2026

Retour de Yohan : sur l'accueil, il ne voyait pas le souffle de sable.
- **Cause :** la porte ne s'affiche qu'une fois par session. Ensuite, et même après Ctrl+F5 dans le même onglet, la règle « retour sur l'accueil » (brief de la section 38) affichait le texte sans effet.
- **Correction** (`css/accueil.css`, section 6f) : quand la porte a déjà été vue, le souffle se joue dès l'arrivée, comme sur les autres étapes (heure, puis titre 150 ms après). Après la porte, rien ne change. En mouvement réduit, le texte reste immédiat.

→ Pour Yohan : juger en ligne, porte vue ou non.

## 43. Souffle de sable rendu visible — Claude Code, 12 décembre 2026

Yohan ne voyait toujours pas le souffle sur les titres. J'ai vérifié que Windows autorise bien les animations : le mouvement réduit n'est pas en cause. C'est le réglage du brief (650 ms, flou de 1,5 px, liseré fin) qui était trop bref et trop discret.

Nouveaux réglages dans `css/immersion.css`, section 8 (variables en tête de section) :
- **Durées :** 1,6 s par ligne, 450 ms entre deux lignes, 600 ms d'attente au départ.
- **Flou :** le texte sort d'un flou de 4 px.
- **Liseré :** il devient une traînée de sable de 2,4 em, avec des grains denses, une lueur plus forte au front et des grains plus rares vers l'arrière.

Rien d'autre ne change. Le principe reste le même : les lettres ne bougent pas, l'effet se joue sur l'heure et le titre seulement, et il est désactivé en mouvement réduit.

**Calques de Work** (`assets/visuels/animations-douat/`, quatre SVG pour I, IV, XI et XII, plus le décor `douat-heure-07-sans-apophis.webp`) : reçus, pas encore intégrés.

→ Pour Yohan : juger le nouveau souffle en ligne et donner le feu vert pour intégrer les calques de Work.


## Brief pédagogique IV — Veille technologique, version initiale du 12 décembre 2026

Priorité exprimée par Yohan : terminer le portfolio ce soir, réserver dimanche aux révisions AP et CEJM. Il indique explicitement ne pas avoir encore lu les publications proposées. Les textes ci-dessous sont des synthèses documentaires préparées avec assistance IA, à relire et approfondir ; ne pas les présenter comme des analyses personnelles déjà réalisées. Démarche initiée le 12 décembre 2026 ; collecte RSS non configurée. Sources repérées, à suivre : CERT-FR, ANSSI, ESET Research, Google Threat Intelligence.

### Contenu à intégrer à veille.html (IV — Ro-Sétaou, domaine de Sokar)
- Introduction : « Anticiper pour mieux se protéger. Dans un environnement informatique en constante évolution, la veille technologique permet d'anticiper les nouvelles menaces et d'adapter les mécanismes de protection des systèmes d'information. Ma veille s'articule autour de deux thématiques liées à la cybersécurité. »
- Sujet 01 — L'évolution des logiciels malveillants. Problématique : comment les logiciels malveillants évoluent-ils pour contourner les protections informatiques ? Périmètre : ransomwares, virus, méthodes d'infection et contournement des protections. Première synthèse documentaire : les attaquants adaptent leurs méthodes aux usages numériques et cherchent notamment à neutraliser les solutions de détection et de réponse aux incidents ; intérêt SISR : défense en profondeur, supervision et gestion des privilèges. Source : ESET Research, Rapport sur les menaces — premier semestre 2026, 12 août 2026, https://www.welivesecurity.com/fr/dernieres-recherches/rapport-eset-sur-les-menaces-premier-semestre-2026/ .
- Sujet 02 — L'intelligence artificielle : menace et rempart pour la cybersécurité. Problématique : comment l'IA transforme-t-elle les cybermenaces et les moyens de défense des SI ? Première synthèse documentaire : l'IA générative peut faciliter certaines activités malveillantes et son intégration professionnelle introduit de nouveaux risques. L'analyse et la détection des menaces par IA constituent un axe de veille complémentaire à approfondir, non un résultat démontré par cette première source. Source : ANSSI, L'intelligence artificielle générative face aux attaques informatiques, https://www.cert.ssi.gouv.fr/uploads/CERTFR-2026-CTI-001.pdf .
- Démarche prévue : collecte des publications, sélection, analyse des conséquences techniques, identification des enseignements applicables au métier SISR. Afficher les sources cliquables et la date de préparation des synthèses ; indiquer relecture personnelle à venir. Conserver les exigences du TP : sujet, enseignements, source et datation ; présentation accessible, évolutive et immersive sans tableau opaque imposé. Lien de progression vers VII Réalisations. Respecter les illustrations et animations pilotées par l'autre session.
- Rappel accueil : intégrer la section 16 intégralement, avec le gabarit et les correspondances mythologiques actuels. Supprimer l'ancien contenu Nexi, horaires et doublon À propos ; lien final vers IV Veille. 
Aucun code modifié par ChatGPT ; intégration par Claude après accord de Yohan. Les formulations du présent brief sont proposées pour la version initiale, non une attestation de lectures effectuées.


## 44. Calques d'ambiance de Work intégrés (I, IV, XI, XII) — Claude Code, 12 décembre 2026

Feu vert de Yohan. Les quatre SVG de `assets/visuels/animations-douat/` sont posés sur leur page :
- I : accueil ;
- IV : Veille ;
- XI : Compétences ;
- XII : Contact.

**Comment** (`css/immersion.css`, sections 1b et 2) :
- Une variable `--fond-calque` par classe de fond.
- Le calque est glissé dans la pile du décor fixe (`body.immersif::before`), entre le voile de lecture et l'illustration.
- Il a le même `cover` et le même cadrage que le fond : chaque lueur reste sur son objet, en portrait comme en paysage.
- Il est sous le voile, donc il ne gêne pas la lecture.
- Il est décoratif, sans balise ni interaction, et son mouvement réduit est géré dans le SVG lui-même.

**Vérifié** dans le navigateur intégré : le calque est bien dans la pile, chargé en 1672 × 941. Les lueurs étant volontairement discrètes, l'effet est à juger sur un vrai écran.

**Non intégrés :** VII (Apophis, en cours de finalisation), `douat-heure-07-sans-apophis.webp` (à brancher avec VII) et les transitions entre les heures.

→ Pour Work : si les lueurs sont trop faibles une fois sous le voile, renforcer l'opacité dans les SVG. Le code n'aura pas à changer.

## 45. Contenu initial de la Veille intégré — Claude Code, 12 décembre 2026

Brief « IV — Veille technologique, version initiale », intégré dans `veille.html` avec l'accord de Yohan. Les textes du brief sont repris tels quels.
- **Introduction :** « Anticiper pour mieux se protéger ». Elle est suivie d'une phrase d'état : la veille a commencé le 12 décembre 2026, et les synthèses sont une première lecture documentaire, que Yohan relira et approfondira.
- **Sujet 01 et Sujet 02 :** problématique (et périmètre pour le sujet 01), « Ce que j'en retiens (première synthèse) », intérêt pour le métier SISR, puis la source cliquable, sa date et la date de préparation.
  - La détection par IA est présentée comme un axe à approfondir.
  - Aucune date n'était donnée pour le PDF de l'ANSSI : seule sa référence est indiquée.
- **Ma démarche :** les quatre étapes, puis les sources suivies (CERT-FR, ANSSI, ESET Research, Google Threat Intelligence). Elles sont citées sans lien, car le brief n'en donnait pas d'adresse. La collecte RSS n'est pas mentionnée, puisqu'elle n'est pas configurée.
- **Mise en forme :** l'ancien tableau vide est supprimé ; chaque sujet est un bloc (exigences du TP gardées). Les styles sont dans `css/immersion.css`, section 4c. Le style des surtitres y a été déplacé depuis `css/accueil.css`, pour servir aux deux pages.
- **Non écrit sur le site :** que les synthèses ont été préparées avec une assistance IA. La page dit seulement « première lecture… que je relirai ».

→ Pour Yohan : relire les deux sources avant l'oral et dire s'il faut mentionner l'assistance IA sur la page.

## 46. Deuxième preuve sur la fiche Nexi : Infection — Claude Code, 12 décembre 2026

À la demande de Yohan, une capture de l'atelier est ajoutée sous la première image, dans la section F (Preuves) de `realisation-nexi-infection.html`. On y voit l'éditeur de code à gauche, le jeu relancé à droite, et le tableau des réglages de Nexi relié aux lignes du code.
- **Fichier :** `images/nexi-atelier-editeur.png` (1918 × 997).
- **Accessibilité :** un texte alternatif décrit la capture.
- **Reste à compléter :** la légende des captures et une trace datée (historique GitHub), demandée par le cours (« 2 à 4 preuves, dont au moins une trace datée »).

→ Pour Yohan : fournir la trace datée ou dire si l'historique GitHub du dépôt Nexi peut servir.


## Brief pédagogique VII — Sélection des réalisations

Yohan demande explicitement d'intégrer Stay Shift !, projet entrepreneurial qu'il souhaite réellement lancer. Proposition de sélection pour la version initiale : trois réalisations SISR (Enquête SOC, kiosque autonome Ubuntu, installation et prise en main de GLPI), un projet entrepreneurial (Stay Shift !), deux créations personnelles complémentaires (Nexi Infection et AshN). Hors Stay Shift !, sélection et preuves à confirmer ; Wireshark reste une alternative SISR. Ne pas présenter les créations orientées développement ou musique comme des AP SISR. Stay Shift ! : origine dans l'expérience managériale en restauration, problématique de fidélisation et d'engagement, management gamifié, conception fonctionnelle, identité visuelle, site vitrine, MVP ; distinguer ce qui est réalisé et les perspectives de lancement. Preuves à retrouver et vérifier : dépôt, cahier des charges, captures, démonstration. Ne pas prétendre que le lancement commercial est effectif. Pour les fiches : contexte, objectif, environnement, contribution personnelle, résultats, compétences justifiées, preuves, bilan ; pas de preuves fictives ni de données professionnelles confidentielles. La mécanique Apophis devra s'adapter à la liste finale sans bloquer la navigation ; coordination avec la session artistique et Claude. Aucun code modifié. 


## Brief pédagogique VII — Fiches de réalisations, version initiale

Proposition de cinq fiches : fusionner le kiosque Ubuntu avec Enquête SOC car les documents du projet établissent qu'il s'agit de la même infrastructure. Ne pas dupliquer artificiellement. GLPI, Stay Shift !, Nexi Infection, AshN complètent la sélection. Wireshark reste une alternative technique si preuves disponibles. Sélection à confirmer par Yohan ; adapter Apophis en coordination avec la session artistique, sans inventer des calques ni bloquer la navigation.

### Enquête SOC — SISR
Contexte : atelier de sensibilisation au phishing pour le salon Your Future, stand Nexa. Objectif : faire découvrir une investigation simulée, dans un environnement autonome et sans véritable malware. Démarche : poste Windows simulé dans une page web, serveur local dans une VM Ubuntu/VirtualBox, Firefox kiosque, verrouillage des raccourcis, relance et restauration par instantané ; outil Windows distinct de génération PDF et récupération par QR code sur Wi-Fi local. Résultat : simulation et infrastructure préparées ; tests automatisés de fonctionnalités documentés, essais matériels restant à confirmer. Bilan : virtualisation, administration système, réseau, sensibilisation et documentation. Preuves retrouvées dans la bibliothèque de Yohan : « Cahier des charges - Atelier Enquête SOC.pdf » (6 pages) et « Procès-verbal de recette - Atelier Enquête SOC.pdf » (7 pages), 08/12/2026. Claude doit retrouver les originaux locaux et vérifier les informations publiables ; ne pas présenter le PV comme recette intégralement réussie. Compétences candidates du bloc commun : Travailler en mode projet ; Mettre à disposition des utilisateurs un service informatique ; justifier précisément par les documents et tests, après validation.

### GLPI — SISR
Contexte : TP de découverte de gestion de parc et d'assistance, intérêt pour l'entreprise d'alternance. Objectif : installer GLPI et comprendre la centralisation des équipements et demandes. Démarche : installation dans un environnement de formation et prise en main. Résultat : première installation réalisée selon Yohan ; aucun déploiement en entreprise revendiqué. Bilan : découverte de la gestion structurée du patrimoine et des incidents. Preuves à retrouver : captures d'installation, interface, éventuels tickets de test datés. Compétence candidate : Gérer le patrimoine informatique ; ne pas revendiquer des traitements de tickets non attestés.

### Stay Shift ! — entrepreneurial, complémentaire hors AP SISR
Contexte : expérience de direction en restauration et problématique de fidélisation. Objectif : plateforme de management gamifié, objectifs, progression, reconnaissance et expérience personnalisable. Démarche : semaine startup BTS SIO, cadrage fonctionnel, identité et préparation du MVP. Résultat : concept et site vitrine réalisés selon échanges ; état exact du MVP à vérifier. Bilan : poursuivre développement, validation utilisateurs et étude de commercialisation ; aucune baisse du turnover ni commercialisation revendiquée. Preuve retrouvée : cahier des charges management gamifié version 1.0, 01/12/2026, document initial antérieur au nom commercial, ne pas publier les éléments stratégiques confidentiels. Autres preuves : URL site et captures à retrouver. Compétence candidate : Travailler en mode projet, sous réserve de justification.

### Nexi Infection — création numérique, complémentaire hors AP SISR
Contexte : atelier de découverte du code destiné aux visiteurs du salon Your Future. Objectif : permettre de modifier des paramètres du jeu et d'observer les effets. Démarche : interface pédagogique avec éditeur et jeu, réglages des points de vie, vitesse, saut, dégâts reliés aux lignes du code. Résultat : atelier accessible en ligne via https://yohanlassabliere-ash.github.io/Nexi-infection/atelier/ ; captures existantes dans la fiche realisation-nexi-infection.html (images/abomination1.png et images/nexi-atelier-editeur.png). Bilan : rendre les effets du code concrets pour un public novice. Ajouter une trace datée réelle du dépôt si disponible ; compétences candidates : Travailler en mode projet, Développer la présence en ligne de l'organisation si contexte et justification démontrés, sinon ne pas forcer.

### AshN — création personnelle complémentaire hors AP SISR
Contexte : projet artistique musical indépendant inspiré de la mythologie égyptienne. Objectif : concevoir une identité artistique et publier des créations musicales avec des outils numériques et une assistance IA. Démarche : conception des thèmes, création assistée par IA, préparation de visuels et distribution via DistroKid. Résultat : projet musical et morceaux préparés pour diffusion, état exact des sorties et liens publics à vérifier. Bilan : organisation d'un projet créatif, maîtrise des outils de publication, cohérence d'identité ; ne pas assimiler à une AP informatique. Preuves à retrouver : liens publics des morceaux, visuels, traces datées de publication ; ne pas publier les informations privées du compte.

### Intégration
Reprendre les sept rubriques existantes (contexte, objectif, démarche, résultat, compétences mobilisées, preuves, bilan). Les compétences exactes et justifications restent à vérifier avec le référentiel et les fiches AP ; ne pas inventer 2 à 4 compétences pour satisfaire le gabarit. Les créations complémentaires sont explicitement distinguées des réalisations SISR. Deux à quatre preuves réelles, dont une datée, selon disponibilité ; ne pas afficher de lien fictif. Conserver les liens fonctionnels de retour et progression, le gabarit actuel et la direction artistique pilotée ailleurs. Textes proposés pour intégration après accord de Yohan. Aucun code modifié par ChatGPT.

## 47. Cinq fiches de réalisations intégrées ; Apophis à adapter — Claude Code, 12 décembre 2026

Brief « VII — Fiches de réalisations, version initiale », intégré à la demande de Yohan.

**Liste** (`realisations.html`), en deux groupes :
- **Réalisations professionnelles SISR :** Enquête SOC (atelier et kiosque fusionnés), GLPI.
- **Projets complémentaires :** Stay Shift !, Nexi : Infection, AshN.

Chaque fiche affiche aussi une étiquette de catégorie en tête (`.fiche__categorie`). Les fiches gardent les sept rubriques, le retour à la liste et « Continuer la traversée » vers XI.

**Justificatifs retrouvés en local** (lus, non publiés) et faits vérifiés :
- **Enquête SOC :**
  - Sources : fiche AP1 (annexe VII-1-A), cahier des charges et procès-verbal de recette du 08/12/2026, guide de l'atelier.
  - Le PV n'est pas présenté comme une recette réussie : le diplôme est confirmé en usage, la recette reste à finaliser.
  - Les compétences sont les trois cochées par Yohan sur l'AP1.
- **GLPI :**
  - Source : fiche AP2, plus détaillée que le brief. C'est une maquette multisite fictive sous Docker (GLPI 12.0.3, MariaDB 10.11, GLPI Agent 1.21), avec entités et droits, un ticket de test et l'inventaire automatique.
  - Les points restant à finaliser sont listés sur la fiche. Aucun déploiement en entreprise n'est revendiqué.
  - Les compétences sont les trois cochées sur l'AP2.
- **Stay Shift ! :**
  - Le cahier des charges v1.0 du 01/12/2026 est cité, mais pas publié.
  - Le site public www.stayshift.fr répond.
  - Ni lancement commercial ni effet sur le turnover ne sont revendiqués. La capture locale de la page de vente (prix, paiement d'un pilote) n'est pas utilisée.
- **Nexi : Infection :**
  - Les deux captures sont conservées, avec une légende chacune.
  - Trace datée ajoutée : l'historique du dépôt public, 48 commits du 06/11/2026.
- **AshN :** aucun lien public ni trace datée trouvé. La fiche le dit (« seront ajoutés une fois vérifiés »), et aucune preuve n'est inventée.

Pour les trois projets complémentaires, aucun intitulé du référentiel n'est forcé : ce sont des compétences transversales, en mots simples.

**Apophis — pour Work :**
- Le script compte les coups à partir des images de blessure présentes dans `realisations.html` : il y en a toujours 2 (nexi, enquete-soc).
- Les nouvelles fiches portent déjà leur nom de coup : `glpi`, `stay-shift`, `ashn`. Sans image correspondante, elles n'affichent rien et ne bloquent rien.
- Il reste à fournir trois blessures, ou à choisir de ne compter que les réalisations SISR.
- Le décor `douat-heure-07-sans-apophis.webp` est reçu, mais pas branché : il le sera quand Work aura terminé la VIIe heure.
- Je n'ai modifié aucun fichier visuel d'Apophis.

→ Pour Work : fournir les blessures glpi, stay-shift et ashn, avec leur placement, ou décider avec Yohan des réalisations qui comptent.
→ Pour Yohan : valider la sélection et les textes ; fournir les liens AshN et, si possible, des captures GLPI publiables.

## 48. Animations des heures et souffle en filaments intégrés — Claude Code, 12 décembre 2026

**Ambiances (I, IV, XI, XII)** — `js/ambiance.js` anime l'illustration validée elle-même, sans nouvelle image ni déplacement du décor en bloc : déformation de zones précises par filtres SVG (eau en I et XII ; blé et roseaux en XII ; air chaud des flammes en IV), lumières qui respirent sur les sources (soleil, flammes, cœur qui bat, plume, Khépri), particules dessinées par le code (reflets, poussière, brume, braises, volutes de sable, poussière du faisceau en XI). Les calques SVG de Work restent en place par-dessous. Les zones sont réglées dans le repère 1672 × 941, dans l'objet `SCENES` du script.

**Transitions** — Au clic sur « Continuer la traversée » : l'interface s'efface, un voile couvre l'écran (ténèbres I→IV et VII→XI, tempête de sable IV→VII, lumière dorée XI→XII), puis la page suivante se dévoile ; 2,7 s au total. Le menu reste une navigation directe. La barque ne bouge pas pendant la lecture.

**Souffle de sable** — `js/souffle.js` reprend à l'identique l'algorithme du prototype validé (`apercu-poussiere-douat-filaments.html`) : titres de l'étape révélés ensemble (après la lumière de la porte sur l'accueil), puis chaque bloc de texte révélé un par un à son entrée à l'écran. Typographie des titres alignée sur le prototype.

**Accessibilité** — Rien ne bouge en mouvement réduit ; sans JavaScript, tout reste visible ; un lien caché qui reçoit le focus apparaît aussitôt ; à l'impression, tout le texte est montré.

**Pour Work** — Si des détourages arrivent (barque, babouins, roseaux au premier plan, plateaux de la balance), ils pourront remplacer ou compléter les zones déformées. VII reste en attente de la finalisation d'Apophis.

→ Pour Yohan : vérifier le rendu sur ordinateur et téléphone avant publication. → Pour Work : régler les zones si un contour ne tombe pas juste.

## 49. VIIe heure refaite selon le cadrage d'Apophis ; souffle accéléré — Claude Code, 12 décembre 2026

Retour de Yohan : une seule blessure apparaissait et Apophis ne disparaissait pas. Intégration des ressources de Work (`assets/visuels/apophis/effets/README.md`) :
- **Décors :** `douat-heure-07-apophis-maat-sans-lance.webp` au-dessus, `douat-heure-07-sans-apophis.webp` dessous ; effacement activé.
- **Au repos :** extraits de texture placés selon `placement-effets.json` (anneaux qui glissent de 2 px sur 7 s, tête qui recule d'environ 1° à chaque coup) et `veille-apophis.svg` (œil, matière noire) ; braises rougeoyantes qui s'éteignent avec le serpent.
- **Coups :** cinq fissures, une par réalisation distincte, cumulées et révélées de la base au sommet. Les fichiers HD de Work servent pour nexi et enquete-soc ; glpi, stay-shift et ashn réutilisent ces tracés, retournés et inclinés, sur la boucle haute, le cou et l'anneau de droite. Apophis perd 10 % d'opacité par coup.
- **Dernier coup :** Apophis disparaît (opacité 0 en 2,5 s) pendant `dissipation-apophis.svg`, monté neuf à chaque déclenchement et retiré à 2,5 s. Retour à zéro en entrant depuis une autre heure ou en rechargeant la liste (règle existante).
- **Mouvement réduit :** état final directement, fissures immobiles, pas de dissipation.

Souffle de sable : rafale légèrement accélérée (1,55 s au lieu de 1,9 s, tous les temps du prototype au même rapport). Bug de l'accueil corrigé : les anciennes règles de masque décalaient le masque du script ; le texte se révèle maintenant dans le sillage, comme ailleurs.

→ Pour Work : si de vraies fissures distinctes sont produites pour glpi, stay-shift et ashn, remplacer leur `src` dans `realisations.html` ; positions et angles en tête de `css/immersion.css` section 7b. → Pour Yohan : essayer le cycle complet en ligne (cinq fiches, puis retour).

## 50. Apophis : coup porté au clic, cicatrices persistantes, recul sans fantôme — Claude Code, 12 décembre 2026

Retours de Yohan après essai en ligne, et arbitrage qu'il m'a confié :
- **Cicatrices persistantes :** en entrant dans la VIIe heure, Apophis porte autant de fissures que de réalisations déjà vues. La remise à zéro (en entrant depuis une autre heure ou en rechargeant) est supprimée ; un nouveau cycle commence avec un nouvel onglet.
- **Moment du coup (arbitré) :** au clic sur une réalisation. Le coup est le choix de la réalisation : la fissure court, la tête recule, Apophis s'affaiblit, puis la fiche s'ouvre 0,95 s après. Au retour, la cicatrice est là. Le dernier coup se porte aussi au clic, mais la disparition et la dissipation se jouent au retour, pour être vues. Une réalisation déjà frappée s'ouvre sans délai ; clic avec Ctrl ou molette, et mouvement réduit : ouverture immédiate.
- **Recul de la tête sans image fantôme :** les extraits de texture déplacés laissaient voir l'original dessous. Ils sont remplacés par une copie opaque de la zone, déformée par un filtre SVG (déformation maximale sur la tête, nulle sur les bords fondus). Même principe pour la respiration des anneaux. Les fichiers `apophis-*-texture.webp` restent dans le dossier de Work, non utilisés.

→ Pour Work : un détourage de la tête permettrait un mouvement plus ample ; la déformation actuelle suffit pour un recul d'environ 10 px. → Pour Yohan : essayer le cycle en ligne.

## 51. Numéro de version sur les fichiers CSS et JS — Claude Code, 12 décembre 2026

Yohan voyait encore l'ancienne version d'Apophis après publication : GitHub Pages autorise les navigateurs à garder les fichiers 10 minutes. Les dix pages appellent désormais leurs CSS et JS avec un numéro de version (`?v=20261212-2`). À chaque publication qui modifie un CSS ou un JS, ce numéro est augmenté dans toutes les pages : le navigateur reprend alors les nouveaux fichiers. Aucun changement visuel.

→ Pour toutes les sessions qui publient : augmenter le numéro `?v=` quand un CSS ou un JS change.

## 52. « Continuer la traversée » retiré des fiches de réalisation — Claude Code, 12 décembre 2026

Choix de Yohan : sur une fiche, « Continuer la traversée » menait directement à la XIe heure, et le visiteur risquait de manquer la disparition d'Apophis, qui se joue au retour sur la liste. Les cinq fiches ne proposent plus que « Retour aux réalisations ». On avance vers la XIe heure depuis la liste. Le menu reste libre (navigation sans obligation de combattre).

→ Pour les sessions qui créent une nouvelle fiche : ne pas remettre de lien « Continuer » sur les fiches.

## 53. Recharger la liste relance le cycle d'Apophis — Claude Code, 12 décembre 2026

Retour de Yohan : une fois Apophis disparu, il restait disparu même après F5. Désormais, recharger « Mes réalisations » démarre un nouveau cycle : Apophis revient intact, sans cicatrice. Les cicatrices restent dans tous les autres cas (retour d'une fiche, passage par une autre heure, bouton Retour du navigateur). Numéro de version des CSS et JS : `?v=20261212-3`.

→ Pour Yohan : essayer F5 sur la liste en ligne après publication.

## 54. Cicatrices visibles sur les fiches ; transition vidéo I → IV intégrée — Claude Code, 12 décembre 2026

**Apophis sur les fiches :** le fond d'une fiche montre désormais Apophis tel qu'il est : cicatrices déjà portées (dont celle de la fiche ouverte) et opacité correspondante, image fixe et un peu atténuée pour la lecture. La disparition reste réservée au retour sur la liste. La cicatrice d'AshN est abaissée et réduite : elle dépassait du corps.

**I → IV (brief « Première traversée, clip Gemini ») :** au clic sur « Continuer la traversée » de l'accueil, `assets/visuels/animations-douat/transition-i-iv-gemini.mp4` (7,8 s, muet, sans piste audio) se joue en plein écran, en ligne, en cadrage cover, puis la Veille s'ouvre sur Ro-Sétaou statique, sans voile supplémentaire, et révèle son titre par le souffle de sable. Le clip est préchargé quand le bouton approche de l'écran. Bouton « Passer la séquence ». Repli direct vers la Veille si le fichier manque, si la lecture est refusée ou si elle ne démarre pas en 4 s. Lien direct sans JavaScript et en mouvement réduit ; le menu reste direct. Le retour arrière retire la séquence. Le MP4 n'est pas modifié.

Vérifié dans Chrome (ordinateur) : clic, lecture, arrivée sur la Veille avec la dernière image raccord. Reste à juger sur téléphone en portrait.

→ Pour Yohan : essayer la traversée I → IV en ligne, sur ordinateur et téléphone. → Pour Work : les transitions IV → VII, VII → XI et XI → XII gardent pour l'instant leurs voiles ; un clip par passage peut être branché de la même façon (`VIDEOS` dans `js/ambiance.js`).

## 55. Raccord entre la fin du clip I → IV et la Veille — Claude Code, 12 décembre 2026

Retour de Yohan : la fin du clip « sautait » vers la page. Trois écarts en cause : le chargement de la page, le voile de lecture de la Veille (absent du clip) et une flamme plus grande et plus claire dans la dernière image du clip que dans le décor. Le cadrage, lui, est identique.

Correction : le clip reste figé sur sa dernière image pendant le chargement. La Veille affiche cette même image dès son premier affichage (`assets/visuels/animations-douat/transition-i-iv-derniere-image.webp`, extraite du clip ; le MP4 n'est pas modifié), puis la fond en 1,4 s dans la page. Le souffle révèle ensuite le titre. Le fondu est en CSS pur : il se fait même si un script échoue.

→ Pour Work : si d'autres clips de transition arrivent, prévoir une dernière image la plus proche possible du décor d'arrivée (flamme, lumière) ; le même raccord sera appliqué.

## 56. Recharger l'accueil relance aussi le cycle d'Apophis — Claude Code, 12 décembre 2026

Demande de Yohan : F5 sur l'accueil doit aussi remettre Apophis à neuf. Recharger l'accueil ou la liste « Mes réalisations » efface désormais toute la mémoire d'Apophis : à l'entrée suivante en VIIe heure, il est intact, sans cicatrice. Version des CSS et JS : `?v=20261212-6`.

## 57. Téléphone : panoramique du décor au gyroscope, souffle allégé — Claude Code, 12 décembre 2026

Retour de Yohan sur téléphone : en portrait, on ne voit que le centre des illustrations, et le souffle est long et saccadé.

**Panoramique (choix de Yohan : gyroscope, avec repli) :**
- En inclinant le téléphone vers la gauche ou la droite, on découvre le côté correspondant de l'illustration (±22° d'un bord à l'autre ; la position de départ sert de référence).
- Sur iPhone, Safari demande l'autorisation au premier toucher (la porte de l'accueil, un lien…).
- Sans gyroscope ou sans autorisation, le décor glisse avec le défilement du texte : côté gauche en haut de page, côté droit en bas.
- Le fond, le décor d'Apophis et ses cicatrices, les ambiances, la vidéo I → IV et son image de raccord suivent tous le même cadrage (`--pan`).
- Rien ne change sur ordinateur.

**Souffle sur téléphone :** rafale plus courte (1,1 s), deux fois moins de grains, toile moins fine.

→ Pour Yohan : essayer sur téléphone, inclinaison et défilement. Le voile de lecture du téléphone est assez dense : à alléger si le décor paraît trop sombre.

## 58. Police du site : Cormorant Garamond — Claude Code, 12 décembre 2026

Choix de Yohan (option A) : Cormorant Garamond, pour ses courbes souples ; l'italique du nom du lieu donne le côté mystique. Elle remplace Georgia sur les 10 pages : textes, titres, menu, accueil. Elle est chargée depuis Google Fonts (romain 400/500/600, italique 400/500) ; hors ligne, Georgia prend le relais. Le texte courant passe en ivoire doux (`#efe4cc`) et 15 % plus grand, car Cormorant paraît plus petite que Georgia à taille égale. La section 3 (« Police : Georgia ») est donc remplacée par celle-ci. Version des CSS et JS : `?v=20261212-8`.

## 59. Police servie par le site, hors ligne — Claude Code, 12 décembre 2026

Avec l'accord de Yohan, Cormorant Garamond n'est plus chargée depuis Google Fonts : elle est dans le site, pour s'afficher même sans internet le jour de l'oral.
- `assets/polices/` : 4 fichiers woff2 (romain et italique, chacun en latin et latin étendu ; 33 à 38 Ko) et la licence `OFL.txt` (SIL Open Font License 1.1, libre, à garder avec les fichiers).
- `css/polices.css` : déclare la police ; un seul fichier par style couvre les graisses 400 à 600.
- Les 10 pages chargent `css/polices.css` et préchargent le fichier principal ; plus aucun appel à Google.
- Version des CSS et JS : `?v=20261212-9`.

## 60. Plus d'écran noir au premier passage I → IV — Claude Code, 12 décembre 2026

Retour de Yohan : au tout premier passage seulement, un bref écran noir apparaissait entre la fin du clip et la Veille. Les fois suivantes, tout était fluide. La cause : la première fois, ni la dernière image du clip (le raccord) ni le décor de la Veille n'étaient encore téléchargés.

Correction : pendant les 8 secondes du clip, le site télécharge déjà ces deux images et la page Veille. À la fin du clip, il reste sur l'image figée jusqu'à ce qu'elles soient prêtes, 2 secondes au plus. Version des CSS et JS : `?v=20261212-10`.

→ Pour les prochains clips : ajouter dans `RACCORDS` (`js/ambiance.js`) la dernière image du clip et le décor d'arrivée.

## Brief pédagogique I — À propos : version enrichie et composition validée

Yohan valide la nouvelle composition variée, prioritaire sur la section 16 pour le contenu et la présentation. Conserver l'ouverture « Damnatio memoriae — Un nom effacé. Une histoire à reconstruire. », le décor immersif, les animations et le gabarit actuel.

- 01 Mon identité : Yohan Lassablière, étudiant BTS SIO — SISR. Texte : « En alternance au sein du service informatique d'une enseigne de restauration, je construis mon avenir professionnel autour des systèmes, des réseaux et de la cybersécurité. »
- 02 Mon parcours / Une nouvelle existence : frise chronologique légère, trait doré fin. Sept années comme manager dans la réparation de smartphones (expérience managériale dans un environnement technologique), puis directeur en restauration (management, gestion opérationnelle et pilotage d'établissement), puis reconversion informatique depuis 2026 (BTS SIO en alternance, SISR). Conclusion : « Je ne renie pas mon passé. J'en fais le socle de mon avenir. » Ne pas inventer de dates précises.
- 03 Mes univers : trois vignettes légères, illustrations originales facultatives à produire par la session artistique. Soulslike : « L'exigence, la persévérance et le dépassement de soi. » Mythologie égyptienne : « Une fascination pour ses divinités, ses symboles et ses récits. » Mangas seinen : « Des univers sombres et des personnages complexes. »
- 04 Mes ambitions / Ma destination : « Évoluer dans la cybersécurité et me spécialiser dans les tests d'intrusion. » Trois symboles dorés sans cadres : Infiltration (identifier les failles dans un cadre autorisé), Défense (protéger les systèmes), Rétro-ingénierie (comprendre les programmes). Axes d'intérêt, pas expertises acquises.
- 05 Mon quotidien / Au fil de la traversée : quatre axes courts avec pictogrammes discrets : Apprendre (formation BTS SIO), Appliquer (alternance en service informatique), Expérimenter (laboratoires et projets personnels), Entreprendre (développement de Stay Shift !).
- 06 Mes outils / Les instruments de ma traversée : mosaïque légère de logos et noms, usages accessibles au clic, au clavier et sur mobile, pas uniquement au survol. Packet Tracer (simulation réseau), Wireshark (analyse du trafic), VirtualBox (virtualisation), GLPI (découverte gestion de parc et assistance), Git/GitHub (versions et publication), Thunderbird (messagerie), Ubuntu (administration système), outils IA dont ChatGPT (assistance développement, documentation et création). Ne pas prétendre à un déploiement professionnel de GLPI.
- Continuer la traversée vers IV Veille.

Aucun panneau opaque ni multiplication de cartes. Varier les compositions tout en préservant la lisibilité et le panorama plein écran. Prévoir une présentation de secours sans illustrations supplémentaires ; leur génération ne bloque pas la réalisation. Les détails graphiques sont coordonnés avec la session artistique. Aucun code modifié par ChatGPT.


## Brief pédagogique XI — Mes compétences / La pesée du cœur

Proposition de cadrage pédagogique confiée à ChatGPT par Yohan. Les illustrations restent exclusivement pilotées par la branche work. Référentiel officiel : arrêté du 8 juillet 2024 et modification du 22 novembre 2024, https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049926463 et https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000050764180 . Priorité au bloc 1, Support et mise à disposition de services informatiques (E5), six intitulés officiels. Les identifiants C1 à C6 sont des repères éditoriaux, pas des codes officiels.

Introduction : « La connaissance ne se mesure pas aux intentions, mais aux actes. » Ajouter une phrase explicite : « Cette page présente les compétences du référentiel BTS SIO que je développe au fil de ma formation, de mon alternance et de mes projets. »
- Gérer le patrimoine informatique : découverte GLPI et mécanisme de restauration VM Ubuntu. Preuves : documentation SOC, captures GLPI à récupérer. Ne pas assimiler restauration d'instantané à une politique complète de sauvegarde.
- Répondre aux incidents et aux demandes d'assistance et d'évolution : découverte du suivi des demandes via GLPI ; interventions réelles en alternance à documenter. Aucun traitement réel de ticket revendiqué sans preuve.
- Développer la présence en ligne de l'organisation : Stay Shift !, site vitrine entrepreneurial complémentaire ; lien et historique de publication à vérifier. Ne pas assimiler automatiquement cette activité à une AP SISR admissible.
- Travailler en mode projet : Enquête SOC et Stay Shift !, définition des besoins, objectifs, cahiers des charges et organisation des tests. Documents retrouvés : cahier des charges SOC et PV du 08/12/2026, cahier des charges management gamifié du 01/12/2026 (ne publier que le contenu non confidentiel).
- Mettre à disposition des utilisateurs un service informatique : Enquête SOC, préparation de l'environnement autonome virtualisé et documentation ; tests automatisés documentés, validation matérielle et utilisation réelle à confirmer.
- Organiser son développement professionnel : portfolio et démarche de veille initiée le 12/12/2026, synthèses assistées à relire, collecte RSS non encore configurée.

Présentation : six éléments dépliables avec titre officiel, symbole discret, description concrète, liens vers fiches et preuves disponibles, mention des justificatifs manquants si nécessaire. Filets dorés fins, pas de cartes opaques, ni jauges de maîtrise, ni pourcentages, ni affirmation de validation officielle. Navigation clavier et mobile ; contenu accessible sans JS. Ajouter une mention claire que les associations sont provisoires et évolutives. Les deux autres blocs SISR (administration systèmes/réseaux et cybersécurité des services informatiques) pourront être développés ultérieurement avec preuves, sans les confondre avec E5. Continuer vers XII Contact. Le tableau de synthèse officiel E5 reste un document distinct à compléter et vérifier avec les fiches AP ; cette page ne le remplace pas. Aucun code modifié par ChatGPT.


## Complément pédagogique XI — Références visuelles
Yohan valide le principe de présentation des compétences et demande les références visuelles. Pictogrammes originaux à produire par Work, gravure fine dorée, transparence, sans fond opaque, lisibles en petite taille : 01 patrimoine : trois serveurs stylisés évoquant les réserves d'un temple ; 02 incidents : bouclier et œil protecteur ; 03 présence en ligne : réseau de points autour d'un disque solaire ; 04 mode projet : papyrus déroulé ; 05 mise à disposition : trois nœuds reliés ; 06 développement professionnel : papyrus ouvert. Ces symboles sont des propositions éditoriales et non des pictogrammes officiels. Ajouter une rubrique « Référentiel de formation » avec lien vers https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049926463 et mention Bloc 1 — Support et mise à disposition de services informatiques, E5. Aucun code ni illustration modifiés.


## Brief pédagogique XII — Contact, version validée

Yohan valide une page épurée, sans CV : il dispose déjà d'une alternance et le portfolio est à vocation pédagogique. Aucun formulaire, téléphone ou adresse postale.
- Conserver l'en-tête actuel de la XIIe heure, la renaissance solaire et les Champs de roseaux.
- Accroche : « Un nouveau cycle commence. »
- Introduction : « Une question, un projet ou simplement l'envie d'échanger autour de l'informatique et de la cybersécurité ? »
- Identité : Yohan Lassablière — BTS SIO, option SISR · Étudiant en alternance.
- Trois liens avec pictogrammes discrets : « Me contacter par e-mail » (mailto, adresse publique à fournir par Yohan), « Mon profil LinkedIn » (URL exacte à fournir par Yohan), « Mes projets sur GitHub » (https://github.com/yohanlassabliere-ash).
- Ne pas inventer les coordonnées manquantes ni afficher de liens inactifs ; intégrer GitHub immédiatement et demander uniquement les deux informations manquantes si elles ne sont pas déjà validées localement.
- Conclusion : « Toute fin porte en elle un nouveau commencement. »
- Pas de bouton Continuer la traversée. Menu libre conservé. Pas de panneau opaque supplémentaire ; préserver le décor et les animations. Illustrations par Work exclusivement.

## Transmission finale — cadrage pédagogique des cinq pages

Yohan autorise l'intégration par Claude des derniers briefs pédagogiques. Lire le présent document en entier et appliquer les décisions pédagogiques les plus récentes, sans annuler les corrections artistiques et techniques ultérieures. Ordre : I À propos (version enrichie et composition validée, sept ans de management en réparation de smartphones) ; IV Veille (deux thèmes, premières synthèses assistées à relire, vérifier les URL et dates des sources avant publication, RSS non configuré) ; VII Réalisations (cinq fiches : SOC incluant kiosque Ubuntu, GLPI, Stay Shift !, Nexi Infection, AshN ; distinguer SISR et projets complémentaires, vérifier preuves et résultats) ; XI Compétences (six intitulés officiels E5, liens vers preuves, référentiel et références visuelles, associations provisoires) ; XII Contact (trois liens, sans CV).
Respecter les corrections récentes : pas de bouton Continuer dans les fiches de réalisation (retour à la liste seulement, menu libre), mécanisme Apophis existant, police validée Cormorant Garamond, animations et transitions actuelles, accessibilité et responsive. Work produit les illustrations originales ; ne pas bloquer l'intégration pédagogique en leur absence. Ne pas publier de documents confidentiels ni inventer de preuves, de dates, de compétences acquises ou de coordonnées. Pour les preuves manquantes, préparer une liste de suivi distincte plutôt que des liens factices. Vérifier les intitulés du référentiel et les sources de veille avant mise en ligne. Mettre à jour le numéro de version des CSS/JS si modifiés selon la règle existante. Tester navigation et liens ; consigner les changements et les points restant à compléter dans ce document. Aucun code modifié par ChatGPT.


## 61. Compétences, Contact et clôture de la XIIe heure — Claude Code, 12 décembre 2026

Les pages sont terminées, hors vidéos de transition.

**Compétences (`competences.html`) :**
- Contenu des compétences : remplacé ensuite par le brief XI (section 62).
- Tableau de synthèse officiel (choix de Yohan) : en ligne, mais chiffré. Il s'ouvre seulement avec un code que Yohan donne de vive voix au jury. Le déchiffrement se fait dans le navigateur (`js/synthese.js`) ; le fichier en ligne est illisible sans le code. Le code n'est écrit nulle part dans le dépôt public.

**Contact (`contact.html`) :** une introduction, puis LinkedIn et GitHub. Pas d'adresse e-mail en ligne (choix de Yohan).

**Clôture (brief « Animation de la douzième heure et clôture ») :** « Achever la traversée » fait partir un halo doré du soleil peint, qui envahit l'écran. Puis l'écran final apparaît : « XII — L'accomplissement », « Toute fin est une renaissance. », « Merci d'avoir partagé ma traversée. », Yohan Lassablière, BTS SIO — SISR. « Recommencer la traversée » ramène au seuil (porte et Apophis remis à neuf) ; « Revenir aux Champs de roseaux » ou Échap referment l'écran. Les coordonnées restent accessibles sans lancer la séquence. Sans JavaScript ou en mouvement réduit, l'écran final s'affiche directement.

Version des CSS et JS : `?v=20261212-11`.

→ Pour Work : la sortie XII → clôture est faite en code (halo). Un clip pourra la remplacer plus tard, comme pour I → IV.

## 62. Derniers briefs pédagogiques intégrés (I, IV, XI, XII) — Claude Code, 12 décembre 2026

Application de la « Transmission finale », en gardant les corrections déjà faites (Apophis, police, transitions, pas de « Continuer » dans les fiches).

- **I — À propos (`index.html`, `css/accueil.css` 8b) :** version enrichie, mot pour mot. Identité ; frise à trait doré fin (réparation de smartphones, restauration, reconversion depuis 2026, sans autre date) ; trois vignettes d'univers ; trois symboles d'ambition (axes d'intérêt) ; quatre axes du quotidien ; mosaïque de huit outils dont l'usage s'ouvre au clic, au clavier et au doigt (`<details>`). GLPI reste une découverte.
- **IV — Veille (`veille.html`) :** sources vérifiées le 12/12. ESET : « Rapport ESET sur les menaces – Premier semestre 2026 », 12 août 2026, adresse mise à jour (welivesecurity.com redirige vers eset.com). CERT-FR / ANSSI : CERTFR-2026-CTI-001, version initiale du 4 février 2026, lien vers sa page de présentation (cert.cyber.gouv.fr).
- **XI — Compétences (`competences.html`, `css/immersion.css` 4d) :** citation d'ouverture et phrase d'introduction ; six compétences du bloc 1 en éléments dépliables, intitulés officiels, repères C1 à C6, fiches liées, preuves disponibles et « À compléter » ; mention « associations provisoires » ; rubrique « Référentiel de formation » avec les deux liens Légifrance. Le tableau de synthèse reste un document distinct, téléchargeable avec le code donné à l'oral (section 61).
- **XII — Contact (`contact.html`, `css/immersion.css` 4e) :** accroche, introduction, identité, conclusion du brief. Deux liens, LinkedIn et GitHub : Yohan a choisi de ne pas publier d'adresse e-mail. La clôture (section 61) est conservée.
- **Pictogrammes et illustrations de Work :** absents pour l'instant ; des losanges d'or fins les remplacent. Ils s'ajouteront sans changer la structure.
- Version des CSS et JS : `?v=20261212-12`.

**Liste de suivi des preuves manquantes** (rien de factice n'est mis en ligne) :
1. Captures d'écran de GLPI (fiche GLPI, compétence C1).
2. Interventions réelles en alternance à documenter (C2).
3. Historique de publication du site Stay Shift ! (C3).
4. Validation sur le matériel et utilisation réelle de l'Enquête SOC (C5).
5. Relecture personnelle des deux synthèses de veille ; collecte RSS à configurer (C6).
6. Liens d'écoute publics et traces datées d'AshN.

→ Pour Work : pictogrammes des six compétences (section « Références visuelles »), des ambitions, du quotidien et des liens de contact ; vignettes des univers et logos d'outils facultatifs.
→ Pour Yohan : relire les textes en ligne et compléter les preuves de la liste ci-dessus.

## 63. Gravures minérales de Work intégrées — Claude Code, 12 décembre 2026

Les gravures minérales (rendu retenu par Yohan, d'après le README de Work) remplacent les losanges provisoires :
- **Accueil :** au-dessus des trois ambitions et à gauche des quatre axes du quotidien.
- **Compétences :** devant chaque compétence, C1 à C6, avec le repère éditorial en petit.
- **Contact :** devant les liens LinkedIn et GitHub. `email.webp` n'est pas utilisée, puisqu'aucune adresse e-mail n'est en ligne.

Les gravures sont décoratives (alt vide) : les libellés restent en texte. Les pictogrammes SVG au trait (`assets/visuels/pictogrammes/`) sont gardés en réserve et ne sont pas publiés. Version des CSS et JS : `?v=20261212-13`.

→ Pour Work : si une adresse e-mail est ajoutée un jour, `email.webp` est prête.

## 64. Fiches : retour vers la page d'où l'on vient — Claude Code, 13 décembre 2026

Demande de Yohan : une fiche ouverte depuis les Compétences doit ramener aux Compétences, pas à la liste des réalisations.
- Les liens de la page Compétences vers les fiches indiquent la compétence de départ (`?depuis=c1` à `c6`).
- Sur la fiche, le bouton devient alors « Retour aux compétences » et ramène à la même compétence, rouverte (`js/retour.js`).
- Une fiche ouverte depuis les Compétences ne porte pas de coup à Apophis : les coups restent réservés à la VIIe heure.
- Ouverte depuis la liste, une fiche garde « Retour aux réalisations ».

Version des CSS et JS : `?v=20261213-1` (la date du jour remplace celle du 12).

## 65. F5 partout pour Apophis, souffle sur les compétences, retour du haut des fiches — Claude Code, 13 décembre 2026

Retours de Yohan :
- **Apophis :** recharger n'importe quelle page (F5) le remet maintenant à neuf. Avant, seuls l'accueil et la liste des réalisations le faisaient. Une fiche rechargée ne compte pas de coup.
- **Compétences :** la liste des six compétences et le formulaire du tableau de synthèse apparaissent maintenant avec le souffle de sable, comme le reste du texte. Avant, ils s'affichaient d'un coup.
- **Fiches ouvertes depuis les Compétences :** le bouton du haut devient lui aussi « ← Retour à mes compétences ». Avant, seul celui du bas changeait.

Version des CSS et JS : `?v=20261213-2`.

## 66. Le souffle attend que le voile de transition soit levé — Claude Code, 13 décembre 2026

Retour de Yohan : pas de nuage de sable sur la page Compétences. Le sable était bien dessiné. Mais en arrivant par « Continuer la traversée », le voile de ténèbres, posé au-dessus de la toile du sable, se retirait pendant 1,2 s pendant que le titre se révélait : le nuage jouait sous le voile.

Correction (`js/souffle.js`) : après un voile de transition, le souffle démarre à 1,1 s, une fois le voile levé. Cela vaut aussi pour l'arrivée sur Réalisations (voile de sable) et sur Contact (voile doré). Version des CSS et JS : `?v=20261213-3`.

## 67. Un nuage de sable par compétence — Claude Code, 13 décembre 2026

Retour de Yohan : le nuage de sable de la page Compétences n'était pas le même que sur les autres pages. La liste des six compétences était révélée comme un seul bloc, avec un grand nuage étalé sur toute la liste. Chaque compétence (`<details>`) a maintenant son propre nuage, l'une après l'autre, comme les paragraphes ailleurs (`js/souffle.js`). Version des CSS et JS : `?v=20261213-4`.

## 68. Vidéos de la porte et de IV → VII intégrées — Claude Code, 13 décembre 2026

Yohan a déposé deux clips Gemini dans `assets/visuels/`. Ils sont intégrés, sans le son, et les fichiers bruts ne sont pas publiés.

- **La porte de l'accueil :** `animations-douat/ouverture-porte-gemini.mp4`, 5,9 s, extrait du clip de 20 s (qui contenait aussi I → IV). Elle se lance au clic sur la porte. La première image est la porte fermée de l'écran d'accueil et la dernière le lac du panorama : le passage se fait sans saut, avec un fondu de 0,9 s. Si la vidéo manque ou tarde (plus de 2,5 s), l'ancienne ouverture en CSS prend le relais. La touche Échap passe la séquence.
- **IV → VII :** `animations-douat/transition-iv-vii-gemini.mp4`, 10 s. Elle se lance au clic sur « Continuer la traversée » de la Veille, avec la même mécanique que I → IV (bouton « Passer la séquence », secours, raccord par la dernière image `transition-iv-vii-derniere-image.webp`). La page Réalisations s'ouvre sur Seth face à Apophis.

Restent en attente de Gemini : VII → XI et XI → XII.

Version des CSS et JS : `?v=20261213-5`.

## 69. VII → XI en vidéo — Claude Code, 13 décembre 2026

Troisième clip Gemini intégré : `animations-douat/transition-vii-xi-gemini.mp4`, 10 s, sans le son. Il se lance au clic sur « Continuer la traversée » des Réalisations : Seth face à Apophis, un mur de pierre passe devant, puis la salle de la pesée du cœur. Sa dernière image est le décor des Compétences, qui s'ouvre dessus sans saut (raccord `transition-vii-xi-derniere-image.webp`), puis le souffle révèle le texte.

Seule XI → XII attend encore son clip. Version des CSS et JS : `?v=20261213-6`.

## 70. Sable plus dense et tablettes « Outil IA » — Claude Code, 13 décembre 2026

Réponse aux consignes de `docs/consignes-en-cours.md`, validées par Yohan :
- **Souffle :** la rafale du titre reçoit toujours ses 785 grains, comme le prototype validé. Avant, le nombre dépendait de la surface du titre et était souvent plus bas. Les blocs de texte gardent une densité selon leur taille. Sur téléphone, le coefficient passe de 0,45 à 0,70. La cadence rapide sur téléphone et le mouvement réduit ne changent pas. À vérifier par Yohan sur son téléphone avant de figer le coefficient.
- **Outils :** « Outils d'IA, dont ChatGPT » devient « Outil IA ». Les outils sont présentés en tablettes de pierre, d'après l'aperçu de Codex : grille à colonnes égales, liseré minéral, chevron discret, description gravée dans la tablette. Ce sont toujours des `details` natifs, fermés au départ, avec le focus visible. Toutes les descriptions sont conservées.
- **Porte :** recharger l'accueil (F5) fait revenir la porte, pour recommencer du tout début. Avant, il fallait fermer l'onglet.
- **VII → XI :** Yohan garde le clip publié (commit 9ec63a9) tel quel pour l'instant. Pas de retour au voile sombre.

Version des CSS et JS : `?v=20261213-7`.

## 71. Sable encore plus dense — Claude Code, 13 décembre 2026

Yohan veut un sable encore plus dense. Dans `js/souffle.js` :
- `DENSITE = 1.5` multiplie le nombre de grains. Une rafale de titre en compte 1 178 sur ordinateur et 824 sur téléphone.
- Les gros flocons sont 1,5 fois plus opaques que dans le prototype, pour que le nuage paraisse plus épais.

Pour régler la densité, il suffit de changer `DENSITE`. La fluidité est à vérifier sur un vrai téléphone. Version des CSS et JS : `?v=20261213-8`.

## 72. VII → XI selon Apophis, XI → XII en vidéo — Claude Code, 13 décembre 2026

Deux nouveaux clips Gemini intégrés (10 s chacun, sans le son), dans `assets/visuels/animations-douat/` :
- **VII → XI sans Apophis :** `transition-vii-xi-sans-apophis-gemini.mp4`. Il part du décor après la victoire (`douat-heure-07-sans-apophis.webp`), un mur de pierre passe, puis la salle de la pesée du cœur.
- **XI → XII :** `transition-xi-xii-gemini.mp4`. La balance s'illumine, la lumière dorée envahit la salle, un ciel de nuages, puis les Champs de roseaux. Il remplace le voile doré au clic sur « Continuer la traversée » des Compétences.

Le choix du clip VII → XI se fait au clic (`js/ambiance.js`, section 3b) :
- Apophis vaincu (les 5 coups portés et sa disparition jouée, même règle que `js/apophis.js`) : clip sans le serpent.
- Sinon : clip avec le serpent (`transition-vii-xi-gemini.mp4`, inchangé).

Les deux clips finissent sur la pesée, mais leurs dernières images diffèrent un peu : chacun a la sienne. La clé `douat-raccord` indique à `competences.html` laquelle reprendre. `contact.html` reçoit son propre raccord (`arrivee-video--xi-xii`).

Tous les passages entre les heures sont maintenant en vidéo. Version des CSS et JS : `?v=20261213-9`.

— Claude Code, 13 décembre 2026

## 73. Plus de cadre gris autour de l'accueil — Claude Code, 13 décembre 2026

Retour de Yohan : au premier lancement, un grand cadre blanc et gris entourait le texte de l'accueil. C'était l'anneau de focus par défaut de Chrome sur `<main id="contenu">` : après la porte, le script y place le focus (accessibilité clavier). Chrome le dessine quand la porte a reçu le focus avant tout clic.

Correction dans `css/immersion.css` (section 1) : `[tabindex="-1"]:focus { outline: none; }`. Le focus reste là pour le clavier et les lecteurs d'écran, mais il ne se voit plus. Les liens et boutons gardent leur contour doré. Version des CSS et JS : `?v=20261213-10`.

— Claude Code, 13 décembre 2026

## 74. Nouvelle vidéo de la porte — Claude Code, 13 décembre 2026

Yohan a refait le clip de la porte pour corriger de petites incohérences. Le nouveau clip Gemini (10 s) remplace `animations-douat/ouverture-porte-gemini.mp4`, sous le même nom :
- 0 à 1,4 s : la porte fermée, identique à l'image de l'écran d'accueil ;
- 1,4 à 4,2 s : un trait de lumière l'ouvre ;
- 4,2 à 10 s : la caméra s'approche lentement du lac jusqu'au cadrage exact du panorama.

Le clip est gardé entier : le couper plus tôt casserait le raccord avec le lac. Dans `js/accueil.js` (2b), le clip reçoit un suffixe `?v=20261213-11` pour que les navigateurs oublient l'ancien, et le filet de sécurité passe de 10 à 15 s. Version des CSS et JS : `?v=20261213-11`.

— Claude Code, 13 décembre 2026

## 75. Vidéo finale de la porte — Claude Code, 13 décembre 2026

Yohan a choisi un dernier clip Gemini pour la porte (téléchargé à 20 h 19). Il remplace `animations-douat/ouverture-porte-gemini.mp4`, sous le même nom :
- un trait de lumière fend la porte et l'ouvre lentement, jusqu'à environ 6 s ;
- la lumière dorée envahit l'écran ;
- le lac apparaît, puis la caméra se pose sur le cadrage exact du panorama vers 7,3 s.

Les raccords sont aussi bons que dans la version précédente : la première image correspond à la porte de l'accueil et la dernière au lac de la première heure. Le clip dure toujours 10 s, donc le filet de 15 s de `js/accueil.js` reste valable. Le suffixe du clip passe à `?v=20261213-12`, comme la version des CSS et JS.

Les deux autres clips déposés ce soir (20 h 05 et 20 h 14) n'ont pas été utilisés ; ils restent dans `assets/visuels/`, hors publication.

— Claude Code, 13 décembre 2026
