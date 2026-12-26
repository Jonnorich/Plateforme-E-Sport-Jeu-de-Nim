// point d'entrée : Bootstrap, styles et lancement de l'application
import 'bootstrap/dist/css/bootstrap.min.css';
import * as bootstrap from 'bootstrap';
import './ui/bootstrap-ui.js';
import '../css/variables.css';
import '../css/base.css';
import '../css/components.css';
//css pour interface jeu
import '../css/game.css';
import '../css/ecransalon.css';
import {initpartie} from './ui/partie.js';



// modules de l'application
import { initFond } from './ui/fond.js';
import { basculerSon, jouerClic } from './outils/sons.js';
import { initRouter } from './router.js';
import { creerSalon, rejoindreSalon } from './network/salon.js';

// fond de bâtonnets interactif
initFond(document.getElementById('fond'));

// routeur : affiche la vue selon le hash de l'URL
initRouter();
const apipartie = initpartie();
//ouverture de la config du salon
const boutonDesigner = document.getElementById('btn-design');
boutonDesigner.addEventListener('click',()=>{location.hash = '#/salon';});

// défilement des règles : on duplique le texte pour une boucle continue
const piste = document.querySelector('.defilement-piste');
if (piste) {
  [...piste.children].forEach((paragraphe) => {
    const copie = paragraphe.cloneNode(true);
    copie.setAttribute('aria-hidden', 'true');
    piste.appendChild(copie);
  });
}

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

// bouton son
const boutonSon = document.getElementById('btn-son');
const iconeSon = boutonSon.querySelector('i');

boutonSon.addEventListener('click', () => {
  const actif = basculerSon();
  iconeSon.className = actif ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
});

// bouton « Créer un salon » : ouvre le salon et affiche son code
const boutonCreer = document.getElementById('btn-creer');
const codeSalon = document.getElementById('code-salon');
const libelleCode = document.getElementById('peer-id');

boutonCreer.addEventListener('click', async () => {
  boutonCreer.disabled = true;
  codeSalon.textContent = 'Création du salon...';
  
  try {
    const code = await creerSalon((role, total) => {
      apipartie.definirjoueur(1);// le joueur hote est le joueur 1
      // Affichage côté hôte : nombre de joueurs connectés
      codeSalon.textContent = `Joueurs connectés : ${total}. Dernier arrivé : ${role}.`;
      //liste des joueurs online
      const ligne =document.createElement('li');
      ligne.innerHTML = `Player ${total +1} (${role}) <span> online </span>'`;
      document.getElementById('liste-joueurs').appendChild(ligne);

    });
    //Identifier host as player one (sorry to speak in english)
    apipartie.definirjoueur(1);
    libelleCode.textContent = code;
    document.getElementById('salon-code').textContent = code;
    boutonDesigner.hidden = false;
    codeSalon.textContent = 'Partagez ce code avec votre adversaire.';
  } catch (erreur) {
    console.error(erreur);
    codeSalon.textContent = 'Impossible de créer le salon. Vérifiez votre connexion.';
  } finally {
    boutonCreer.disabled = false;
  }
});

// bouton « Rejoindre » : se connecte au salon dont le code est saisi
const champCode = document.getElementById('champ-code');
const boutonRejoindre = document.getElementById('btn-rejoindre');
const statutRejoindre = document.getElementById('statut-rejoindre');

boutonRejoindre.addEventListener('click', async () => {
  const code = champCode.value.trim();

  if (code.length !== 6) {
    statutRejoindre.textContent = 'Le code doit contenir 6 caractères.';
    return;
  }

  boutonRejoindre.disabled = true;
  statutRejoindre.textContent = 'Connexion au salon...';

  try {
    await rejoindreSalon(code, (role) => {
      apipartie.definirjoueur(role === 'adversaire' ? 2 : 0);// le joueur adversaire est le joueur 2, les spectateurs sont le joueur 0
      // Message display until the redirection on #/jeu

      statutRejoindre.textContent = role === 'adversaire'?'En attente de configuration...':'Connecte en tant que spectateur.En attente de configuration....';
    });
  } catch (erreur) {
    console.error(erreur);
    statutRejoindre.textContent = erreur.message;
  } finally {
    boutonRejoindre.disabled = false;
  }
});

// petit bip sur chaque bouton
document.querySelectorAll('button').forEach((bouton) => {
  bouton.addEventListener('click', () => {
    jouerClic();
  });
});