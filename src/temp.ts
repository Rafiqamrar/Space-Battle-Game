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
	const collision_checked: Set<string> = new Set();
	world.actors.forEach(actor => {
		const collided = collisions.includes(actor.name);
		if (collided) {
			if (!collision_checked.has(actor.name)) {
				world.actors.forEach(other => {
					if (
						other.name !== actor.name &&
						other.location.x === actor.location.x &&
						other.location.y === actor.location.y
					) {
						if (other.name.includes("projectile")) {
							other.send(actor, { key: "collide", params: [10] }); 
							other.health = -1;
							collision_checked.add(actor.name);
						} else if (other.name.includes("BONUS")) {
							other.send(actor, { key: "collide", params: [-20] }); 
							other.health = -1;
							collision_checked.add(actor.name);
						} else if (other.name.includes("enemy")) {
							other.send(actor, { key: "collide", params: [10] }); 
							other.health -= 10;
							collision_checked.add(actor.name);
						}
					}
				});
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
