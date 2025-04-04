import { make_actor } from "./actor_funcs.js";
import { position_add } from "./pos_functions.js";
import {actor, message , position} from "./struct.js";
import { runtime_spawn } from "./runtime.js";


const move = (act: actor, dx: number, dy: number): actor => ({
   ...act,
   location: position_add(act.location, dx, dy)
});

const collide =(actor : actor, damage: number ) => {
   const newAct: actor = actor;
   newAct.health -= damage;
   if (newAct.health <= 0) {
     console.log("Actor has died.");
   }
   return newAct;
};

function update_func (act : actor): actor {
   let newActor: actor = { ... act, mailbox: [] };
   // Process all messages in the mailbox
   act.mailbox.forEach(msg => {
      if(msg.key in act.actions){
          newActor = act.actions[msg.key](newActor, ...msg.params);
      }
     });
   return newActor;
 }

 function send_func (act1: actor, msg: message): void {
   act1.mailbox.push(msg);
 }


function detect_collisions(actors: actor[]): string[] {
  const positions: Record<string, string> = {};
  // positions : associe une position "x,y" => au nom de l'acteur qui y est déjà

  const collided: Set<string> = new Set();
  // collided : contiendra les noms des acteurs en collision (sans doublons)

  actors.forEach(actor => {
	const key = `${actor.location.x},${actor.location.y}`;
	if (positions[key]) {
	    collided.add(actor.name);
	    collided.add(positions[key]);
	} else {
	    positions[key] = actor.name;
	}
  });
  
  return Array.from(collided); // on retourne la liste des acteurs en collision
}

export function make_projectile(pos: position, velocity: [number, number], name = "projectile", lifetime = 10): actor {
  let proj: actor = {
      name: `🔫 ${name}`,
      location: pos,
      health: 1,
      mailbox: [],
      actions: {},
      send: () => {},
      update: () => proj,
  };


  const tick = (a: actor): actor => {
      const newPos = position_add(a.location, velocity[0], velocity[1]);
      return make_projectile(newPos, velocity, name);
  };

  proj.actions.tick = tick;

  proj.send = (target: actor, msg) => {
      target.mailbox.push(msg);
  };

  proj.update = (a) => {
      let updated = a;
      for (const msg of a.mailbox) {
          const action = a.actions[msg.key];
          if (action) {
              updated = action(updated, ...msg.params);
          }
      }
      updated.mailbox = [];
      return updated;
  };

  return proj;
}

const shoot  = (a: actor ): actor => {
 
  const bullet = make_projectile(position_add(a.location, 1, 0), [1, 0], a.name + "_shot");
  runtime_spawn(bullet);
  return a;
};


export {move, collide, update_func, send_func, detect_collisions, shoot  };


