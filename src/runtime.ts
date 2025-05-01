import { world, actor, position } from "./struct.js";
import { make_actor, generate_wall, generateBonus} from "./actor_funcs.js";
import { position_add, make_projectile} from "./moves.js";
import { displayGame } from "./display.js";
import { checkCollisions } from "./temp.js";
import { generateEnemy } from "./new_spaceship.js";
import {  generateWall } from "./terrain.js";


//C’est un **buffer temporaire** (file d’attente) dans lequel on stocke **les nouveaux acteurs** à ajouter **pendant** un `tick`.
const new_actors_buffer: actor[] = [];


//C’est une fonction que les acteurs peuvent appeler pour ajouter des acteurs dynamiquement dans le monde.
export function runtime_spawn(a: actor) {
    new_actors_buffer.push(a);
}


const shoot = (a: actor, vx: number, vy: number): actor => {
    const currentClock = a.clock ?? 0;
    console.log(currentClock % 5);
    if (currentClock % 5 === 0) {
      const bullet = make_projectile(position_add(a.location, 1, 0), [vx, vy], a.name + "_shot");
      runtime_spawn(bullet);
    }
  
    return a;
  };

// //// fonction qui simule un tick pour le monde et mettre à jour l'état des acteurs.
function simulateTick(world: world) {
    world.actors.forEach(actor => {
        const message = { key: "shoot", params: [1, 0] };
        actor.mailbox.push(message);
    });
    const message2 = { key: "shoot", params: [-2, 0] };
    world.actors[2].send(world.actors[2], message2);
    world.tick();
    world.actors = world.actors.map(actor => actor.update(actor));
    world.actors.push(...new_actors_buffer);
    new_actors_buffer.length = 0;
    checkCollisions(world);
    world.actors = world.actors.filter(actor => actor.health > 0);
    world.actors = world.actors.map(actor => {
        const newAct = actor;
        newAct.clock = (actor.clock ?? 0) + 1;
        return newAct;
    }
    );
    const p: position = {
        x: Math.floor(Math.random() * 20),
        y: Math.floor(Math.random() * 20)
    };


   /* const enemy = generate_enemy(p);
    const message1 = { key: "move", params: [-1, Math.floor(Math.random() * 40) - 20] };
    enemy.mailbox.push(message1);
    world.actors.push(enemy);*/

    //displayGame(world.actors);
}


function runtime(world: world, ticks: number) {
    const actor0 = world.actors[0];
    const actor1 = world.actors[1];
    if (!actor0 || !actor1 || actor0.clock === undefined) {
        console.warn("Acteurs non initialisés correctement !");
        return;
    }
    if (actor0.clock >= ticks) {
        return;
    }
    if (actor0.clock === 2) {
        actor1.send(actor0, { key: "move", params: [-2, -2] });
    }
    console.log(`Tick ${actor0.clock + 1} :`);
    simulateTick(world);
    runtime(world, ticks);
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

function initRuntime(): world {
    const world: world = {
        actors: [],
        tick: () => {
            console.log('World tick simulated.');
            world.actors.forEach(actor => {
                const message = { key: "tick", params: [] };
                actor.mailbox.push(message);
            });
            world.actors = world.actors.map(actor => actor.update(actor));
        }
    };

   /* const pos3: position = { x: 1, y: 11 };
    const actor3: actor = make_actor(pos3, "adam chle7");

    const pos4: position = { x: 120, y: 11 };
    const actor4: actor = make_actor(pos4, "salah");

    const pos5: position = { x: 150, y: 11 };
    const actor5: actor = make_actor(pos5, "rafiq");*/

    
    //world.actors.push(actor3);
   /* for (let x = 0; x < 100; x++) {
        world.actors.push(generate_wall({ x, y: 0 }));         
        world.actors.push(generate_wall({ x, y: 22 }));        
    }


    const bottomY = viewport.height - 3; 
    const wallBottom = generateWall(3, bottomY, 25);
    world.actors.push(...wallBottom);*/
    

    for (let i = 0; i < 3; i++) {
        const x = 80 + i * 10;
        const y = 5 + i * 5;
        world.actors.push(generateEnemy(x, y));
    }
    for (let i = 0; i < 4; i++) {
        const x = 10 + i * 20;
        const y = 5 + i * 15;
        world.actors.push(generate_wall({x, y}));
    }

   

    world.actors.push(generateBonus(140, 10));
	world.actors.push(generateBonus(140, 14));
    return world;
}

//runtime(initRuntime(), 9); //décommenter pour exécuter

export { runtime, initRuntime, world , shoot };
