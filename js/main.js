// point d'entrée pour importer Bootstrap et le lancement de l'application
import 'bootstrap/dist/css/bootstrap.min.css';
import * as bootstrap from 'bootstrap';
import './ui/bootstrap-ui.js';
import './../css/variables.css';
import './../css/base.css';
import './../css/components.css';

// imports des modules
import { initFond } from './ui/fond.js';
import { basculerSon, jouerClic } from './outils/sons.js';
import { initRouter } from './router.js';
import { creerSalon } from './network/salon.js';

// fond pour les batonnets interactif
initFond(document.getElementById('fond'));

// routeur : affiche la vue selon le hash de l'URL
initRouter();

// defilement des regles
const piste = document.querySelector('.defilement-piste');
if (piste) {
  [...piste.children].forEach((paragraphe) => {
    const copie = paragraphe.cloneNode(true);
    copie.setAttribute('aria-hidden', 'true');
    piste.appendChild(copie);
  });
}
// fin defilement des regles

// bouton de mode sombre/clair
const html = document.documentElement;
const boutonMode = document.getElementById('mode');
const iconeMode = boutonMode.querySelector('i');

function basculerMode(clair) {
  html.setAttribute('data-bs-theme', clair ? 'light' : 'dark');
  iconeMode.className = clair ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  boutonMode.setAttribute('aria-label', clair ? 'Passer en mode sombre' : 'Passer en mode clair');
}

boutonMode.addEventListener('click', () => {
  basculerMode(html.getAttribute('data-bs-theme') !== 'light');
});

basculerMode(false);
// fin bouton de mode sombre/clair

// bouton son
const boutonSon = document.getElementById('btn-son');
const iconeSon = boutonSon.querySelector('i');

boutonSon.addEventListener('click', () => {
  const actif = basculerSon();
  iconeSon.className = actif ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
});
// fin bouton son

// bouton « Créer un salon » : ouvre le salon et affiche son code
const boutonCreer = document.getElementById('btn-creer');
const codeSalon = document.getElementById('code-salon');
const libelleCode = document.getElementById('peer-id');

boutonCreer.addEventListener('click', async () => {
  boutonCreer.disabled = true;
  codeSalon.textContent = 'Création du salon...';

  try {
    const code = await creerSalon();
    libelleCode.textContent = code;
    codeSalon.textContent = 'Partagez ce code avec votre adversaire.';
  } catch (erreur) {
    console.error(erreur);
    codeSalon.textContent = 'Impossible de créer le salon. Vérifiez votre connexion.';
  } finally {
    boutonCreer.disabled = false;
  }
});
// fin bouton « Créer un salon »

// bip sur chaque bouton
document.querySelectorAll('button').forEach((button) => {
  button.addEventListener('click', () => {
    jouerClic();
  });
});
// fin bip sur chaque bouton