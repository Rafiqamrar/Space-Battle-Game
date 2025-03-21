import {actor, position, message, world} from "./struct"
import {position_add} from "./pos_functions"
import {collide, } from "./moves"

function make_actor(p: position): actor
{
    let act: actor = {
        location: p,
        actions: {
        }
    }
    let move = (a:actor, dx: number): actor => make_actor(position_add_x(a.location, dx));
      act.actions.move = move;
    return act;
}

function update_actor_position(a: actor, p: position): actor
{
    let new_actor: actor = make_actor(p);
    new_actor.update = a.update;
    new_actor.send = a.send;
    return new_actor;
}