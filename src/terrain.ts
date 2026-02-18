import { actor, position, world } from "./struct.js";
import { generate_wall, make_actor } from "./actor_funcs.js";
import { position_add } from "./moves.js";


/**
 * Génère un mur horizontal composé de plusieurs acteurs "wall".
 * 
 * @param xStart Coordonnée X de départ du mur.
 * @param y Coordonnée Y du mur.
 * @param length Longueur du mur (nombre d'éléments).
 * @returns Un tableau d'acteurs représentant le mur.
 */
export function generateWall(xStart: number, y: number, length: number): actor[] {
  return Array.from({ length }, (_, i) => ({
    name: `wall_${xStart + i}_${y}`,
    location: { x: xStart + i, y },
    health: 999,
    mailbox: [],
    actions: {},
    send: () => {},
    update: a => a,
    clock: 0,
    history: [],
    affichage: undefined
  }));
}

/**
 * Génère un ensemble d'acteurs ennemis espacés horizontalement.
 * 
 * @param startX Coordonnée X de départ du premier ennemi.
 * @param count Nombre total d'ennemis à générer.
 * @returns Un tableau d'acteurs ennemis.
 */
export function generateEnemies(startX: number, count: number): actor[] {
  return Array.from({ length: count }, (_, i) =>
    make_actor({ x: startX + i * 5, y: 5 + i }, `enemy${i}`)
  );
}

/**
 * Génère une liste fixe de bonus de santé à des positions prédéfinies.
 * 
 * @returns Un tableau d'acteurs "pickup".
 */
export function generateHealthPickups(): actor[] {
  const positions: position[] = [
    { x: 15, y: 4 },
    { x: 25, y: 10 },
    { x: 40, y: 20 },
  ];

  return positions.map(pos => ({
    name: "pickup",
    location: pos,
    mailbox: [],
    actions: {
      collide: (a: actor) => ({ ...a, health: a.health + 10 }),
    },
    send: () => {},
    health: -1,
    update: a => a,
    clock: 0,
    history: [],
    affichage: null
  }));
}

/**
 * Génère un niveau complet comprenant murs, ennemis et bonus.
 * 
 * @returns Un tableau d'acteurs représentant tous les éléments du niveau.
 */
export function generateLevel(): actor[] {
  return [
    ...generateWall(10, 3, 10),
    ...generateWall(10, 15, 20),
    ...generateEnemies(7, 3),
    ...generateEnemies(12, 2),
    ...generateHealthPickups()
  ];
}
