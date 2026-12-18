//Ce fichier contient une fonction exportee et 4 fontions internes

//les constantes:
const N_batonnets = 40; //nombre de batonnets visibles
const RAYON_SOURIS = 130; // distance en pixels a partie de laquelle la souris repousse un batonnet

//fonction d'exportation avec initFond(canvas) qui est le point d'entree
export function initFond(canvas) {
  const ctx = canvas.getContext('2d');
  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const souris = { x: -9999, y: -9999 };
  let largeur = 0;
  let hauteur = 0;
  let batonnets = [];

//fonctions internes
//les constantes:
  const aleatoire = (min, max) => min + Math.random() * (max - min);
  const interfaceClaire = () => document.documentElement.getAttribute('data-bs-theme') === 'light';

  //fonction de creation de batonnets avec une position aleatoire,un angle,une longueur 
  // et une vitesse(baseVx,baseVy et baseVa) de reference
  //vers laquelle le batonnets revient apres avoir ete poussee
  function creerDesBatonnets() {
    const vx = aleatoire(-0.15, 0.15);
    const vy = aleatoire(-0.15, 0.15);
    const va = aleatoire(-0.004, 0.004);
    return {
      x: aleatoire(0, largeur),
      y: aleatoire(0, hauteur),
      angle: aleatoire(0, Math.PI),
      vx, vy, va,
      baseVx: vx, baseVy: vy, baseVa: va,
      longueur: aleatoire(60, 100),
    };
  }
  //fin fonction de creation de batonnets
   
  //fonction de calcule de nouvelle position de chaque batonnets
  function mettreAJour() {
    for (const b of batonnets) {
      const dx = b.x - souris.x;
      const dy = b.y - souris.y;
      const d = Math.hypot(dx, dy);

      if (d < RAYON_SOURIS && d > 0) {
        const force = (RAYON_SOURIS - d) / RAYON_SOURIS;
        b.vx += (dx / d) * force * 0.25;
        b.vy += (dy / d) * force * 0.25;
        b.va += force * 0.01 * Math.sign(dx || 1);
      }

      b.vx += (b.baseVx - b.vx) * 0.02;
      b.vy += (b.baseVy - b.vy) * 0.02;
      b.va += (b.baseVa - b.va) * 0.02;

      b.x += b.vx;
      b.y += b.vy;
      b.angle += b.va;

      if (b.x < -100) b.x = largeur + 100;
      if (b.x > largeur + 100) b.x = -100;
      if (b.y < -100) b.y = hauteur + 100;
      if (b.y > hauteur + 100) b.y = -100;
    }
  }
  //fin fonction de mise a jour des batonnets pendant le jeu

  //cete fonction efface le canvas et redessine tous les batonets
  function dessiner() {
    ctx.clearRect(0, 0, largeur, hauteur);
    const couleurBois = interfaceClaire() ? 'rgba(71, 85, 105, 0.45)' : 'rgba(203, 213, 225, 0.35)';

    for (const b of batonnets) {
      const cx = (Math.cos(b.angle) * b.longueur) / 2;
      const cy = (Math.sin(b.angle) * b.longueur) / 2;

      ctx.lineCap = 'round';
      ctx.lineWidth = 4;
      ctx.strokeStyle = couleurBois;
      ctx.beginPath();
      ctx.moveTo(b.x - cx, b.y - cy);
      ctx.lineTo(b.x + cx, b.y + cy);
      ctx.stroke();

      ctx.fillStyle = 'rgba(248, 113, 113, 0.75)';
      ctx.beginPath();
      ctx.arc(b.x + cx, b.y + cy, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  //fin fonction pour dessiner les batonnets

  //celle ci rappellle la fonction mettreAjours() puis la fonction dessiner()
  //et se rappelle elle meme a avec requestAnimationFrame
  function boucle() {
    mettreAJour();
    dessiner();
    requestAnimationFrame(boucle); //c'est elle qui cree l'animation, environ 60 fois/min
  }
 
  //cette fontion permet d'adapter la taille du canvas a la fenetre, en tenant compte de la desitee d'ecran
  function redimensionner() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    largeur = window.innerWidth;
    hauteur = window.innerHeight;
    canvas.width = largeur * dpr;
    canvas.height = hauteur * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    batonnets = Array.from({ length: N_batonnets }, creerDesBatonnets);
    dessiner();
  }

  window.addEventListener('resize', redimensionner);
  window.addEventListener('pointermove', (e) => {
    souris.x = e.clientX;
    souris.y = e.clientY;
  });

  redimensionner();
  if (!reduit) requestAnimationFrame(boucle);
}
  //fin cette fontion permet de redimensionner les batonnets