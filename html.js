html

/ Création des deux combattants

let joueur1 = { nom: "Alex", vie: 100, attaque: 15, precision: 0.6 };
let joueur2 = { nom: "Leo", vie: 100, attaque: 18, precision: 0.7 };

// Fonction pour attaquer
function attaquer(attaquant, defenseur) {
    console.log(attaquant.nom + " attaque " + defenseur.nom);
    let chance = Math.random();

    if (chance < attaquant.precision) {
        console.log("L'attaque réussit !");
        defenseur.vie -= attaquant.attaque;
        if (defenseur.vie < 0) defenseur.vie = 0;
        console.log(defenseur.nom + " a maintenant " + defenseur.vie + " points de vie.");
    } else {
        console.log("L'attaque échoue !");
    }
}

// Boucle de combat
console.log("Début du combat !");
while (joueur1.vie > 0 && joueur2.vie > 0) {
    attaquer(joueur1, joueur2);
    if (joueur2.vie <= 0) break;
    attaquer(joueur2, joueur1);
}

// Résultat
console.log("Fin du combat !");
if (joueur1.vie <= 0 && joueur2.vie <= 0) {
    console.log("Match nul !");
} else if (joueur1.vie <= 0) {
    console.log(joueur2.nom + " gagne !");
} else {
    console.log(joueur1.nom + " gagne !");
}