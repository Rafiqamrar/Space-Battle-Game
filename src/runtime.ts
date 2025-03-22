

import {actor, message, World, position, GameActor, world} from "./struct.js"


function add_actor(actor: GameActor, world: World) {
    return world.actors.push(actor);
}

function simulateTick(world: world): void {
    console.log('Simulating tick...');
    world.tick();
}

function runtime(): void {
    let world1 = new World();
    let actor1 = new GameActor('Actor1');
    let actor2 = new GameActor('Actor 2');
    add_actor(actor1, world1);
    add_actor(actor2, world1);
    setTimeout(simulateTick, 1000, world1); 
}

runtime();
