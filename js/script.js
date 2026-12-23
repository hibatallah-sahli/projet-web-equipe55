
// Page Médicaments
if (document.getElementById("catalogue")) {

    const recherche = document.getElementById("rechercheMedicament");
    const gouvernorat = document.getElementById("gouvernorat");
    const quantite = document.getElementById("quantiteMedicament");
    const filtreFavoris = document.getElementById("filtreFavoris");
    const nombreResultats = document.getElementById("nombreResultats");
    const aucunResultat = document.getElementById("aucunResultat");

    // Récupération des données enregistrées
    let favoris = JSON.parse(localStorage.getItem("medilinkFavoris")) || [];
    let historique = JSON.parse(localStorage.getItem("medilinkHistorique")) || [];

    // Recherche et filtrage
    function filtrerMedicaments() {

        let compteur = 0;

        for (let i = 1; i <= 6; i++) {

            let carte = document.getElementById("medicament" + i);

            let nom = carte.dataset.nom;
            let region = carte.dataset.region;
            let stock = Number(carte.dataset.stock);

            let nomValide = nom.toLowerCase().includes(recherche.value.toLowerCase().trim());
            let regionValide = gouvernorat.value === "" || region === gouvernorat.value;
            let stockValide = stock >= Number(quantite.value);
            let favoriValide = !filtreFavoris.checked || favoris.includes(nom);

            if (nomValide && regionValide && stockValide && favoriValide) {
                carte.hidden = false;
                compteur++;
            } else {
                carte.hidden = true;
            }
        }

        nombreResultats.textContent = compteur + (compteur <= 1 ? " résultat" : " résultats");
        aucunResultat.hidden = compteur !== 0;
    }

    // Affichage des recherches récentes
    function afficherHistorique() {

        let liste = document.getElementById("listeHistorique");
        liste.innerHTML = "";

        document.getElementById("historiqueVide").hidden = historique.length !== 0;

        for (let i = 0; i < historique.length; i++) {

            let bouton = document.createElement("button");
            bouton.type = "button";
            bouton.textContent = historique[i];

            bouton.addEventListener("click", function () {
                recherche.value = bouton.textContent;
                gouvernorat.value = "";
                quantite.value = "";
                filtreFavoris.checked = false;
                filtrerMedicaments();
            });

            liste.appendChild(bouton);
        }
    }

    // Enregistrement d'une recherche
    function enregistrerRecherche() {

        let mot = recherche.value.trim();

        if (mot === "") {
            return;
        }

        let position = historique.indexOf(mot);

        if (position !== -1) {
            historique.splice(position, 1);
        }

        historique.unshift(mot);

        if (historique.length > 5) {
            historique.pop();
        }

        localStorage.setItem("medilinkHistorique", JSON.stringify(historique));

        afficherHistorique();
    }

    // Mise à jour des cœurs
    function afficherFavoris() {

        for (let i = 1; i <= 6; i++) {

            let carte = document.getElementById("medicament" + i);
            let bouton = document.getElementById("favori" + i);
            let nom = carte.dataset.nom;

            if (favoris.includes(nom)) {
                bouton.textContent = "♥";
                bouton.classList.add("actif");
                bouton.setAttribute("aria-pressed", "true");
                bouton.setAttribute("aria-label", "Retirer " + nom + " des favoris");
            } else {
                bouton.textContent = "♡";
                bouton.classList.remove("actif");
                bouton.setAttribute("aria-pressed", "false");
                bouton.setAttribute("aria-label", "Ajouter " + nom + " aux favoris");
            }
        }
    }

    // Ajout ou suppression d'un favori
    for (let i = 1; i <= 6; i++) {

        let bouton = document.getElementById("favori" + i);
        let carte = document.getElementById("medicament" + i);

        bouton.addEventListener("click", function () {

            let nom = carte.dataset.nom;
            let position = favoris.indexOf(nom);

            if (position === -1) {
                favoris.push(nom);
            } else {
                favoris.splice(position, 1);
            }

            localStorage.setItem("medilinkFavoris", JSON.stringify(favoris));

            afficherFavoris();
            filtrerMedicaments();
        });
    }

    // Événements de recherche
    recherche.addEventListener("input", filtrerMedicaments);
    recherche.addEventListener("change", enregistrerRecherche);
    gouvernorat.addEventListener("change", filtrerMedicaments);
    quantite.addEventListener("input", filtrerMedicaments);
    filtreFavoris.addEventListener("change", filtrerMedicaments);

    // Enregistrement avec la touche Entrée
    recherche.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            enregistrerRecherche();
        }
    });

    // Réinitialisation des filtres
    document.getElementById("resetFiltres").addEventListener("click", function () {

        recherche.value = "";
        gouvernorat.value = "";
        quantite.value = "";
        filtreFavoris.checked = false;

        filtrerMedicaments();
    });

    // Effacement de l'historique
    document.getElementById("effacerHistorique").addEventListener("click", function () {

        historique = [];
        localStorage.removeItem("medilinkHistorique");

        afficherHistorique();
    });

    // Affichage initial
    filtrerMedicaments();
    afficherFavoris();
    afficherHistorique();
}
