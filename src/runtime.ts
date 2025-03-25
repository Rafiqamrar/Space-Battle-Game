

import {world, actor, position} from "./struct.js";
import {make_actor, updateActor} from "./actor_funcs.js";
import {position_add} from "./pos_functions.js";



//////// fonction qui traite les messages reçus par un acteur.
function processMessages(actor: actor) {
    while (actor.mailbox.length > 0) {
        const message = actor.mailbox.shift(); 
        if (!message) {
            console.error(`Error: Received an undefined message for ${actor.name}.`);
            continue;
        }
        console.log(`Processing message for ${actor.name}: ${message.key}`);

        switch (message.key) {
            case "move":
                const [dx, dy] = message.params;
                actor.location = position_add(actor.location, dx, dy);
                console.log(`${actor.name} moved to (${actor.location.x}, ${actor.location.y})`);
                break;

            case "collide":
                actor.health -= 10; 
                console.log(`${actor.name} collided and now has ${actor.health} health.`);
                break;

            case "tick":
                console.log(`${actor.name} processing tick operations.`);
                // Ici, ba9i khasna nchofo les opérations automatiques à la fin d'un intervalle de temps lli ghadi ydir chaque acteur
                if (actor.health <= 0) {
                    console.log(`${actor.name} has died.`);
                }
                break;

            default:
                console.log(`Unknown message type: ${message.key}`);
                break;
        }
    }
}

//// fonction qui simule un tick pour le monde et mettre à jour l'état des acteurs.
function simulateTick(world: world) {
    world.tick();
    world.actors = world.actors.map(actor => actor.update(actor));
}

//////// fonction qui gère l'exécution du jeu sur un nombre donné de ticks.
function runtime(world: world, ticks: number) {
    for (let i = 0; i < ticks; i++) {
        console.log(`Tick ${i + 1}:`);
        simulateTick(world);
        console.log(world.actors);
        console.log(world.actors[0]);
        actor5.send(actor4, { key: "move", params: [2, 3] }); 
    }
}


/*function runtime(world: World, ticks: number): void {
    Array.from({ length: ticks }).forEach((_, i) => {
        console.log(`Tick ${i + 1}:`);
        simulateTick(world);
        console.log(world.actors);
        console.log(world.actors[0]);
        actor5.send(actor4, { key: "move", params: [2, 3] });
    });
}
*/
/*const world = new World();
const actor1 = new GameActor("Actor 1", 1, 2, 100);
const actor2 = new GameActor("Actor 2", 3, 4, 80);

world.addActor(actor1);
world.addActor(actor2);
actor1.send(actor2, { key: "move", params: [2, 3] }); 
actor2.send(actor1, { key: "collide", params: [] }); 
actor1.send(actor2, { key: "tick", params: [] });    
actor2.send(actor1, { key: "unknown", params: [] });

runtime(world, 2);*/

const world: world = {
    actors: [],
    tick: () => {
        console.log('World tick simulated.');
        world.actors.forEach(actor => {
            const message = { key: "tick", params: [] }; 
           // actor.mailbox.push(message); 
        });
    }
};

const actor1: actor = {
    name: "Actor 1",
    location: { x: 1, y: 2 },
    send: (target, message) => {
        target.mailbox.push(message); 
        console.log(`Message sent from ${actor1.name} to ${target.name}: ${message.key}`);
    },
    actions: {},
    mailbox: [],
    health: 100,
    update: (actor) => {
        processMessages(actor); 
        return actor; 
    }
};

const actor2: actor = {
    name: "Actor 2",
    location: { x: 3, y: 4 },
    send: (target, message) => {
        target.mailbox.push(message);
        console.log(`Message sent from ${actor2.name} to ${target.name}: ${message.key}`);
    },
    actions: {},
    mailbox: [],
    health: 80,
    update: (actor) => {
        processMessages(actor);
        actor.mailbox = [];
        return actor;
    }
};
const pos3: position = {x: 5, y: 3};
const actor3: actor = make_actor(pos3, "adam");

const pos4: position = {x: 12, y: 11};
const actor4: actor = make_actor(pos4, "salah");

const pos5: position = {x: 25, y: 39};
const actor5: actor = make_actor(pos5, "rafiq");


actor4.send(actor3, { key: "move", params: [66, 79] });

//world.actors.push(actor1, actor2, actor3);
world.actors.push(actor3, actor4, actor5);
//actor5.send(actor4, { key: "move", params: [2, 3] }); 
//actor2.send(actor1, { key: "collide", params: [] });

runtime(world, 2);


export {processMessages, simulateTick, runtime};

