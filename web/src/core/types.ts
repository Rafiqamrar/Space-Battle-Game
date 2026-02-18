/**
 * Types du jeu - Architecture purement fonctionnelle
 * Tous les types sont immutables et les fonctions sont pures
 */

// Position dans l'espace de jeu
export type Position = Readonly<{
  x: number;
  y: number;
}>;

// Vélocité d'un acteur
export type Velocity = Readonly<{
  dx: number;
  dy: number;
}>;

// Message envoyé entre acteurs
export type Message = Readonly<{
  type: string;
  payload: readonly number[];
}>;

// Types d'acteurs disponibles
export type ActorType = 'player' | 'enemy' | 'projectile' | 'wall' | 'bonus' | 'enemy_projectile';

// Définition d'un acteur
export type Actor = Readonly<{
  id: string;
  type: ActorType;
  position: Position;
  velocity: Velocity;
  health: number;
  maxHealth: number;
  damage: number;
  clock: number;
  mailbox: readonly Message[];
  sprite: string;
}>;

// État du monde de jeu
export type GameWorld = Readonly<{
  actors: readonly Actor[];
  player: Actor | null;
  tick: number;
  score: number;
  level: number;
  gameOver: boolean;
  paused: boolean;
  screenWidth: number;
  screenHeight: number;
}>;

// Configuration du jeu
export type GameConfig = Readonly<{
  screenWidth: number;
  screenHeight: number;
  playerSpeed: number;
  projectileSpeed: number;
  enemySpeed: number;
  tickRate: number;
}>;

// Direction de déplacement
export type Direction = 'up' | 'down' | 'left' | 'right';

// Actions du joueur
export type PlayerAction =
  | { type: 'move'; direction: Direction }
  | { type: 'shoot' }
  | { type: 'pause' }
  | { type: 'resume' };
