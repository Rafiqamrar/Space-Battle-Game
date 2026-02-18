import { actor, position, message, world } from "./struct.js";
import { move, update_func, collide, send_func, pickup, position_add } from "./moves.js";

/**
 * Crée un acteur générique avec ses comportements par défaut.
 * @param p Position initiale de l'acteur.
 * @param name Nom de l'acteur.
 * @param aff Optionnel : information d'affichage.
 * @returns Un nouvel acteur prêt à être ajouté au monde.
 */
function make_actor(p: position, name: string, aff?: any): actor {
  return {
    name: `${name}`,
    location: p,
    mailbox: [],
    actions: { move, collide },
    clock: 0,
    history: {},
    send: send_func,
    health: 100,
    update: update_func,
    affichage: aff
  };
}

/**
 * Crée un mur (acteur statique).
 * @param p Position du mur.
 * @param aff Optionnel : information d'affichage.
 * @returns Un acteur représentant un mur.
 */
function generate_wall(p: position, aff?: any): actor {
  return {
    name: "wall",
    location: p,
    mailbox: [],
    actions: {},
    clock: 0,
    history: {},
    send: send_func,
    health: 10000,
    update: update_func,
    affichage: aff
  };
}

/**
 * Crée un projectile avec une durée de vie et une vitesse.
 * @param pos Position initiale.
 * @param velocity Vitesse sous forme [dx, dy].
 * @param name Nom du projectile (par défaut "projectile").
 * @param lifetime Durée de vie avant disparition (par défaut 10).
 * @param aff Optionnel : information d'affichage.
 * @returns Un nouvel acteur projectile.
 */
export function make_projectile(pos: position, velocity: [number, number], name = "projectile", lifetime = 10, aff?: any): actor {
  const tick = (a: actor): actor => {
    const newClock = a.clock + 1;
    const newPos = position_add(a.location, velocity[0], velocity[1]);

    if (newClock > lifetime || newPos.x < 0 || newPos.y < 0) {
      return { ...a, health: -1 };
    }

    return {
      ...a,
      location: newPos,
      clock: newClock
    };
  };

  return {
    name: `${name}`,
    location: pos,
    health: 1,
    mailbox: [],
    actions: { collide, tick },
    clock: 0,
    history: {},
    send: send_func,
    update: update_func,
    affichage: aff
  };
}

/**
 * Retourne un nouvel acteur avec une position mise à jour.
 * @param a L'acteur à mettre à jour.
 * @param p La nouvelle position.
 * @returns Une copie de l'acteur avec position modifiée.
 */
function update_actor_position(a: actor, p: position): actor {
  return {
    ...a,
    location: p
  };
}

/**
 * Ajoute un acteur au monde de manière immuable.
 * @param act Acteur à ajouter.
 * @param wld Monde cible.
 * @returns Un nouveau monde avec l'acteur ajouté.
 */
function add_actor(act: actor, wld: world): world {
  return {
    ...wld,
    actors: [...wld.actors, act]
  };
}

export { make_actor, update_actor_position, generate_wall, add_actor };
