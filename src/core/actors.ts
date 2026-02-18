/**
 * Fonctions pures pour les acteurs
 * Amélioration et refactorisation des fichiers existants
 */

import { Actor, Message, Position } from './types';
import { addPosition } from './position';

/**
 * Crée un acteur générique
 */
export const createActor = (
  name: string,
  location: Position,
  health: number = 100,
  actions: { [key: string]: (a: Actor, ...rest: any[]) => Actor } = {}
): Actor => ({
  name,
  location,
  health,
  clock: 0,
  mailbox: [],
  history: {},
  actions: {
    move: (a: Actor, dx: number, dy: number) => ({
      ...a,
      location: addPosition(a.location, dx, dy),
    }),
    collide: (a: Actor, damage: number) => ({
      ...a,
      health: a.health - damage,
    }),
    ...actions,
  },
  send: (target: Actor, message: Message) => {
    target.mailbox.push(message);
  },
  update: (actor: Actor) => {
    const initial: Actor = {
      ...actor,
      mailbox: [],
      history: { ...actor.history, [actor.clock]: actor.mailbox },
      clock: actor.clock + 1,
    };

    const updated = actor.mailbox.reduce((acc, msg) => {
      const action = acc.actions[msg.key];
      return typeof action === 'function' ? action(acc, ...msg.params) : acc;
    }, initial);

    return typeof updated.actions.update === 'function'
      ? updated.actions.update(updated)
      : updated;
  },
});

/**
 * Crée un joueur
 */
export const createPlayer = (x: number, y: number): Actor =>
  createActor('PLAYER', { x, y }, 100);

/**
 * Crée un ennemi
 */
export const createEnemy = (x: number, y: number, name?: string): Actor =>
  createActor(name || 'enemy_' + Date.now(), { x, y }, 30);

/**
 * Crée un projectile avec une durée de vie
 */
export const createProjectile = (
  x: number,
  y: number,
  vx: number,
  vy: number,
  name: string = 'projectile',
  lifetime: number = 100
): Actor => {
  const velocityX = vx;
  const velocityY = vy;

  return createActor(
    name,
    { x, y },
    1,
    {
      tick: (a: Actor) => {
        const newClock = a.clock + 1;
        const newPos = addPosition(a.location, velocityX, velocityY);

        if (newClock > lifetime) {
          return { ...a, health: -1 };
        }

        return {
          ...a,
          location: newPos,
          clock: newClock,
        };
      },
    }
  );
};

/**
 * Crée un mur
 */
export const createWall = (x: number, y: number): Actor =>
  createActor('wall', { x, y }, 10000);

/**
 * Déplace un acteur
 */
export const moveActor = (actor: Actor, dx: number, dy: number): Actor => ({
  ...actor,
  location: addPosition(actor.location, dx, dy),
});

/**
 * Applique des dégâts à un acteur
 */
export const damageActor = (actor: Actor, damage: number): Actor => ({
  ...actor,
  health: Math.max(0, actor.health - damage),
});

/**
 * Soigne un acteur
 */
export const healActor = (actor: Actor, amount: number): Actor => ({
  ...actor,
  health: Math.min(100, actor.health + amount),
});

/**
 * Ajoute un message à la boîte aux lettres
 */
export const addMessage = (actor: Actor, message: Message): Actor => ({
  ...actor,
  mailbox: [...actor.mailbox, message],
});

/**
 * Vide la boîte aux lettres
 */
export const clearMailbox = (actor: Actor): Actor => ({
  ...actor,
  mailbox: [],
});

/**
 * Vérifie si un acteur est vivant
 */
export const isAlive = (actor: Actor): boolean => actor.health > 0;

/**
 * Incrémente l'horloge d'un acteur
 */
export const tickActor = (actor: Actor): Actor => ({
  ...actor,
  clock: actor.clock + 1,
});
