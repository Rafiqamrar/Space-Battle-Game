import { actor, position, message, world } from "./struct.js";
import { move, update_func, collide, send_func, pickup, position_add} from "./moves.js";


// Création d’un acteur générique
function make_actor(p: position, name: string, aff?: any): actor {
    const act: actor = {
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
    return act;
}

// Création d’un mur (acteur)
function generate_wall(p: position, aff?: any):actor {
    const wall: actor = {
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
    return wall;
}

// Crée un projectile 
export function make_projectile(pos: position, velocity: [number, number], name = "projectile", lifetime = 10, aff?: any): actor {
    const proj: actor = {
      name: `${name}`,
      location: pos,
      health: 1,
      mailbox: [],
      actions: { collide },
      clock: 0,
      history: {},
      send: send_func,
      update: update_func,
      affichage: aff
    };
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
    
  
    proj.actions.tick = tick;
  
    return proj;
  }

// Met à jour la position d’un acteur
function update_actor_position(a: actor, p: position): actor {
    const new_actor: actor = a;
    new_actor.location = p;
    return new_actor;
}

// Ajoute un acteur au monde
function add_actor(act:actor , wld:world)  {
    return wld.actors.push(act);
}

export { make_actor, update_actor_position, generate_wall };


