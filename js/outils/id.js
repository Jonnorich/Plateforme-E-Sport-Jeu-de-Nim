/*le code suivant permet de gerer les identifiants utilises par l'app */

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  
//cette fonction renvoie un code pour le salon
export function genererCodeSalon(longueur = 6) {
  let code = '';
  const octets = new Uint32Array(longueur);
  window.crypto.getRandomValues(octets);
  for (const octet of octets) {
    code += ALPHABET[octet % ALPHABET.length];
  }
  return code;
}