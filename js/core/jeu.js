//implementation des regles
export function nouvellepartie(regles){
    const n =regles.batonnets < 10 ? 3: regles.batonnets < 18 ? 4:5;
    const lignes = Array(n).fill(0);
    for(let i = 0; i<regles.batonnets; i++) lignes[i%n]++;
    return{regles, lignes, mode:regles.mode, joueur:1, jokers:{1:regles.joker, 2: regles.joker }, jokerutilise:false, gagnant:null };
}
//minimum number of sticks to use the joker
const minimumforJoker=(p)=>{
    const plancher = p.regles.batonnets >10 ? 10:5;
    return Math.max(plancher,p.regles.maxRetrait);
};
export const restants = (p) => p.lignes.reduce((s,n)=> s+n,0);
//joker:implementation selon le nbre de sticts restants et je le rends disponible si personne ne l'as encore utiliser
export const jokerdisponible = (p) =>
    !p.gagnant && !p.jokerutilise && p.jokers[p.joueur]> 0 && restants(p)>minimumforJoker(p); 

export function utiliserjoker(p){
    if(!jokerdisponible(p))return false;
    //on bloque apres utilisation de l'un des joueurs ps:si ce n'est pas ca que le prof a dit dit moi
    p.jokers[1]=0;
    p.jokers[2]=0;
    p.jokerutilise = true;
    p.mode = p.mode === "Mboutman"?"Donman":"Mboutman";
    return true;
}
export function retirer (p, ligne,nombre){
    //securisation sur la ligne et le nombre de batonnets
    if(p.gagnant||ligne === null|| ligne<0 || ligne >= p.lignes.length || nombre<1||nombre > p.regles.maxRetrait || nombre > p.lignes[ligne])return false;
    p.lignes[ligne]-=nombre;
    if(restants(p)===0){
        //gagnant selon mbout ou Don
        p.gagnant = p.mode ==="Mboutman" ? 3- p.joueur : p.joueur;
    
    }else p.joueur=3 - p.joueur;
    return true;
}