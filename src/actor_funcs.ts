import { actor, position, message, world } from "./struct.js";
import { move, update_func, collide, send_func, pickup } from "./moves.js";



function make_actor(p: position, name: string, aff?: any): actor {
    const act: actor = {
        name: `${name}`,
        location: p,
        mailbox: [],
        actions: { move, collide },
        clock: 0,
        history: {},
        send: send_func,
        health: 100,
        update: update_func,
        affichage: aff
    };
    return act;
}

function generate_wall(p: position, aff?: any):actor {
    const wall: actor = {
        name: "wall",
        location: p,
        mailbox: [],
        actions: {},
        clock: 0,
        history: {},
        send: send_func,
        health: 10000,
        update: update_func,
        affichage: aff
    };
    return wall;
}


function update_actor_position(a: actor, p: position): actor {
    const new_actor: actor = a;
    new_actor.location = p;
    return new_actor;
}

function add_actor(act:actor , wld:world)  {
    return wld.actors.push(act);
}

export { make_actor, update_actor_position, generate_wall };


