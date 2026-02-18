/**
 * Types partagés pour terminal ET React
 * Architecture fonctionnelle pure et immutable
 */

// Position dans l'espace du jeu
export type Position = {
  x: number;
  y: number;
};

// Message entre acteurs
export type Message = {
  key: string;
  params: number[];
};

// Acteur du jeu
export type Actor = {
  name: string;
  location: Position;
  health: number;
  clock: number;
  mailbox: Message[];
  history: { [key: number]: Message[] };
  actions: { [key: string]: (a: Actor, ...rest: any[]) => Actor };
  send: (target: Actor, message: Message) => void;
  update: (actor: Actor) => Actor;
  affichage?: any;
};

// État du monde
export type GameWorld = {
  actors: Actor[];
  tick: () => void;
  score?: number;
  level?: number;
  gameOver?: boolean;
  paused?: boolean;
  screenWidth?: number;
  screenHeight?: number;
};
