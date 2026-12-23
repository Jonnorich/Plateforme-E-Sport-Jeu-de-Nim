
class Partie{
    constructor(resultat, temps){
        this.resultat = resultat; 
        this.temps = temps;       
    }
}



function partiesExemple(){
    let resultats = "DDDDVDDVDDVDDVDDVDDDVDDVVVDVDV";
    let exempleTemps = [3.6, 3.8, 4.0, 3.9, 4.5, 4.3, 4.2, 4.4, 4.5, 4.8];
    let liste = [];
    for(let i = 0; i < resultats.length; i++){
        let res = resultats[i] == "V" ? "victoire" : "defaite";
        let temps = exempleTemps[i % 10];
        liste.push(new Partie(res, temps));
    }
    return liste;
}


function recupererParties(){
    let sauvegarde = localStorage.getItem("historique");
    if(sauvegarde){
        return JSON.parse(sauvegarde);
    }
    return partiesExemple();
}

function calculerTaux(parties){
    if(parties.length == 0){
        return 0;
    }
    let victoires = parties.filter((p) => p.resultat == "victoire");
    return Math.round(victoires.length * 100 / parties.length);
}

function calculerVitesse(parties){
    if(parties.length == 0){
        return 0;
    }
    let total = parties.reduce((acc, p) => {
        return acc + p.temps;
    }, 0);
    return total / parties.length;
}


function calculerScores(parties){
    let score = 1200;
    let scores = [score];
    for(let p of parties){
        if(p.resultat == "victoire"){
            score += 5;
        }else{
            score -= 5;
        }
        scores.push(score);
    }
    return scores;
}


function dessiner(idLigne, idZone, valeurs, largeur, hauteur, min, max){
    
    let points = valeurs.map((v, i) => {
        let x = i * largeur / (valeurs.length - 1);
        let y = hauteur - (v - min) * hauteur / (max - min);
        return x + "," + y;
    });

    let ligne = points.join(" ");
    document.getElementById(idLigne).setAttribute("points", ligne);
    
    let bas = " " + largeur + "," + hauteur + " 0," + hauteur;
    document.getElementById(idZone).setAttribute("points", ligne + bas);
}


function dessinerMini(idLigne, idZone, valeurs){
    if(valeurs.length < 2){
        return;
    }
    let min = Math.min(...valeurs) - 1;
    let max = Math.max(...valeurs) + 1;
    dessiner(idLigne, idZone, valeurs, 140, 50, min, max);
}

function dessinerScores(scores){
    
    let derniers = scores.slice(-8);
    if(derniers.length < 2){
        derniers = [1200, 1200];
    }

    
    let min = Math.min(...derniers) - 5;
    let pas = Math.ceil((Math.max(...derniers) - min) / 20) * 5;
    let max = min + 4 * pas;
    dessiner("ligneScore", "zoneScore", derniers, 600, 250, min, max);

    
    let texteY = "";
    for(let i = 0; i <= 4; i++){
        texteY += "<span>" + (max - i * (max - min) / 4) + "</span>";
    }
    document.getElementById("axeY").innerHTML = texteY;

    let texteX = "";
    for(let i = 1; i <= derniers.length; i++){
        texteX += "<span>M" + i + "</span>";
    }
    document.getElementById("axeX").innerHTML = texteX;
}

function agrandir(){
    let carte = document.getElementById("evolution");
    if(carte.getAttribute("class") == "carte grande-carte"){
        carte.setAttribute("class", "carte grande-carte grand");
    }else{
        carte.setAttribute("class", "carte grande-carte");
    }
}

function chargerPage(){
    let parties = recupererParties();
    let scores = calculerScores(parties);

    document.getElementById("taux").innerHTML = calculerTaux(parties) + "%";

    let vitesse = calculerVitesse(parties).toFixed(1).replace(".", ",");
    document.getElementById("vitesse").innerHTML = vitesse + "s";

    
    let taux = [];
    for(let i = Math.max(1, parties.length - 9); i <= parties.length; i++){
        taux.push(calculerTaux(parties.slice(0, i)));
    }
    let temps = parties.slice(-10).map((p) => p.temps);

    dessinerMini("ligneTaux", "zoneTaux", taux);
    dessinerMini("ligneVitesse", "zoneVitesse", temps);
    dessinerScores(scores);

    document.getElementById("btn-agrandir").addEventListener("click", agrandir);
}
