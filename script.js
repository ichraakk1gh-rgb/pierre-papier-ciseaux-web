

let scoreJoueur = 0;
let scoreOrdinateur = 0;

// Les choix possibles
const choixPossibles = ["pierre", "papier", "ciseaux"];

// Fonction principale du jeu
function jouer(choixJoueur) {

    // Choix aléatoire de l'ordinateur
    let choixOrdinateur = choixPossibles[
        Math.floor(Math.random() * choixPossibles.length)
    ];

    // Afficher les choix
    document.getElementById("choixJoueur").textContent =
        "Votre choix : " + choixJoueur;

    document.getElementById("choixOrdinateur").textContent =
        "Choix ordinateur : " + choixOrdinateur;

    let resultat = "";

    // Comparaison des choix
    if (choixJoueur === choixOrdinateur) {
        resultat = "Match nul ! 🤝";
    }

    else if (
        (choixJoueur === "pierre" && choixOrdinateur === "ciseaux") ||
        (choixJoueur === "papier" && choixOrdinateur === "pierre") ||
        (choixJoueur === "ciseaux" && choixOrdinateur === "papier")
    ) {
        resultat = "Bravo ! Vous avez gagné 🎉";
        scoreJoueur++;
    }

    else {
        resultat = "L'ordinateur a gagné ! 🤖";
        scoreOrdinateur++;
    }

    // Afficher le résultat
    document.getElementById("resultat").textContent = resultat;

    // Mettre à jour les scores
    document.getElementById("scoreJoueur").textContent = scoreJoueur;
    document.getElementById("scoreOrdinateur").textContent = scoreOrdinateur;
}

// Fonction pour recommencer le jeu
function recommencer() {

    scoreJoueur = 0;
    scoreOrdinateur = 0;

    document.getElementById("scoreJoueur").textContent = 0;
    document.getElementById("scoreOrdinateur").textContent = 0;

    document.getElementById("choixJoueur").textContent =
        "Votre choix : -";

    document.getElementById("choixOrdinateur").textContent =
        "Choix ordinateur : -";

    document.getElementById("resultat").textContent =
        "Bonne chance !";
}