import { checkPickupConditions } from "./actor_funcs.js";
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
   newActor = checkPickupConditions(newActor);
   return newActor;
 }

 function send_func (act1: actor, msg: message): void {
   act1.mailbox.push(msg);
 }


function detect_collisions(actors: actor[]): string[] {
  const positions: { [key: string]: string } = {};
  // positions : associe une position "x,y" => au nom de l'acteur qui y est déjà

  const collided: Set<string> = new Set();
  // collided : contiendra les noms des acteurs en collision (sans doublons)

  actors.forEach(actor => {
	const key = `${actor.location.x},${actor.location.y}`;
	if(positions[key]){
  collided.add(actor.name);
  collided.add(positions[key]);
  } else {
      positions[key] = actor.name;
	}
  });
  
  return Array.from(collided); // on retourne la liste des acteurs en collision
}

export function make_projectile(pos: position, velocity: [number, number], name = "projectile", lifetime = 10): actor {
  const proj: actor = {
      name: `🔫 ${name}`,
      location: pos,
      health: 1,
      mailbox: [],
      actions: {},
      send: send_func,
      update: update_func,
  };

  const tick = (a: actor): actor => {
      const newPos = position_add(a.location, velocity[0], velocity[1]);
      return make_projectile(newPos, velocity, name);
  };

  proj.actions.tick = tick;

  return proj;
}

const shoot = (a: actor, vx: number, vy: number): actor => {
  const currentClock = a.clock ?? 0;
  console.log(currentClock % 5);
  if (currentClock % 5 === 0) {
    const bullet = make_projectile(position_add(a.location, 1, 0), [vx, vy], a.name + "_shot");
    runtime_spawn(bullet);
  }

  return a;
};

function pickup(a: actor, amount: number): actor {
  const newHealth = Math.min(200, a.health + amount); 
  return { ...a, health: newHealth };
}



export {move, collide, update_func, send_func, detect_collisions, shoot, pickup };


