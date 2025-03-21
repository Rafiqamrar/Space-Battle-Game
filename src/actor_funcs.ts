import {actor, position, message, world} from "./struct"
import {position_add} from "./pos_functions"
import {move} from "./moves"

function make_actor(p: position): actor
{
    let act: actor = {
        location: p,
        actions: {move},
        send: function (message: message) {
            if (this.actions[message.key]) {
               this.actions[message.key](this, ...message.params);
            }
        },
        update: (act: actor) => { return act}
    }
    //let move = (a:actor, dx: number): actor => make_actor(position_add_x(a.location, dx));
     // act.actions.move = move;
    return act;
}

function update_actor_position(a: actor, p: position): actor
{
    let new_actor: actor = make_actor(p);
    new_actor.update = a.update;
    new_actor.send = a.send;
    return new_actor;
}