import {actor, position, message, world} from "./struct"
import {position_add_x, position_add_y} from "./pos_functions"


function make_actor(p: position): actor
{
    let act: actor = {
        location: position,
        actions: {}
    }
    let move = (a:actor, dx: position): actor => make_actor(position_add_x(a.position, dx));
      act.actions.move = move;
    return actor;
}

function update_actor_position(a: actor, p: position): actor
{
    let new_actor: actor = make_actor(p);
    new_actor.update = a.update;
    new_actor.send = a.send;
    return new_actor;
}