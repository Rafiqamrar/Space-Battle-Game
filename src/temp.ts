import {position, actor, world,message} from "./struct.js";
import {make_actor} from "./actor_funcs.js";
import {update_func, detect_collisions} from "./moves.js";

/*function checkCollisions(world: world): void {
    const collisions: string[] = detect_collisions(world.actors);
    const collidedActors: actor[] = world.actors.map(actor => {
        const collided = collisions.includes(actor.name); // returns true or false whether actor.name is in the collisions list
        if (collided) {
            actor.send(actor, {key: "collide", params: [40]});
           // console.log(`${actor.name} collided`);
            return actor;
        }
        return actor;
    });
}*/

function checkCollisions(world: world): void {
	const collisions: string[] = detect_collisions(world.actors);

	world.actors.forEach(actor => {
		const collided = collisions.includes(actor.name);
		if (collided) {
			if (actor.name.includes("projectile")) {
				actor.health = -1;
			} else if (actor.name === "❤️ bonus" || actor.name.includes("bonus")) {
				actor.health = -1;
			} else {
				for (const other of world.actors) {
					if (
						other.name !== actor.name &&
						other.location.x === actor.location.x &&
						other.location.y === actor.location.y
					) {
						if (other.name.includes("projectile")) {
							actor.send(actor, { key: "collide", params: [10] }); 
						} else if (other.name.includes("bonus")) {
							other.send(actor, { key: "collide", params: [] });

						}
					}
				}
			}
		}
	});
}

/*function renderHealthBar(current: number, max: number, width: number): string {
	const ratio = current / max;
	const fullBars = Math.floor(ratio * width);
	const emptyBars = width - fullBars;

	let colorFn = term.green;
	if (ratio < 0.5) colorFn = term.yellow;
	if (ratio < 0.25) colorFn = term.red;

	const bar = "█".repeat(fullBars) + " ".repeat(emptyBars);
	return colorFn(bar);
}*/




export {checkCollisions};
