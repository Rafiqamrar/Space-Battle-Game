import { actor, position, message } from "./struct.js";
// import { position_add } from "./pos_functions.js";
import { move, update_func, collide, send_func, pickup } from "./moves.js";




////// make_projectile({x: 10, y: 5}, [1, 0], "bullet")
function make_actor(p: position, name: string, aff?: any): actor {
    //À chaque tick, l’acteur crée un projectile juste à côté de lui (à droite), qui avance automatiquement. Ce projectile est ajouté au monde(world) et sera visible au tick suivant.
    const act: actor = {
        name: `${name}`,
        location: p,
        mailbox: [],
        actions: { move, collide },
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
        actions: { collide },
        clock: 0,
        history: {},
        send: send_func,
        health: 10,
        update: update_func,
        affichage: aff
    };
    return enemy;
}

function generateBonus(x: number, y: number): actor {
	return {
		name: "❤️ bonus",
		location: { x, y },
		health: 1,
		mailbox: [],
		actions: {
			collide: (a: actor) => ({ ...a, health: a.health + 10 })
		},
		send: () => {},
		update: (a: actor) => a,
		clock: 0,
		history: [],
		affichage: null
	};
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




export { make_actor, update_actor_position, generate_enemy , generate_wall, generateBonus};


