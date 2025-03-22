import {actor, position, message, world} from "./struct"
import {position_add} from "./pos_functions"
import {move} from "./moves"

function make_actor(p: position): actor
{
    let act: actor = {
        location: p,
        actions: {move},
        send: function (msg: message) {
            if (this.actions[msg.key]) {
               this.actions[msg.key](this, ...msg.params);
            }
        },
        mailbox: [],
        health: 100,
        update : (actor: actor): actor => {
            // Traiter tous les messages dans la boîte aux lettres de l'acteur
            const newActor = actor.mailbox.reduce((updatedActor, message) => {
              if (message.key in updatedActor.actions) {
                // Appliquer l'action correspondante si elle existe
                return updatedActor.actions[message.key](updatedActor, ...message.params);
              }
              return updatedActor; // Si aucune action ne correspond, retourner l'acteur inchangé
            }, actor);
          
            // Retourner un nouvel acteur avec la boîte aux lettres vide
            return { ...newActor, mailbox: [] };
          }
          
    }
    //let move = (a:actor, dx: number): actor => make_actor(position_add_x(a.location, dx));
     // act.actions.move = move;
    return act;
}

//function add_to_mailbox(a: actor, msg: message): actor;

function update_actor_position(a: actor, p: position): actor
{
    let new_actor: actor = make_actor(p);
    new_actor.update = a.update;
    new_actor.send = a.send;
    return new_actor;
}

