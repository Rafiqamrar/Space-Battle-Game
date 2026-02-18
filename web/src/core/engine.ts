/**
 * Moteur de jeu - Fonctions pures pour la logique du jeu
 */

import {
  GameWorld,
  GameConfig,
  Actor,
  Direction,
  PlayerAction,
} from './types';
import {
  createPlayer,
  createEnemy,
  createProjectile,
  createEnemyProjectile,
  createWall,
  createBonus,
  updateActorPosition,
  moveActor,
  tickActor,
  isAlive,
  isInBounds,
  clampActorPosition,
  setActorVelocity,
} from './actors';
import { createVelocity } from './position';
import { processCollisions } from './collisions';

// Configuration par défaut
export const DEFAULT_CONFIG: GameConfig = {
  screenWidth: 900,
  screenHeight: 600,
  playerSpeed: 8,
  projectileSpeed: 12,
  enemySpeed: 2,
  tickRate: 60,
};

// Crée un monde initial
export const createWorld = (config: GameConfig = DEFAULT_CONFIG): GameWorld => {
  const player = createPlayer(100, config.screenHeight / 2);
  
  return {
    actors: [player],
    player,
    tick: 0,
    score: 0,
    level: 1,
    gameOver: false,
    paused: false,
    screenWidth: config.screenWidth,
    screenHeight: config.screenHeight,
  };
};

// Génère des ennemis pour un niveau
export const spawnEnemies = (world: GameWorld, count: number): GameWorld => {
  const newEnemies = Array.from({ length: count }, () => {
    const x = world.screenWidth - 50 - Math.random() * 100;
    const y = 50 + Math.random() * (world.screenHeight - 100);
    return createEnemy(x, y);
  });
  
  return {
    ...world,
    actors: [...world.actors, ...newEnemies],
  };
};

// Génère des murs aléatoires
export const spawnWalls = (world: GameWorld, count: number): GameWorld => {
  const walls = Array.from({ length: count }, () => {
    const x = 200 + Math.random() * (world.screenWidth - 400);
    const y = 50 + Math.random() * (world.screenHeight - 100);
    return createWall(x, y);
  });
  
  return {
    ...world,
    actors: [...world.actors, ...walls],
  };
};

// Initialise un niveau
export const initLevel = (level: number, config: GameConfig = DEFAULT_CONFIG): GameWorld => {
  const baseWorld = createWorld(config);
  const enemyCount = 3 + level * 2;
  const wallCount = Math.min(level, 5);
  
  return spawnWalls(spawnEnemies(baseWorld, enemyCount), wallCount);
};

// Calcule la direction de déplacement
const directionToVelocity = (
  direction: Direction,
  speed: number
): { dx: number; dy: number } => {
  switch (direction) {
    case 'up': return { dx: 0, dy: -speed };
    case 'down': return { dx: 0, dy: speed };
    case 'left': return { dx: -speed, dy: 0 };
    case 'right': return { dx: speed, dy: 0 };
  }
};

// Applique une action du joueur
export const applyPlayerAction = (
  world: GameWorld,
  action: PlayerAction,
  config: GameConfig = DEFAULT_CONFIG
): GameWorld => {
  if (world.gameOver || !world.player) return world;
  
  switch (action.type) {
    case 'move': {
      const { dx, dy } = directionToVelocity(action.direction, config.playerSpeed);
      const movedPlayer = moveActor(world.player, dx, dy);
      const clampedPlayer = clampActorPosition(movedPlayer, world.screenWidth, world.screenHeight);
      
      return {
        ...world,
        player: clampedPlayer,
        actors: world.actors.map(a => 
          a.id === world.player!.id ? clampedPlayer : a
        ),
      };
    }
    
    case 'shoot': {
      const projectile = createProjectile(
        world.player.position.x + 30,
        world.player.position.y
      );
      
      return {
        ...world,
        actors: [...world.actors, projectile],
      };
    }
    
    case 'pause':
      return { ...world, paused: true };
    
    case 'resume':
      return { ...world, paused: false };
  }
};

// Met à jour le comportement des ennemis
const updateEnemyBehavior = (enemy: Actor, tick: number, _screenHeight: number): Actor => {
  // Mouvement sinusoïdal
  const amplitude = 2;
  const frequency = 0.05;
  const dy = Math.sin(tick * frequency + enemy.position.y * 0.1) * amplitude;
  
  // Nouvelle vélocité
  const newVelocity = createVelocity(-1.5, dy);
  
  return setActorVelocity(enemy, newVelocity);
};

// Fait tirer les ennemis
const enemyShoot = (world: GameWorld): GameWorld => {
  const enemies = world.actors.filter(a => a.type === 'enemy' && isAlive(a));
  
  // Chaque ennemi a une chance de tirer
  const newProjectiles = enemies
    .filter(() => Math.random() < 0.02) // 2% de chance par tick
    .map(e => createEnemyProjectile(e.position.x - 20, e.position.y));
  
  return {
    ...world,
    actors: [...world.actors, ...newProjectiles],
  };
};

// Spawn des bonus aléatoires
const spawnRandomBonus = (world: GameWorld): GameWorld => {
  if (Math.random() > 0.005) return world; // 0.5% de chance par tick
  
  const bonus = createBonus(
    world.screenWidth + 20,
    50 + Math.random() * (world.screenHeight - 100)
  );
  
  return {
    ...world,
    actors: [...world.actors, bonus],
  };
};

// Met à jour un acteur selon son type
const updateActor = (actor: Actor, tick: number, screenHeight: number): Actor => {
  let updated = tickActor(updateActorPosition(actor));
  
  if (actor.type === 'enemy') {
    updated = updateActorPosition(updateEnemyBehavior(updated, tick, screenHeight));
  }
  
  return updated;
};

// Tick principal du jeu
export const gameTick = (world: GameWorld): GameWorld => {
  if (world.paused || world.gameOver) return world;
  
  // 1. Met à jour tous les acteurs (sauf le joueur qui est contrôlé manuellement)
  let updatedActors = world.actors.map(actor =>
    actor.type === 'player' ? actor : updateActor(actor, world.tick, world.screenHeight)
  );
  
  // 2. Filtre les acteurs hors écran et morts
  updatedActors = updatedActors.filter(actor =>
    isAlive(actor) && isInBounds(actor, world.screenWidth, world.screenHeight)
  );
  
  // Met à jour le joueur dans la liste
  const player = updatedActors.find(a => a.type === 'player') || null;
  
  let newWorld: GameWorld = {
    ...world,
    actors: updatedActors,
    player,
    tick: world.tick + 1,
    gameOver: !player,
  };
  
  // 3. Traite les collisions
  newWorld = processCollisions(newWorld);
  
  // 4. Fait tirer les ennemis
  newWorld = enemyShoot(newWorld);
  
  // 5. Spawn des bonus
  newWorld = spawnRandomBonus(newWorld);
  
  // 6. Vérifie si niveau terminé
  const remainingEnemies = newWorld.actors.filter(a => a.type === 'enemy');
  if (remainingEnemies.length === 0 && !newWorld.gameOver) {
    // Passe au niveau suivant
    const nextLevel = newWorld.level + 1;
    const newEnemies = Array.from({ length: 3 + nextLevel * 2 }, () => {
      const x = newWorld.screenWidth - 50 - Math.random() * 100;
      const y = 50 + Math.random() * (newWorld.screenHeight - 100);
      return createEnemy(x, y);
    });
    
    newWorld = {
      ...newWorld,
      level: nextLevel,
      actors: [...newWorld.actors, ...newEnemies],
    };
  }
  
  return newWorld;
};
