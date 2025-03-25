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

                const collisionMessage: message = { key: 'collide', params: [i, j] };
                world.actors[i].send(world.actors[j], collisionMessage);
                world.actors[j].send(world.actors[i], collisionMessage);
               /* update_func(world.actors[i]);
                update_func(world.actors[j]);*/
            }
        }
    }
}

function collides(actorA: actor, actorB: actor): boolean {
    const dx = actorA.location.x - actorB.location.x;
    const dy = actorA.location.y - actorB.location.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return distance < 20; 
}

function moveActor(actor: actor, newPosition: position, actors: actor[]): boolean {
    const originalPosition = { ...actor.location };
    actor.location = newPosition;
    for (const other of actors) {
        if (other !== actor && collides(actor, other)) {
            actor.location = originalPosition;
            console.log(`${actor.name} ne peut pas se déplacer vers (${newPosition.x}, ${newPosition.y}) à cause de ${other.name}.`);
            return false; 
        }
    }

    console.log(`${actor.name} se déplace vers (${newPosition.x}, ${newPosition.y}).`);
    return true;
}


const world: world = {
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