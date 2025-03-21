

import {actor, message, World, position} from "./struct"


class GameActor implements actor {
    location: position;
    actions: { [key: string]: (a: actor, ...rest: any) => actor; } = {};
    
    constructor(name: string) {
        this.location = { x: 0, y: 0 }; 
    }

    send(message: message) {
        console.log(`Message sent: ${message.key}`);
    }

    update(actor: actor): actor {
        return actor; 
    }
}

function add_actor(actor: actor, world: World) {
    return world.actors.push(actor);
}

function simulateTick(world: World): void {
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
