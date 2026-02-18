/**
 * Fonctions pures pour créer et manipuler les acteurs
 */

import { Actor, ActorType, Position, Velocity, Message } from './types';
import { createPosition, createVelocity, applyVelocity, clampPosition } from './position';

// Génère un ID unique
const generateId = (): string => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Sprites ASCII art pour chaque type d'acteur
export const SPRITES: Record<ActorType, string> = {
  player: '🚀',
  enemy: '👾',
  projectile: '⚡',
  enemy_projectile: '🔴',
  wall: '🧱',
  bonus: '⭐',
};

// Crée un acteur générique
export const createActor = (
  type: ActorType,
  position: Position,
  velocity: Velocity = createVelocity(0, 0),
  health: number = 100,
  damage: number = 10
): Actor => ({
  id: generateId(),
  type,
  position,
  velocity,
  health,
  maxHealth: health,
  damage,
  clock: 0,
  mailbox: [],
  sprite: SPRITES[type],
});

// Crée le joueur
export const createPlayer = (x: number, y: number): Actor =>
  createActor('player', createPosition(x, y), createVelocity(0, 0), 100, 25);

// Crée un ennemi
export const createEnemy = (x: number, y: number): Actor =>
  createActor('enemy', createPosition(x, y), createVelocity(-1, 0), 30, 10);

// Crée un projectile du joueur
export const createProjectile = (x: number, y: number): Actor =>
  createActor('projectile', createPosition(x, y), createVelocity(8, 0), 1, 25);

// Crée un projectile ennemi
export const createEnemyProjectile = (x: number, y: number): Actor =>
  createActor('enemy_projectile', createPosition(x, y), createVelocity(-5, 0), 1, 15);

// Crée un mur
export const createWall = (x: number, y: number): Actor =>
  createActor('wall', createPosition(x, y), createVelocity(0, 0), 10000, 0);

// Crée un bonus
export const createBonus = (x: number, y: number): Actor =>
  createActor('bonus', createPosition(x, y), createVelocity(-2, 0), 1, -30);

// Met à jour la position d'un acteur
export const moveActor = (actor: Actor, dx: number, dy: number): Actor => ({
  ...actor,
  position: createPosition(actor.position.x + dx, actor.position.y + dy),
});

// Applique la vélocité à un acteur
export const updateActorPosition = (actor: Actor): Actor => ({
  ...actor,
  position: applyVelocity(actor.position, actor.velocity),
});

// Modifie la vélocité d'un acteur
export const setActorVelocity = (actor: Actor, velocity: Velocity): Actor => ({
  ...actor,
  velocity,
});

// Applique des dégâts à un acteur
export const damageActor = (actor: Actor, damage: number): Actor => ({
  ...actor,
  health: Math.max(0, actor.health - damage),
});

// Soigne un acteur
export const healActor = (actor: Actor, amount: number): Actor => ({
  ...actor,
  health: Math.min(actor.maxHealth, actor.health + amount),
});

// Incrémente l'horloge d'un acteur
export const tickActor = (actor: Actor): Actor => ({
  ...actor,
  clock: actor.clock + 1,
});

// Ajoute un message à la mailbox
export const sendMessage = (actor: Actor, message: Message): Actor => ({
  ...actor,
  mailbox: [...actor.mailbox, message],
});

// Vide la mailbox
export const clearMailbox = (actor: Actor): Actor => ({
  ...actor,
  mailbox: [],
});

// Vérifie si un acteur est vivant
export const isAlive = (actor: Actor): boolean => actor.health > 0;

// Vérifie si un acteur est dans les limites de l'écran
export const isInBounds = (
  actor: Actor,
  width: number,
  height: number,
  margin: number = 50
): boolean =>
  actor.position.x >= -margin &&
  actor.position.x <= width + margin &&
  actor.position.y >= -margin &&
  actor.position.y <= height + margin;

// Limite la position d'un acteur dans l'écran
export const clampActorPosition = (
  actor: Actor,
  width: number,
  height: number,
  padding: number = 20
): Actor => ({
  ...actor,
  position: clampPosition(actor.position, padding, width - padding, padding, height - padding),
});
