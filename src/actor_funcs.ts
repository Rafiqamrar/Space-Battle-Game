import {actor, position, message} from "./struct";
import {position_add} from "./pos_functions.js";
import {move, update_func, collide, send_func} from "./moves.js";
import { runtime_spawn } from "./runtime.js";

export function make_projectile(pos: position, velocity: [number, number], name = "projectile", lifetime = 10): actor {
    let proj: actor = {
        name: `🔫 ${name}`,
        location: pos,
        health: 1,
        mailbox: [],
        actions: {},
        send: () => {},
        update: () => proj,
    };


    const tick = (a: actor): actor => {
        const newPos = position_add(a.location, velocity[0], velocity[1]);
        return make_projectile(newPos, velocity, name);
    };

    proj.actions.tick = tick;

    proj.send = (target: actor, msg) => {
        target.mailbox.push(msg);
    };

    proj.update = (a) => {
        let updated = a;
        for (const msg of a.mailbox) {
            const action = a.actions[msg.key];
            if (action) {
                updated = action(updated, ...msg.params);
            }
        }
        updated.mailbox = [];
        return updated;
    };

    return proj;
}
////// make_projectile({x: 10, y: 5}, [1, 0], "bullet")
function make_actor(p: position, name: string): actor
{
    const tick = (a: actor, i: number): actor => {
        if (i < 1) {
        const bullet = make_projectile(position_add(a.location, 1, 0), [1, 0], name + "_shot");
        runtime_spawn(bullet);
        return a;
        }
        return a;
    };  //À chaque tick, l’acteur crée un projectile juste à côté de lui (à droite), qui avance automatiquement. Ce projectile est ajouté au monde(world) et sera visible au tick suivant.
    const act: actor = {
        name: `Actor ${name}`,
        location: p,
        mailbox: [],
        actions: {move, collide, tick},
        /*send: function (target: actor, msg: message) {
            if (this.actions[msg.key]) {
               this.actions[msg.key](this, ...msg.params);
            }
            },*/
        send: send_func,
        health: 100,
        update: update_func,
    };
    return act;
}
//function add_to_mailbox(a: actor, msg: message): actor;

function update_actor_position(a: actor, p: position): actor
{
    const new_actor: actor = a;
    new_actor.location = p;
    return new_actor;
}

function updateActor(actor: actor) {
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


