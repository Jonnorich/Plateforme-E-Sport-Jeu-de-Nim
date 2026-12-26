import { genererCodeSalon } from '../outils/id.js';
import { ouvrirPeer } from './peer.js';

const MAX_TENTATIVES = 10;
const PLACES_JOUEURS = 2;
let Etat = null;
//connexion vers l'hote
let connexionActive = null;
// Connexions des joueurs qui ont rejoint le salon (côté hôte)
const connexions = [];

export async function creerSalon(surJoueur) {
  for (let essai = 1; essai <= MAX_TENTATIVES; essai++) {
    const code = genererCodeSalon().toUpperCase();
    try {
      const peerHote = await ouvrirPeer(code);
      ecouterConnexions(peerHote, surJoueur);
      return code;
    } catch (erreur) {
      // Code déjà pris sur le réseau : on essaie un autre code
      if (erreur.type !== 'unavailable-id') throw erreur;
    }
  }
  throw new Error('Impossible de trouver un code de salon libre.');
}

function ecouterConnexions(peerHote, surJoueur) {
  peerHote.on('connection', (connexion) => {
    connexion.on('open', () => {
      // Le premier joueur est adversaire, les suivants sont spectateurs
      const role = connexions.length < PLACES_JOUEURS - 1 ? 'adversaire' : 'spectateur';
      connexions.push(connexion);
      connexion.send({ type: 'role', role });
      surJoueur(role, connexions.length);
    });
    //reception de l'etat de jeu envoye a l'adversaire
    connexion.on('data',(message)=>{
      if(message?.type==='etat'){
        //ici c'est pour mettre a jour l'ecrand de l'hote
        if(Etat) Etat(message.etat);
        //envoie a tout les autres spectateurs et joueurs
        connexion.forEach((c)=>{
          if(c !==connexion && c.open) c.send(message);
        });
      }
    });
  });
}

export async function rejoindreSalon(code, surRole) {
  const codeSalon = code.trim().toUpperCase();
  const peerJoueur = await ouvrirPeer();

  return new Promise((resolve, reject) => {
    const connexion = peerJoueur.connect(codeSalon);
    //sauvegarder la connexion vers l'hote pour lui envoyer des etats
    connexionActive = connexion;

    // Écoute du message de rôle envoyé par l'hôte
    connexion.on('data', (message) => {
      if (message?.type === 'role') surRole(message.role);
      if (message?.type === 'etat' && Etat) Etat(message.etat);
    });

    connexion.on('open', () => resolve(connexion));

    peerJoueur.on('error', (erreur) => {
      if (erreur.type === 'peer-unavailable') {
        reject(new Error('Aucun salon ne correspond à ce code.'));
      } else {
        reject(erreur);
      }
    });
  });
}

export function ecouterEtat(callback){
  Etat = callback;
}
export function diffuseretat(etat){
  const message ={type: 'etat', etat};
  //envoyer a tous les joueurs connectesvuniquement si on est hote
  connexions.forEach((c) => {
    if (c.open) c.send(message);
  });
  //si j suis inviter j'envoie a l'hote
  if(connexionActive && connexionActive.open){
    connexionActive.send(message);
  }
}