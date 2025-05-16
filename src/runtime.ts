import { world, actor, position } from "./struct.js";
import { make_actor, generate_wall, make_projectile} from "./actor_funcs.js";
import { position_add} from "./moves.js";
//import { displayGame } from "./display.js";
import { checkCollisions } from "./temp.js";
import { generateEnemy } from "./game_display.js";
//import {  generateWall } from "./terrain.js";


//C’est un **buffer temporaire** (file d’attente) dans lequel on stocke **les nouveaux acteurs** à ajouter **pendant** un `tick`.
const  new_actors_buffer: actor[] = [];



/**
 * @brief Ajoute un acteur dans le buffer temporaire.
 * 
 * Cette fonction permet aux acteurs de créer de nouveaux acteurs
 * qui seront ajoutés au monde après le tick en cours.
 * 
 * @param a L'acteur à ajouter au buffer.
 */
export function runtime_spawn(a: actor) {
    new_actors_buffer.push(a);
}

/**
 * @brief Fait tirer un acteur à intervalles réguliers.
 * 
 * Si le compteur de l'acteur est un multiple de 5, cette fonction crée
 * un projectile et l'ajoute via runtime_spawn.
 * 
 * @param a L'acteur qui tire.
 * @param vx Vitesse horizontale du projectile.
 * @param vy Vitesse verticale du projectile.
 * @return L'acteur après traitement.
 */
const shoot = (a: actor, vx: number, vy: number): actor => {
    const currentClock = a.clock ?? 0;
    console.log(currentClock % 5);
    if (currentClock % 5 === 0) {
      const bullet = make_projectile(position_add(a.location, 1, 0), [vx, vy], a.name + "_shot");
      runtime_spawn(bullet);
    }
  
    return a;
};

/**
 * @brief Simule un tick complet du monde.
 * 
 * Met à jour tous les acteurs, traite les messages, gère les collisions,
 * ajoute les nouveaux acteurs du buffer, et retire les acteurs morts.
 * 
 * @param world L'état actuel du monde.
 * @return Le monde après mise à jour.
 */
function simulateTick(world: world): world {
    world.actors.forEach(actor => {
        const message = { key: "shoot", params: [1, 0] };
        actor.mailbox.push(message);
    });

    const message2 = { key: "shoot", params: [-2, 0] };
    if (world.actors[2]) {
        world.actors[2].send(world.actors[2], message2);
    }

    world.tick();

    world.actors = world.actors.map(actor => actor.update(actor));
    world.actors.push(...new_actors_buffer);
    new_actors_buffer.length = 0;

    world = checkCollisions(world);

    world.actors = world.actors.filter(actor => actor.health > 0);
    world.actors = world.actors.map(actor => {
        const newAct = { ...actor };
        newAct.clock = (actor.clock ?? 0) + 1;
        return newAct;
    });

    return world;
}

/**
 * @brief Exécute la boucle de runtime pour un nombre de ticks donnés.
 * 
 * Simule les ticks du monde, en injectant certains messages spécifiques
 * selon le tick en cours.
 * 
 * @param world L'état initial du monde.
 * @param ticks Nombre de ticks à simuler.
 */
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
    world = simulateTick(world);
    runtime(world, ticks);
}

/**
 * @brief Initialise un monde avec des ennemis et des murs prédéfinis.
 * 
 * Crée un monde peuplé d'ennemis et de murs aux positions définies.
 * 
 * @return Le monde initialisé.
 */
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

    Array.from({ length: 3 }).forEach((_, i) => {
        const x = 80 + i * 10;
        const y = 5 + i * 5;
        world.actors.push(generateEnemy(x, y));
    });

    Array.from({ length: 4 }).forEach((_, i) => {
        const x = 80 + i * 20;
        const y = 15 + i * 15;
        world.actors.push(generate_wall({ x, y }));
    });

    Array.from({ length: 4 }).forEach((_, i) => {
        const x = 20 + i * 20;
        const y = 25 - i * 15;
        world.actors.push(generate_wall({ x, y }));
    });

    return world;
}





export { runtime, initRuntime, world , shoot };
