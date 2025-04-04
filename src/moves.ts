import { make_actor } from "./actor_funcs.js";
import { position_add } from "./pos_functions.js";
import {actor, message} from "./struct.js";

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


function detect_collisions(actors: Actor[]): string[] {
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

export {move, collide, update_func, send_func, detect_collisions};


