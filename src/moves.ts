import {actor} from "./struct.js";

const move = (act: actor, dx: number, dy: number): actor => ({
   ...act,
   location: { x: act.location.x + dx, y: act.location.y + dy }
});

move: (actor :actor , dx :number , dy: number ) => {
   actor.location.x += dx;
   actor.location.y += dy;
   return actor;
};

const takeDamage =(actor : actor, damage: number ) => {
   actor.health -= damage;
   if (actor.health <= 0) {
     console.log("Actor has died.");
   }
   return actor;
};


const attack= (actor1: actor , actor2 : actor) => {
   const damage = 10; // Example fixed damage
   actor2 = takeDamage(actor2, damage);
   return actor2;
};


function update (actor : actor): actor {
   // Process all messages in the mailbox
   actor.mailbox.forEach(message => {
     const action = actor.actions[message.key];
     if (action) {
       actor = action(actor, ...message.params);
     }
   });
 
   // Empty the mailbox after processing messages
   actor.mailbox = [];
   return actor;
 }
 



export {move};


