import * as termkit from 'terminal-kit';
const { terminal } = termkit; // Utilisation de 'terminal' directement
const ScreenBuffer = termkit.ScreenBuffer;

// Types pour représenter les acteurs et leurs propriétés
type Actor = {
  name: string;
  x: number;
  y: number;
};

type Viewport = termkit.ScreenBuffer;

// Configuration initiale
const actors: Actor[] = [
  { name: 'Actor 1', x: 5, y: 5 },
  { name: 'Actor 2', x: 10, y: 10 },
  { name: 'Actor 3', x: 15, y: 15 },
];

let viewport: Viewport;

// Initialisation du jeu
function init(callback: () => void): void {
  // Tentative de récupération des informations du terminal via les propriétés disponibles
  const width = terminal.width || 80; // Valeur par défaut de 80 si width est undefined
  const height = terminal.height || 24; // Valeur par défaut de 24 si height est undefined

  if (!width || !height) {
    console.error('Impossible de récupérer la taille du terminal.');
    process.exit(1);
  }

  viewport = new ScreenBuffer({
    dst: terminal,
    width: Math.min(width, 80),
    height: Math.min(height - 1, 24), // Valeur par défaut si term.height n'est pas valide
    y: 2,
  });

  terminal.moveTo.eraseLine.bgWhite.green(1, 1, 'Arrow keys to move | Q to quit\n');
  terminal.hideCursor();
  terminal.grabInput(true); // Passer true pour activer l'entrée

  terminal.on('key', handleInput);

  callback();
}

// Affichage des acteurs sur le terminal
function drawActors(): void {
  viewport.fill({ attr: { color: 'black', bgColor: 'black' } }); // Nettoyer l'écran sans 'transparencyChar'

  actors.forEach((actor) => {
    viewport.put(
      {
        x: actor.x,
        y: actor.y,
        attr: { color: 'yellow', bgColor: 'blue' },
        wrap: true, // 'wrap' devient un boolean
        dx: 0, // Déplacement horizontal (0 ici)
        dy: 0, // Déplacement vertical (0 ici)
      },
      actor.name[0] // Afficher la première lettre du nom
    );
  });

  viewport.draw({ delta: true });
}

// Gestion des entrées utilisateur
function handleInput(key: string): void {
  switch (key) {
    case 'UP':
      actors[0].y = Math.max(0, actors[0].y - 1); // Déplacer l'Actor 1 vers le haut
      break;
    case 'DOWN':
      actors[0].y = Math.min(viewport.height - 1, actors[0].y + 1); // Vers le bas
      break;
    case 'LEFT':
      actors[0].x = Math.max(0, actors[0].x - 1); // Vers la gauche
      break;
    case 'RIGHT':
      actors[0].x = Math.min(viewport.width - 1, actors[0].x + 1); // Vers la droite
      break;
    case 'q':
    case 'CTRL_C':
      terminate();
      break;
  }

  drawActors(); // Redessiner après chaque action
}

// Terminer proprement le programme
function terminate(): void {
  terminal.hideCursor(false);
  terminal.grabInput(false);

  setTimeout(() => {
    terminal.moveTo(1, terminal.height, '\n\n');
    process.exit();
  }, 100);
}

// Animation périodique
function animate(): void {
  // Déplacement aléatoire des autres acteurs
  for (let i = 1; i < actors.length; i++) {
    actors[i].x = Math.max(0, Math.min(viewport.width - 1, actors[i].x + (Math.random() > 0.5 ? 1 : -1)));
    actors[i].y = Math.max(0, Math.min(viewport.height - 1, actors[i].y + (Math.random() > 0.5 ? 1 : -1)));
  }

  drawActors(); // Mettre à jour les positions
  setTimeout(animate, 500); // Rafraîchir toutes les 500 ms
}

// Initialisation et démarrage
init(() => {
  drawActors();
  animate();
});
