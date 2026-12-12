# Document de liaison : portfolio BTS SIO de Yohan Lassablière

Mis à jour le 2026-12-12 par Claude Code, à la demande de Yohan, pour passer le relais du cadrage à ChatGPT.
Ce document décrit l'existant. **Il ne prend aucune décision nouvelle.**

Statuts utilisés :
- **VALIDÉ** : décidé par Yohan.
- **RÉALISÉ** : présent dans le code publié.
- **À VALIDER** : intégré, mais le texte ou le choix attend l'accord de Yohan.
- **À ARBITRER** : pas encore décidé.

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

1. **Option SISR ou SLAM.** La porte affiche « option SISR », non confirmée. Les deux réalisations sont étiquetées l'une SLAM, l'autre SISR.
2. **Les textes marqués À VALIDER** de l'accueil et de la page Réalisations.
3. **Le titre « Bonjour rejeton d'Apep ! »** et le registre familier de la journée type.
4. **L'orthographe de Douât.** Le titre de l'onglet écrit « Doûat ».
5. **Le titre principal manquant** de la page Réalisations : elle n'a pas de balise `h1`.
6. **Le poids de l'image de la porte**, d'environ 2,5 Mo, lourd pour un téléphone en données mobiles.
7. **Le panorama définitif** sur l'accueil, et le choix final du paysage.
8. **L'hébergement.** GitHub Pages est en service. Un plan antérieur de ChatGPT prévoyait Vercel. Une seule adresse finale doit être retenue avant de remplir le tableau de synthèse.
9. **Le canal des consignes.** Jusqu'ici, ChatGPT déposait ses briefs dans un fichier local de `docs/`, qui n'est pas sur GitHub. Il faut décider où ils seront déposés désormais.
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
