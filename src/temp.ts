import {position, actor, world,message} from "./struct.js";
import {make_actor} from "./actor_funcs.js";
import {update_func} from "./moves.js";

function checkCollisions(world: world): void {
    for (let i = 0; i < world.actors.length; i++) {
        for (let j = i + 1; j < world.actors.length; j++) {
            //console.log(world.actors[i]);
            if (world.actors[i].location.x === world.actors[j].location.x && 
                world.actors[i].location.y === world.actors[j].location.y) {
        
                console.log(`${world.actors[i].name} collides with ${world.actors[j].name}`);

               /*const collisionMessage: message = { key: 'collide', params: [i, j] };
                world.actors[i].send(world.actors[j], collisionMessage);
                world.actors[j].send(world.actors[i], collisionMessage);*/
                world.actors[i].mailbox.push({ key: "collide", params: [] });
                world.actors[j].mailbox.push({ key: "collide", params: [] });

            }
        }
    }
}



/*const world: world = {
    actors: [],
    tick: () => {
        console.log('World tick simulated.');
        world.actors.forEach(actor => {
            const message = { key: "tick", params: [] }; 
           // actor.mailbox.push(message); 
        });
        checkCollisions(world);
    }
};

const pos3: position = {x: 5, y: 3};
const actor3: actor = make_actor(pos3, "adam");

const pos4: position = {x: 5, y: 3};
const actor4: actor = make_actor(pos4, "salah");

const pos5: position = {x: 25, y: 39};
const actor5: actor = make_actor(pos5, "rafiq");


actor4.send(actor3, { key: "move", params: [66, 79] });

world.actors.push(actor3, actor4, actor5);

for (let tick = 0; tick < 2; tick++) {
    world.tick(); 
    
}


function testCollisionsAndMovement() {
    const world: world = {
        actors: [],
        tick: () => {
            console.log('World tick simulated.');
            world.actors.forEach(actor => {
                const message = { key: "tick", params: [] };
            });
            checkCollisions(world);
        }
    };


    const actor1: actor = make_actor({ x: 6, y: 7 }, "Adam");
    const actor2: actor = make_actor({ x: 6, y: 7 }, "Salah"); 
    const actor3: actor = make_actor({ x: 1, y: 2 }, "Rafiq");
    const actor4: actor = make_actor({ x: 10, y: 20 }, "Me");
   // const actor4: actor = make_actor({ x: 10, y: 20 }, "Me");

    world.actors.push(actor1, actor2, actor3, actor4);

    console.log("Test de la fonction collides:");
    const collisionResult = collides(actor1, actor2);
    console.log(`Collision entre ${actor1.name} et ${actor2.name}: ${collisionResult}`);


    console.log("Test de la fonction moveActor:");
    const newPosition: position = { x: 10, y: 20 }; 
    const moved = moveActor(actor1, newPosition, world.actors);
    if (moved) {
        console.log(`${actor1.name} a été déplacé vers (${newPosition.x}, ${newPosition.y}).`);
    } else {
        console.log(`${actor1.name} n'a pas pu se déplacer vers (${newPosition.x}, ${newPosition.y}) à cause d'une collision.`);
    }

    console.log("Vérification des collisions après le mouvement:");
    checkCollisions(world);
}

testCollisionsAndMovement();*/

export {checkCollisions};