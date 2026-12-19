/*
 * ces fonctions permettent d'affiche la vue correspondant au hash du salon
 */

// Correspondance entre le chemin du hash et le nom de la vue
const ROUTES = {
  '/': 'accueil',
  '/salon': 'salon',
  '/jeu': 'jeu',
  '/tournoi': 'tournoi',
  '/tableau-de-bord': 'tableau-de-bord',
  '/replay': 'replay',
};

export function initRouter() {
  const vues = document.querySelectorAll('[data-vue]');
  const liens = document.querySelectorAll('a[href^="#/"]');

  // Lit le hash courant et met à jour l'affichage
  function afficherVue() {
    // Un hash vide (page d'accueil sans #) est traité comme '/'
    const chemin = window.location.hash.replace(/^#/, '') || '/';
    const nomVue = ROUTES[chemin] ?? 'accueil';

    // Affiche la vue demandée, masque les autres
    vues.forEach((vue) => {
      vue.hidden = vue.dataset.vue !== nomVue;
    });

    // Met en évidence le lien actif dans la barre de navigation
    liens.forEach((lien) => {
      const cible = lien.getAttribute('href').replace(/^#/, '') || '/';
      lien.classList.toggle('active', ROUTES[cible] === nomVue);
    });

    window.scrollTo({ top: 0 });
  }

  // Se déclenche à chaque clic sur un lien (le hash change)
  window.addEventListener('hashchange', afficherVue);

  // Affiche la vue correspondant à l'URL au chargement
  afficherVue();
}