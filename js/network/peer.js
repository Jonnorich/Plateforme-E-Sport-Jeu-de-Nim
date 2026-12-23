/*ce fichier peer.js gere la connexion reseau des joueurs */


import Peer from 'peerjs';

export function ouvrirPeer(identifiant) {
  return new Promise((resolve, reject) => {
    const peer = identifiant ? new Peer(identifiant) : new Peer();
    let ouvert = false;

    peer.on('open', () => {
      ouvert = true;
      resolve(peer);
    });

    peer.on('error', (erreur) => {
      if (!ouvert) {
        // Échec à l'ouverture : on libère l'instance et on signale l'erreur
        peer.destroy();
        reject(erreur);
      } else {
        // Erreur pendant la partie : on la journalise seulement
        console.error('Erreur PeerJS :', erreur);
      }
    });
  });
}