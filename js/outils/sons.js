/*
  Gestion des sons de l'app
 */

  let sonActif = true;
  let contexteAudio = null;

    export function basculerSon() {
        sonActif = !sonActif;
        return sonActif;
    }

    export function jouerClic() {
        if (!sonActif) return; 
    
        try{
    contexteAudio = contexteAudio || new (window.AudioContext || window.webkitAudioContext)();
    if (contexteAudio.state === 'suspended') contexteAudio.resume();

    const maintenant = contexteAudio.currentTime;
    const oscillateur = contexteAudio.createOscillator();
    const gain = contexteAudio.createGain();

    oscillateur.type = 'sine';
    oscillateur.frequency.setValueAtTime(880, maintenant);
    oscillateur.frequency.exponentialRampToValueAtTime(220, maintenant + 0.08);

    gain.gain.setValueAtTime(0.08, maintenant);
    gain.gain.exponentialRampToValueAtTime(0.0001, maintenant + 0.1);

    oscillateur.connect(gain).connect(contexteAudio.destination);
    oscillateur.start(maintenant);
    oscillateur.stop(maintenant + 0.12);
  } catch {
    // Le navigateur peut bloquer le son tant que la page n'a pas été cliquée
  }
}