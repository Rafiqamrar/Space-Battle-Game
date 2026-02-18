/**
 * Détection et traitement des collisions
 * Amélioration de temp.ts existant
 */

import { Actor, GameWorld } from './types';
import { distance } from './position';
import { damageActor } from './actors';

/**
 * Rayon de collision par type d'acteur
 */
const COLLISION_RADIUS: { [key: string]: number } = {
  'PLAYER': 20,
  'enemy': 25,
  'projectile': 10,
  'wall': 30,
  'bonus': 15,
};

/**
 * Vérifie si deux acteurs sont en collision
 */
export const checkCollision = (a: Actor, b: Actor): boolean => {
  const radiusA = COLLISION_RADIUS[a.name.split('_')[0]] || 20;
  const radiusB = COLLISION_RADIUS[b.name.split('_')[0]] || 20;
  return distance(a.location, b.location) < radiusA + radiusB;
};

/**
 * Détecte toutes les collisions dans le monde
 */
export const detectCollisions = (actors: Actor[]): string[] => {
  const collided = new Set<string>();

  for (let i = 0; i < actors.length; i++) {
    for (let j = i + 1; j < actors.length; j++) {
      if (checkCollision(actors[i], actors[j])) {
        collided.add(actors[i].name);
        collided.add(actors[j].name);
      }
    }
  }

  return Array.from(collided);
};

/**
 * Applique l'effet d'une collision
 */
const applyCollisionEffect = (actor: Actor, other: Actor): Actor => {
  // Projectile touche un ennemi
  if (actor.name.includes('projectile') && other.name.startsWith('enemy')) {
    return damageActor(actor, actor.health);
  }

  // Ennemi touché par projectile
  if (actor.name.startsWith('enemy') && other.name.includes('projectile')) {
    return damageActor(actor, 25); // 25 dégâts par projectile
  }

  // Joueur touche un ennemi
  if (actor.name === 'PLAYER' && other.name.startsWith('enemy')) {
    return damageActor(actor, 10);
  }

  // Ennemi touche le joueur
  if (actor.name.startsWith('enemy') && other.name === 'PLAYER') {
    return damageActor(actor, 5); // Dégâts réduits si l'ennemi frappe le joueur
  }

  // Projectile touche un mur
  if (actor.name.includes('projectile') && other.name === 'wall') {
    return damageActor(actor, actor.health);
  }

  // Mur absorbe l'impact
  if (actor.name === 'wall' && other.name.includes('projectile')) {
    // Le mur ne prend pas de dégâts
    return actor;
  }

  return actor;
};

/**
 * Traite toutes les collisions du monde
 */
export const processCollisions = (world: GameWorld): GameWorld => {
  const collisions = detectCollisions(world.actors);

  if (collisions.length === 0) {
    return world;
  }

  const actorMap = new Map(world.actors.map((a) => [a.name, a]));

  // Appliquer les effets de collision
  for (const collidedName of collisions) {
    const actor = actorMap.get(collidedName);
    if (!actor) continue;

    // Trouver les acteurs en collision avec celui-ci
    for (const other of world.actors) {
      if (other.name !== actor.name && checkCollision(actor, other)) {
        const updated = applyCollisionEffect(actor, other);
        const otherUpdated = applyCollisionEffect(other, actor);

        actorMap.set(actor.name, updated);
        actorMap.set(other.name, otherUpdated);
      }
    }
  }

  return {
    ...world,
    actors: Array.from(actorMap.values()),
  };
};
