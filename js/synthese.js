/* =====================================================================
   TABLEAU DE SYNTHÈSE PROTÉGÉ PAR UN CODE (page Compétences)
   Choix de Yohan (2026-12-12) : le tableau officiel est en ligne, mais chiffré.
   Le code est donné de vive voix au jury ; il n'est écrit nulle part sur le site.

   Comment ça marche :
     1. Le visiteur tape le code et valide.
     2. Le navigateur télécharge assets/documents/tableau-synthese.chiffre (illisible tel quel).
     3. Il fabrique la clé à partir du code (PBKDF2-SHA-256, 600 000 tours : lent exprès,
        pour décourager les essais au hasard) et déchiffre le fichier (AES-256-GCM).
     4. Bon code : le fichier Excel est proposé au téléchargement.
        Mauvais code : le déchiffrement échoue (AES-GCM vérifie l'intégrité) → message d'erreur.
   Format du fichier : "SYN1" | sel (16 octets) | iv (12 octets) | données chiffrées.
   Tout se passe dans le navigateur : le code ne part sur aucun serveur.
   ===================================================================== */
(function () {
  "use strict";

  var formulaire = document.getElementById("synthese");
  if (!formulaire) { return; }
  var champ = document.getElementById("synthese-code");
  var message = document.getElementById("synthese-message");
  var bouton = formulaire.querySelector("button");
  var FICHIER = "assets/documents/tableau-synthese.chiffre";
  var NOM = "E5 - Tableau de synthese - Yohan Lassabliere.xlsx";

  function dire(texte, erreur) {
    message.textContent = texte;
    message.classList.toggle("synthese__message--erreur", !!erreur);
  }

  /* Navigateur trop ancien ou page ouverte hors https : pas de WebCrypto */
  if (!window.crypto || !window.crypto.subtle || !window.TextEncoder) {
    dire("Ce navigateur ne permet pas d'ouvrir le tableau. Essayez avec un navigateur récent.", true);
    bouton.disabled = true;
    return;
  }

  formulaire.addEventListener("submit", function (e) {
    e.preventDefault();
    /* Le code est accepté en minuscules, avec ou sans tiret ni espace */
    var code = champ.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (!code) { return; }
    bouton.disabled = true;
    dire("Vérification du code…", false);

    fetch(FICHIER, { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) { throw new Error("fichier"); }
        return r.arrayBuffer();
      })
      .then(function (tampon) {
        var octets = new Uint8Array(tampon);
        var sel = octets.slice(4, 20), iv = octets.slice(20, 32), donnees = octets.slice(32);
        return crypto.subtle.importKey("raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveKey"])
          .then(function (base) {
            return crypto.subtle.deriveKey({ name: "PBKDF2", salt: sel, iterations: 600000, hash: "SHA-256" },
              base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
          })
          .then(function (cle) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: iv }, cle, donnees); });
      })
      .then(function (clair) {
        /* Bon code : on propose le fichier Excel au téléchargement */
        var blob = new Blob([clair], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
        var lien = document.createElement("a");
        lien.href = URL.createObjectURL(blob);
        lien.download = NOM;
        document.body.appendChild(lien);
        lien.click();
        setTimeout(function () { URL.revokeObjectURL(lien.href); lien.remove(); }, 1000);
        dire("Code accepté : le téléchargement du tableau commence.", false);
        champ.value = "";
      })
      .catch(function (err) {
        if (err && err.message === "fichier") {
          dire("Le tableau est momentanément indisponible. Réessayez dans un instant.", true);
        } else {
          dire("Code incorrect. Vérifiez-le et réessayez.", true);
        }
        champ.select();
      })
      .then(function () { bouton.disabled = false; });
  });
})();
