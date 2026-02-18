/**
 * Fonctions pures pour manipulation de positions et déplacements
 * Réutilise et améliore la logique existante
 */

import { Position } from './types';

/**
 * Crée une position immutable
 */
export const createPosition = (x: number, y: number): Position => ({ x, y });

/**
 * Ajoute un déplacement à une position
 */
export const addPosition = (pos: Position, dx: number, dy: number): Position =>
  createPosition(pos.x + dx, pos.y + dy);

/**
 * Calcule la distance euclidienne entre deux positions
 */
export const distance = (a: Position, b: Position): number =>
  Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);

/**
 * Vérifie si deux positions sont proches (collision)
 */
export const isClose = (a: Position, b: Position, threshold: number = 15): boolean =>
  distance(a, b) < threshold;

/**
 * Limite une position dans des bornes
 */
export const clampPosition = (
  pos: Position,
  minX: number,
  maxX: number,
  minY: number,
  maxY: number
): Position =>
  createPosition(
    Math.max(minX, Math.min(maxX, pos.x)),
    Math.max(minY, Math.min(maxY, pos.y))
  );
