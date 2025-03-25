import {actor, position, message,world, World, GameActor} from "./struct";
import {position_add} from "./pos_functions";
import {move} from "./moves.js";

function make_actor(p: position): actor
{
    const act: actor = {
        name: `Actor ${Math.floor(Math.random()*2)}`,
        location: p,
	    mailbox: [],
        actions: {move},
        /*send: function (target: actor, msg: message) {
            if (this.actions[msg.key]) {
               this.actions[msg.key](this, ...msg.params);
            }
            },*/
	    send: function (act1: actor, msg: message):void {
            act1.mailbox.push(msg);
        },
        health: 100,
        update: function (act: actor): actor {
            let newActor: actor = { ... act, mailbox: [] };
	        act.mailbox.forEach(msg => {
		    if(msg.key in act.actions){
		        newActor = act.actions[msg.key](newActor, ...msg.params);
		    }
	    });
	    return newActor;
        }
    }
    return act;
}
//function add_to_mailbox(a: actor, msg: message): actor;

function update_actor_position(a: actor, p: position): actor
{
    const new_actor: actor = make_actor(p);
    new_actor.update = a.update;
    new_actor.send = a.send;
    return new_actor;
}

function updateActor(actor: GameActor) {
 /////On doit ajouter la logique de l'update
  if (actor.health > 0) {
      console.log(`${actor.name} is alive and ready for updates.`);
      const updatedActor = actor.update(actor); 
      console.log(`${actor.name} has been updated.`);
      Object.assign(actor, updatedActor);
  } else {
      console.log(`${actor.name} cannot be updated because they are dead.`);

  }
}



export {make_actor, update_actor_position, updateActor};
