
let tournoi;

const exemple = ["Tech", "Christian", "Emako", "Herve", "Brice", "Arnaud", "Ulrich", "Cedric",
    "Junior", "Steve", "Franck", "Yvan", "Boris", "Landry", "Rodrigue", "Joel"];

function creerTournoi(joueurs){
    let gagnants = [];
    let nbMatchs = joueurs.length / 2;
    while(nbMatchs >= 1){
        gagnants.push(Array(nbMatchs).fill(""));
        nbMatchs = nbMatchs / 2;
    }
    return { joueurs: joueurs, gagnants: gagnants };
}


function joueursDuMatch(tour, match){
    let liste = tour == 0 ? tournoi.joueurs : tournoi.gagnants[tour - 1];
    return [liste[2 * match], liste[2 * match + 1]];
}


function declarerGagnant(tour, match, nom){
    let duel = joueursDuMatch(tour, match);
    if(duel[0] == "" || duel[1] == "" || tournoi.gagnants[tour][match] == nom){
        return;
    }
    tournoi.gagnants[tour][match] = nom;

    
    let m = match;
    for(let t = tour + 1; t < tournoi.gagnants.length; t++){
        m = Math.floor(m / 2);
        tournoi.gagnants[t][m] = "";
    }

    localStorage.setItem("tournoiNim", JSON.stringify(tournoi));
    afficherArbre();
}


function creer(balise, classe, texte){
    let elt = document.createElement(balise);
    elt.setAttribute("class", classe);
    if(texte){
        elt.appendChild(document.createTextNode(texte));
    }
    return elt;
}

function ligneJoueur(nom, gagne){
    let ligne = creer("div", gagne ? "joueur gagnant" : "joueur");
    ligne.appendChild(creer("span", "rond", nom ? nom[0].toUpperCase() : "?"));
    ligne.appendChild(creer("span", "", nom || "En attente"));
    return ligne;
}

function nomDuTour(nbMatchs){
    if(nbMatchs == 1){
        return "Final";
    }else if(nbMatchs == 2){
        return "Semifinals";
    }else if(nbMatchs == 4){
        return "Quarterfinals";
    }
    return "Round of 16";
}

function creerColonne(titre){
    let colonne = creer("div", "colonne");
    colonne.appendChild(creer("p", "nom-tour", titre));
    let matchs = creer("div", "matchs");
    colonne.appendChild(matchs);
    document.getElementById("arbre").appendChild(colonne);
    return matchs;
}

function afficherArbre(){
    document.getElementById("arbre").innerHTML = "";
    let nbTours = tournoi.gagnants.length;

    for(let tour = 0; tour < nbTours; tour++){
        let nbMatchs = tournoi.gagnants[tour].length;
        let matchs = creerColonne(nomDuTour(nbMatchs));

        for(let i = 0; i < nbMatchs; i++){
            let classeCase = "case";
            if(tour > 0){
                classeCase += " arrive";
            }
            if(nbMatchs > 1){
                classeCase += " relie";
            }
            let vainqueur = tournoi.gagnants[tour][i];
            let classeMatch = "match";
            if(tour == nbTours - 1){
                classeMatch += " finale";
            }else if(vainqueur != ""){
                classeMatch += " fini";
            }

            let boite = creer("div", classeMatch);
            joueursDuMatch(tour, i).forEach(function(nom){
                let ligne = ligneJoueur(nom, nom != "" && nom == vainqueur);
                ligne.addEventListener("click", function(){
                    declarerGagnant(tour, i, nom);
                });
                boite.appendChild(ligne);
            });

            let caseMatch = creer("div", classeCase);
            caseMatch.appendChild(boite);
            matchs.appendChild(caseMatch);
        }
    }


    let colonne = creerColonne("Champion");
    let boite = creer("div", "match");
    boite.appendChild(ligneJoueur(tournoi.gagnants[nbTours - 1][0], true));
    let caseChampion = creer("div", "case");
    caseChampion.appendChild(boite);
    colonne.appendChild(caseChampion);
}

function nouveauTournoi(){
    let nombre = parseInt(document.getElementById("nombre").value);
    let saisie = prompt("Noms des " + nombre + " joueurs, séparés par des virgules (vide = exemple)");
    if(saisie == null){
        return;
    }
    let noms = saisie.split(",").map((n) => n.trim()).filter((n) => n != "");
    if(noms.length == 0){
        noms = exemple.slice(0, nombre);
    }
    if(noms.length != nombre){
        alert("Il faut exactement " + nombre + " noms !");
        return;
    }
    tournoi = creerTournoi(noms);
    localStorage.setItem("tournoiNim", JSON.stringify(tournoi));
    afficherArbre();
}

function chargerTournoi(){
    let sauvegarde = localStorage.getItem("tournoiNim");
    if(sauvegarde){
        tournoi = JSON.parse(sauvegarde);
        document.getElementById("nombre").value = tournoi.joueurs.length;
    }else{
    
        tournoi = creerTournoi(exemple.slice(0, 8));
        tournoi.gagnants[0] = ["Tech", "Herve", "Brice", "Cedric"];
        tournoi.gagnants[1] = ["Herve", "Brice"];
    }
    afficherArbre();
    document.getElementById("btn-nouveau").addEventListener("click", nouveauTournoi);
}
