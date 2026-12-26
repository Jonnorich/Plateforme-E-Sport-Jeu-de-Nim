# Plateforme-E-Sport-Jeu-de-Nim

Application web pair-à-pair de Jeu de Nim en temps réel dans le navigateur (salons, tournois, replays, statistiques), réalisée dans le cadre du cours **ISI3195 – Technologies et Programmation Web 1** (Niveau 3, ISI), Institut Saint Jean, Yaoundé.

## Technologies

- HTML5, CSS3, JavaScript natif en modules ES (sans framework)
- PeerJS pour la connexion pair-à-pair, basée sur WebRTC
- [Framework CSS et version, si utilisé]
- Vite comme outil de développement
- Node.js pour les scripts et les tests

## Installation

```bash
git clone git@github.com:Jonnorich/Plateforme-E-Sport-Jeu-de-Nim.git
cd Plateforme-E-Sport-Jeu-de-Nim
npm install
```

## Lancer le projet

```bash
npx vite 
```

puis ouvrir l'adresse affichée dans le terminal (par défaut `http://localhost:5173`).

## Lancer les tests

```bash
npm test
```

## Structure

Plateforme-E-Sport-Jeu-de-Nim/
├── assets/
│   ├── img/                      # logo Saint Jean Ingénieur
│   └── sounds/                   # son de coup, victoire, alerte, fin de temps
├── css/
│   ├── variables.css             # couleurs, dégradés, surcharge des variables --bs-*
│   ├── base.css                  # reset, typographie, styles globaux
│   ├── components.css            # boutons, cartes, modales, champs personnalisés
│   ├── lobby.css                 # écran salon (hôte / joueur / spectateur)
│   ├── game.css                  # plateau, bâtonnets, timer, joker
│   ├── tournament.css            # arbre des tournois
│   ├── stats.css                 # tableau de bord, graphiques
│   └── replay.css                # lecteur de replay (slides)
├── docs/
│   ├── cahier-des-charges.pdf
│   ├── cahier-d-analyse.pdf
│   ├── cahier-de-conception.pdf
│   └── presentation/             # présentation PowerPoint de soutenance
├── js/
│   ├── main.js                   # point d'entrée : import Bootstrap, lancement de l'app
│   ├── router.js                 # navigation entre vues (hash routing)
│   ├── core/                     # logique du jeu
│   │   ├── game.js               # état de la partie, tours, fin de partie
│   │   ├── rules.js              # règles du Nim, Mboutman / Donman, validation
│   │   ├── timer.js              # chrono 15 s configurable, expiration du tour
│   │   └── jokers.js             # joker : inversion du mode, une fois par partie
│   ├── features/                 # fonctionnalités annexes
│   │   ├── export.js             # export .json / .csv
│   │   ├── replay.js             # chargement et révision coup par coup
│   │   ├── stats.js              # taux de victoire, vitesse, courbe de score
│   │   └── tournament.js         # 4 / 8 / 16 joueurs, arbre, résultats
│   ├── network/                  # couche P2P (PeerJS)
│   │   ├── peer.js               # Peer ID, connexion WebRTC
│   │   ├── protocol.js           # format des messages échangés
│   │   ├── room.js               # création de salon, code, rôles joueur / spectateur
│   │   └── sync.js               # synchronisation d'état, déconnexion, pause 15 s
│   ├── ui/                       # rendu et interactions
│   │   ├── components/           # composants réutilisables (modale, toast, plateau…)
│   │   ├── views/                # écrans : accueil, salon, partie, tournoi, stats
│   │   ├──bootstrap-ui.js       # initialisation ,
|   |   └── fond.js              #rendu du background des batonnets
  des composants Bootstrap (toasts, modales)
│   └── utils/
│       ├── id.js                 # génération d'identifiants
│       ├── qr.js                 # QR code du code de salon
│       ├── sound.js              # lecture des sons
│       ├── storage.js            # sauvegarde locale (sessionStorage / localStorage)
│       └── fingerprint.js        # empreinte de sécurité par coup
├── tests/
│   ├── rules.test.js             #pour les regles de jeu
│   └── game.test.js              # tests de la partie et du timer
├── .gitignore                    # contient node_modules/ et dist/
├── index.html                    # page unique, liens CSS et Bootstrap
├── vite.config.js                # configuration de Vite
├── package.json                  # packatage, scripts, dépendances
├── package-lock.json             #  verrouillage des versions des dépendances
└── README.md                     # lancement, auteurs, structure

## Auteurs(NOM, Matricule, Classe/niveau,  Profil Github)

- MENGUE NGA MBIDA Alain Joseph, matricule 2627i917, INGE 3 ISI
GitHub : [github.com/Jonnorich](https://github.com/Jonnorich)

- NGUEUTCHOUA MANIASSON manuel aurel , matricule 2425i128, INGE 3 ISI GitHub : [github.com/ngueutchoua-manuel](https://github.com/ngueutchoua-manuel)

-MINN-TA'ANE MAINA Consty Dumas, matricule 2425I066, INGE 3 ISI Github : [https://github.com/constyminn-collab](https://github.com/constyminn-collab)

-

-

## Licence

Projet académique, Institut Saint Jean Ingénieur.
