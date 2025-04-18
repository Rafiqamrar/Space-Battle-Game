import { actor, position, message } from "./struct.js";
import { position_add } from "./pos_functions.js";
import { move, update_func, collide, send_func, shoot, pickup, shoot2 } from "./moves.js";




////// make_projectile({x: 10, y: 5}, [1, 0], "bullet")
function make_actor(p: position, name: string, aff?: any): actor {
    //À chaque tick, l’acteur crée un projectile juste à côté de lui (à droite), qui avance automatiquement. Ce projectile est ajouté au monde(world) et sera visible au tick suivant.
    const act: actor = {
        name: `${name}`,
        location: p,
        mailbox: [],
        actions: { move, collide, shoot, shoot2 },
        /*send: function (target: actor, msg: message) {
            if (this.actions[msg.key]) {
               this.actions[msg.key](this, ...msg.params);
            }
            },*/
        clock: 0,
        history: {},
        send: send_func,
        health: 100,
        update: update_func,
        affichage: aff
    };
    return act;
}
//function add_to_mailbox(a: actor, msg: message): actor;

function generate_wall(p: position, aff?: any):actor {
    const wall: actor = {
        name: "wall",
        location: p,
        mailbox: [],
        actions: {},
        clock: 0,
        history: {},
        send: send_func,
        health: -1,
        update: update_func,
        affichage: aff
    };
    return wall;
}


function generate_enemy(p: position, aff?: any):actor {
    const enemy: actor = {
        name: "enemy",
        location: p,
        mailbox: [],
        actions: { shoot, collide },
        clock: 0,
        history: {},
        send: send_func,
        health: 10,
        update: update_func,
        affichage: aff
    };
    return enemy;
}


function update_actor_position(a: actor, p: position): actor {
    const new_actor: actor = a;
    new_actor.location = p;
    return new_actor;
}
/*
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
*/
function checkPickupConditions(a: actor): actor {
    if (a.location.x % 7 === 0 && a.location.y % 4 === 0) {
        return pickup(a, 30);
    }
    if (a.health <= 5) {
        return pickup(a, 10);
    }
    return a;
}




export { make_actor, update_actor_position, checkPickupConditions, generate_enemy };


