/*ce code gere la connexion et l'acces au salon */
import { genererCodeSalon } from '../outils/id';
import { ouvrirPeer } from './peer';

//cette constante est le nmb max de code id
const MAX_TENTATIVES = 10;

//la constante ci c'est pour se conncter a l'hote et concerver pour recevoir d'autres joueurs plus tard
let peerHote = null;

export async function creerSalon() {
  for (let essai = 1; essai <= MAX_TENTATIVES; essai++) {
    const code = genererCodeSalon();
    try {
      peerHote = await ouvrirPeer(code);
      return code;
    } catch (erreur) {
      if (erreur.type !== 'unavailable-id') throw erreur;
    }
  }
  throw new Error('Impossible de trouver un code de salon libre.');
}
export async function rejoindreSalon(code) {
  const codeSalon = code.trim().toUpperCase();
  const peerJoueur = await ouvrirPeer();

  return new Promise((resolve, reject) => {
    const connexion = peerJoueur.connect(codeSalon);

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