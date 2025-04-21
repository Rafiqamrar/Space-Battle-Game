import { actor, position, world } from "./struct.js";
import { generate_wall, make_actor } from "./actor_funcs.js";
import { position_add } from "./moves.js";
//import { world } from "./runtime.js";


function generateWall(xStart: number, y: number, length: number): actor[] {
	const walls: actor[] = [];

	for (let x = xStart; x < xStart + length; x++) {
		walls.push({
			name: "wall_" + x + "_" + y,
			location: { x, y },
			health: 999,
			mailbox: [],
			actions: {},
			send: () => {},
			update: a => a,
			clock: 0,
			history: [],
			affichage: undefined 
		});
	}

	return walls;
}


function generateEnemies(startX: number, count: number): actor[] {
    const enemies: actor[] = [];
    for (let i = 0; i < count; i++) {
        const enemy = make_actor({ x: startX + i * 5, y: 5 + i }, `enemy${i}`);
        enemies.push(enemy);
    }
    return enemies;
}


function generateHealthPickups(): actor[] {
    const positions: position[] = [
        { x: 15, y: 4 },
        { x: 25, y: 10 },
        { x: 40, y: 20 },
    ];  

    return positions.map(pos => ({
        name: "pickup",
        location: pos,
        mailbox: [],
        actions: {
            collide: (a: actor) => ({ ...a, health: a.health + 10 }),
        },
        send: () => {},
        health: -1,
        update: a => a,
        clock: 0,
        history: [],             
        affichage: null             
    }));
    
}
function generateLevel(): actor[] {
    const levelActors: actor[] = [];

    levelActors.push(...generateWall(10, 3, 10));
    levelActors.push(...generateWall(10, 15, 20));
    levelActors.push(...generateEnemies(7, 3));
    levelActors.push(...generateEnemies(12, 2));
    levelActors.push(...generateHealthPickups());

    return levelActors;
}

/*function generateWallLine(xStart: number, y: number, length: number): actor[] {
    const walls: actor[] = [];
    for (let i = 0; i < length; i++) {
        walls.push(generate_wall({ x: xStart + i, y }));
    }
    return walls;
}

function generateEnemyLine(xStart: number, yStart: number, count: number): actor[] {
    const enemies: actor[] = [];
    for (let i = 0; i < count; i++) {
        enemies.push(make_actor({ x: xStart + i * 4, y: yStart }, `enemy${i}`));
    }
    return enemies;
}

function generateBonus(x: number, y: number): actor {
    const bonus: actor = {
        name: "❤️ bonus",
        location: { x, y },
        health: 1,
        mailbox: [],
        actions: {},
        send: send_func,
        update: update_func,
    };
    return bonus;
}

function generateLevel(levelNumber: number): actor[] {
    let actors: actor[] = [];

    // Exemple pour le niveau 1
    if (levelNumber === 1) {
        actors = [
            ...generateWallLine(5, 2, 20),
            ...generateEnemyLine(20, 5, 3),
            generateBonus(30, 10),
        ];
    }

    // Niveau 2 plus difficile
    else if (levelNumber === 2) {
        actors = [
            ...generateWallLine(0, 0, 40),
            ...generateWallLine(0, 1, 1),
            ...generateEnemyLine(15, 7, 5),
            generateBonus(50, 12),
        ];
    }

    return actors;
}

function checkVictory(world: world): boolean {
    return world.actors.filter(a => a.name.startsWith("enemy")).length === 0;
}

/////////// hadi khasha tkon f la boucle de jeu.
if (checkVictory(world)) {
    currentLevel++;
    const newLevelActors = generateLevel(currentLevel);
    world.actors.push(...newLevelActors);
}*/


const world: world = {
    actors: [],
    tick: () => {
        console.log('World tick simulated.');
        world.actors.forEach((actor: actor) => {
            const message = { key: "tick",params: [] };
            actor.mailbox.push(message);
        });
        console.log(world.actors[2]);
        world.actors = world.actors.map((actor: actor) => actor.update(actor));
    }
};

const pos3: position = { x: 7, y: 4 };
const actor3: actor = make_actor(pos3, "adam");

const pos4: position = { x: 12, y: 11 };
const actor4: actor = make_actor(pos4, "salah");

const pos5: position = { x: 15, y: 4 };
const actor5: actor = make_actor(pos5, "rafiq");



world.actors.push(actor3, actor4, actor5);
world.actors.push(...generateLevel());

function main() {
    console.log("== Monde initial ==");
    console.log(world.actors.map(a => `${a.name} is in the position (x = ${a.location.x}, y = ${a.location.y})`));


    world.tick();

    console.log("\n== Après un tick ==");
    console.log(world.actors.map(a => `${a.name} is in the position (x = ${a.location.x}, y = ${a.location.y})`));
}

//main();

export {generateWall};
