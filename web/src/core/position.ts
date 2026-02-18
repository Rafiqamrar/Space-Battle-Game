/**
 * Fonctions pures pour manipuler les positions
 */

import { Position, Velocity } from './types';

// Crée une position
export const createPosition = (x: number, y: number): Position => ({ x, y });

// Ajoute un déplacement à une position
export const addPosition = (pos: Position, dx: number, dy: number): Position =>
  createPosition(pos.x + dx, pos.y + dy);

// Applique une vélocité à une position
export const applyVelocity = (pos: Position, vel: Velocity): Position =>
  addPosition(pos, vel.dx, vel.dy);

// Crée une vélocité
export const createVelocity = (dx: number, dy: number): Velocity => ({ dx, dy });

// Calcule la distance entre deux positions
export const distance = (a: Position, b: Position): number =>
  Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);

// Calcule la distance Manhattan
export const manhattanDistance = (a: Position, b: Position): number =>
  Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

// Vérifie si deux positions sont proches (pour collision)
export const isNear = (a: Position, b: Position, threshold: number): boolean =>
  distance(a, b) < threshold;

// Limite une position dans des bornes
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

// Wrap une position (pour les bords de l'écran)
export const wrapPosition = (
  pos: Position,
  width: number,
  height: number
): Position =>
  createPosition(
    ((pos.x % width) + width) % width,
    ((pos.y % height) + height) % height
  );
