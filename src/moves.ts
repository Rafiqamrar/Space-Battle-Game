import { make_actor } from "./actor_funcs.js";
import { position_add } from "./pos_functions.js";
import {actor, message} from "./struct.js";

const move = (act: actor, dx: number, dy: number): actor => ({
   ...act,
   location: position_add(act.location, dx, dy)
});

const collide =(actor : actor, damage: number ) => {
   let newAct: actor = actor;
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

 function send_func (act1: actor, msg: message): actor {
   let newAct: actor = act1;
   newAct.mailbox.push(msg);
   return newAct;
}


export {move, collide, update_func, send_func};


