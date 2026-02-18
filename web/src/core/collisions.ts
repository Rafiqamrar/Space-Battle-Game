/**
 * Fonctions pures pour la détection et le traitement des collisions
 */

import { Actor, GameWorld } from './types';
import { distance } from './position';
import { damageActor, healActor } from './actors';

// Taille de collision par type d'acteur
const COLLISION_RADIUS: Record<string, number> = {
  player: 20,
  enemy: 25,
  projectile: 10,
  enemy_projectile: 8,
  wall: 30,
  bonus: 15,
};

// Vérifie si deux acteurs sont en collision
export const checkCollision = (a: Actor, b: Actor): boolean => {
  const radiusA = COLLISION_RADIUS[a.type] || 20;
  const radiusB = COLLISION_RADIUS[b.type] || 20;
  return distance(a.position, b.position) < radiusA + radiusB;
};

// Types de collisions possibles
type CollisionPair = readonly [Actor, Actor];

// Trouve toutes les paires d'acteurs en collision
export const findCollisions = (actors: readonly Actor[]): readonly CollisionPair[] => {
  const collisions: CollisionPair[] = [];
  
  for (let i = 0; i < actors.length; i++) {
    for (let j = i + 1; j < actors.length; j++) {
      const a = actors[i];
      const b = actors[j];
      if (a && b && checkCollision(a, b)) {
        collisions.push([a, b] as const);
      }
    }
  }
  
  return collisions;
};

// Détermine l'effet d'une collision entre deux acteurs
const resolveCollisionEffect = (
  actor: Actor,
  other: Actor
): Actor => {
  // Projectile du joueur touche un ennemi
  if (actor.type === 'projectile' && other.type === 'enemy') {
    return damageActor(actor, actor.health); // Détruit le projectile
  }
  
  // Projectile ennemi touche le joueur
  if (actor.type === 'player' && other.type === 'enemy_projectile') {
    return damageActor(actor, other.damage);
  }
  
  // Joueur touche un ennemi
  if (actor.type === 'player' && other.type === 'enemy') {
    return damageActor(actor, other.damage);
  }
  
  // Ennemi touché par projectile
  if (actor.type === 'enemy' && other.type === 'projectile') {
    return damageActor(actor, other.damage);
  }
  
  // Projectile ennemi touche le joueur
  if (actor.type === 'enemy_projectile' && other.type === 'player') {
    return damageActor(actor, actor.health); // Détruit le projectile
  }
  
  // Projectile touche un mur
  if (actor.type === 'projectile' && other.type === 'wall') {
    return damageActor(actor, actor.health);
  }
  
  // Projectile ennemi touche un mur
  if (actor.type === 'enemy_projectile' && other.type === 'wall') {
    return damageActor(actor, actor.health);
  }
  
  // Joueur ramasse un bonus
  if (actor.type === 'player' && other.type === 'bonus') {
    return healActor(actor, 30);
  }
  
  // Bonus ramassé
  if (actor.type === 'bonus' && other.type === 'player') {
    return damageActor(actor, actor.health);
  }
  
  return actor;
};

// Applique toutes les collisions au monde
export const processCollisions = (world: GameWorld): GameWorld => {
  const collisions = findCollisions(world.actors);
  
  if (collisions.length === 0) {
    return world;
  }
  
  // Créer une map des acteurs par ID pour mise à jour efficace
  const actorMap = new Map(world.actors.map(a => [a.id, a]));
  
  // Calculer les points marqués
  let scoreGained = 0;
  
  // Appliquer les effets de collision
  for (const [a, b] of collisions) {
    const currentA = actorMap.get(a.id);
    const currentB = actorMap.get(b.id);
    
    if (currentA && currentB) {
      const newA = resolveCollisionEffect(currentA, currentB);
      const newB = resolveCollisionEffect(currentB, currentA);
      
      // Compter les points si un ennemi est détruit
      if (currentB.type === 'enemy' && newB.health <= 0 && currentB.health > 0) {
        scoreGained += 100;
      }
      if (currentA.type === 'enemy' && newA.health <= 0 && currentA.health > 0) {
        scoreGained += 100;
      }
      
      actorMap.set(a.id, newA);
      actorMap.set(b.id, newB);
    }
  }
  
  const newActors = Array.from(actorMap.values());
  const newPlayer = newActors.find(a => a.type === 'player') || null;
  
  return {
    ...world,
    actors: newActors,
    player: newPlayer,
    score: world.score + scoreGained,
    gameOver: newPlayer ? newPlayer.health <= 0 : true,
  };
};
