//Configuration du salon et ecran de jeu
import{nouvellepartie, retirer,utiliserjoker,jokerdisponible}from "../core/jeu.js";
import { diffuseretat, ecouterEtat } from "../network/salon.js";
export function initpartie(){
    const vue = document.querySelector('[data-vue="jeu"]');
    const form =document.getElementById("form-salon");
    const $ = (s)=> vue.querySelector(s);
    let partie, temps, choix, horloge,finAlerte;
    let monJoueur = null;
    const estMonTour = () => !!partie && !partie.gagnant && (monJoueur === null || partie.joueur === monJoueur);
    
    const readrules = ()=>({
        mode: form.elements.mode.value,
        batonnets:Number(form.elements.batonnets.value),
        maxRetrait:Number(form.elements.maxRetrait.value),
        temps:Number(form.elements.temps.value),
        joker:Number(form.elements.joker.value),
        seuil:Number(form.elements.seuil.value),
        pause:Number(form.elements.pause.value),
        
    });
    function definirjoueur(num){
        monJoueur=num;//rappel 1 c'est l'hote, 2 adversaire, 0 spectateur, null local
        if(partie) dessiner();
    }
    ecouterEtat((etat)=>{
        partie ={
            ...etat,
            lignes:[...etat.lignes],
            jokers:{...etat.jokers},
        };
        //je redirige directement l'adversaire/spectateur sur l'ecran de jeu
        if(location.hash !=="#/jeu")location.hash = "#/jeu";
        //relancer le chrono localement
        clearInterval(horloge);
        horloge = setInterval(tic,1000);
        nouveauTour();
    });
    function demarrer(){
        partie=nouvellepartie(readrules());
        $(".alert").hidden=true;
        clearInterval(horloge);
        horloge = setInterval(tic,1000);
        //partager le plateau actualiser
        diffuseretat(partie);
        nouveauTour();
    }
    function nouveauTour(){
        temps = partie.regles.temps;
        choix = { ligne:null, pris:new Set()};
        dessiner();
    }
    function tic(){
        if(vue.hidden || !partie || partie.gagnant)return;//pause quand on sort du jeu
        temps--;
        if(temps<=0){
            //Seul le joueur qui joue peut retirer
            if(estMonTour()){
                    partie.joueur = 3 - partie.joueur;//here i fixed the problem about automatic widraw of stick
                    diffuseretat(partie);
                      return nouveauTour();
            }
            //on bloque en attendant la mise a jour
            temps =0;
           
        }
        dessinerTemps();
    }
    function dessinerTemps(){
        $("#timer").textContent = "00:"+String(temps).padStart(2,"0");
        $("#timer").classList.toggle("low",temps<=5);

    }
    function dessiner(){
        $("#board").innerHTML = partie.lignes.map((total, l)=>`
        <div class="rangee">${Array.from({length: total},(_,i)=>`
        <button type="button" class="stick${choix.ligne === l && choix.pris.has(i) ? " selected" : ""}"
        data-l="${l}" data-i="${i}" aria-label="Ligne ${l+1}, batonnet ${i+1}">
        <img src="./assets/images/stick.png" alt="">
        </button>`).join("")}
        </div>
        `).join("");
        vue.querySelectorAll(".mboutman").forEach((b)=>
        b.classList.toggle("active",b.dataset.mode=== partie.mode  ));
        $(".message").textContent = partie.gagnant ? `Le joueur ${partie.gagnant} gagne (${partie.mode})!`: estMonTour()?"A vous de jouer":"Tour de l'adversaire";
        $(".pill").textContent = "Player" + partie.joueur;
        $(".modem").textContent = partie.mode;
        $("#retirer").disabled= !estMonTour() || choix.pris.size ===0;
        $("#joker").hidden =!estMonTour() || !jokerdisponible(partie);
        dessinerTemps();
    }
    $("#board").addEventListener("click",(e)=>{
        const stick = e.target.closest(".stick");
        if (!stick || !estMonTour())return;
        const l = Number(stick.dataset.l),i = Number(stick.dataset.i);
        if(choix.ligne !==l)choix ={ligne:l , pris:new Set()};
        if(choix.pris.has(i)) choix.pris.delete(i);
        else if (choix.pris.size < partie.regles.maxRetrait) choix.pris.add(i);
        dessiner();
    });
    $("#retirer").addEventListener("click",()=>{
        if(!estMonTour())return;
        const rapide = partie.regles.temps - temps<2;
        if(!retirer(partie, choix.ligne, choix.pris.size))return
        if(rapide){
            $(".alert").hidden = false;
            clearTimeout(finAlerte);
            finAlerte = setTimeout(()=>{$(".alert").hidden = true;},3000);
        }
        diffuseretat(partie);
        nouveauTour();
    })
$("#joker").addEventListener("click",()=>{if (!estMonTour())return;
    if(utiliserjoker(partie)){
        diffuseretat(partie);
        dessiner();
    };
});
//Relancer une partie mais seulement l'hote
$("#rejouer")?.addEventListener("click",()=>{
    if(monJoueur ===null || monJoueur===1 ) demarrer();});
//ici c'est la reparation du fais qu'on ne voyais pas les modification lorsqu'on modifiais les paramettres de configuration du salon
function afficherValeursConfig(){
    form.querySelectorAll("[data-valeur]").forEach((balise)=>{
        const champ = form.elements[balise.dataset.valeur];
        if(champ) balise.textContent = champ.value +"";
    });
}
form.addEventListener("input",afficherValeursConfig);
afficherValeursConfig();
//afficher la valeur mais a cote des curseurs respectivement
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    demarrer();
    location.hash = "#/jeu";
});
//Empecher toute personne autre que l'hote de generer son plateau
const verifier = ()=>{if(location.hash ==="#/jeu" && !partie && (monJoueur ==null || monJoueur ===1))demarrer();};
window.addEventListener("hashchange",verifier);
verifier();
return{definirjoueur};
}