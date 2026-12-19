/*le code suivant permet de gerer les identifiants utilises par l'app */

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  
//cette fonction renvoie un code pour le salon
export function genererCodeSalon(longeur = 6){
    const octets = new Uint32Array(longeur);
    window.crypto.getRandomValues(octets);
    return Array.from(octets, (octet) => ALPHABET[octet % ALPHABET.length]).join('');
}

//cette fonction renvoie un identifiant
export function genererIdentifiantReseau(){
    const octets = new Uint8Array(4);
    window.crypto.getRandomValues(octets);
    return Array.from(octets, (octet) => octet.toString(16).padStart(2, '0')).join('');
}