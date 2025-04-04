import { world, actor, position } from "./struct.js";
import { make_actor } from "./actor_funcs.js";
import { position_add } from "./pos_functions.js";
import { displayActors } from "./display.js";
import { checkCollisions } from "./temp.js";

//C’est un **buffer temporaire** (file d’attente) dans lequel on stocke **les nouveaux acteurs** à ajouter **pendant** un `tick`.
const new_actors_buffer: actor[] = [];


//C’est une fonction que les acteurs peuvent appeler pour ajouter des acteurs dynamiquement dans le monde.
export function runtime_spawn(a: actor) {
    new_actors_buffer.push(a);
}


/*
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

                displayActors(world.actors);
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
*/

// //// fonction qui simule un tick pour le monde et mettre à jour l'état des acteurs.
function simulateTick(world: world) {
    world.actors.forEach(actor => {
        const message = { key: "shoot", params: [1, 0] };
        actor.mailbox.push(message);
    });
    const message2 = { key: "shoot", params: [-2, 0] }
    world.actors[2].send(world.actors[2], message2);
    world.tick();
    world.actors = world.actors.map(actor => actor.update(actor));
    world.actors.push(...new_actors_buffer);
    new_actors_buffer.length = 0;
    checkCollisions(world);
    world.actors = world.actors.filter(actor => actor.health > 0);
    world.actors = world.actors.map(actor => {
        let newAct = actor;
        newAct.clock = actor.clock + 1;
        return newAct;
    }
    );
    displayActors(world.actors);
}

/*
//////// fonction qui gère l'exécution du jeu sur un nombre donné de ticks.
function runtime(world: world, ticks: number) {
    for (let i = 0; i < ticks; i++) {
        console.log(`Tick ${i + 1}:`);
        simulateTick(world);
        console.log(world.actors);
        //world.actors[1].send(world.actors[0], { key: "move", params: [66, 79] });
        //world.actors[2].send(world.actors[0], { key: "collide", params: [20] });
        //actor5.send(actor4, { key: "move", params: [2, 3] }); 
    }
}
*/

function runtime(world :world , ticks : number){
    if (world.actors[0].clock >= ticks){
        return ; 
    }
    if (world.actors[0].clock === 2){
        world.actors[1].send(world.actors[0], { key: "move", params: [-2, -2] });
    }
    console.log(`Tick ${world.actors[0].clock + 1} :`);
    simulateTick(world);
    //console.log(world.actors);
    runtime(world , ticks) ; 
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
            actor.mailbox.push(message);
        });
        //world.actors[1].send(world.actors[1], { key: "move", params: [-1, -1] });
        console.log(world.actors[2]);
        world.actors = world.actors.map(actor => actor.update(actor));
    }
};



const pos3: position = { x: 7, y: 4 };
const actor3: actor = make_actor(pos3, "adam chle7");

const pos4: position = { x: 12, y: 11 };
const actor4: actor = make_actor(pos4, "salah");

const pos5: position = { x: 15, y: 4 };
const actor5: actor = make_actor(pos5, "rafiq");



world.actors.push(actor3, actor4, actor5);


runtime(world, 7);


//export {processMessages, simulateTick, runtime};
export { runtime };

