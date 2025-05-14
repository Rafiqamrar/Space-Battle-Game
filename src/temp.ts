import {position, actor, world,message} from "./struct.js";
import {make_actor} from "./actor_funcs.js";
import {update_func, detect_collisions} from "./moves.js";


// Vérifie les collisions entre acteurs et applique les effets
function checkCollisions(world: world): void {
	const collisions: string[] = detect_collisions(world.actors);
	const collision_checked: Set<string> = new Set();

	world.actors.forEach(actor => {
		if (!collisions.includes(actor.name)) return;
		if (collision_checked.has(actor.name)) return;

		world.actors.forEach(other => {
			if (
				other.name !== actor.name &&
				other.location.x === actor.location.x &&
				other.location.y === actor.location.y
			) {
				if (other.name.startsWith("wall")) {
					actor.location.x -= 1;
					if (actor.name.includes("projectile")) {
						actor.health = 0;}
					if (actor.name.includes("bonus")) {
						actor.health = 0;}
					collision_checked.add(actor.name);

				}
				else if (other.name.includes("projectile")) {
					other.send(actor, { key: "collide", params: [10] });
					other.health = -1;
					collision_checked.add(actor.name);
				}
				else if (other.name.includes("BONUS")) {
					other.send(actor, { key: "collide", params: [-20] });
					other.health = -1;
					collision_checked.add(actor.name);
				}
				else if (other.name.includes("enemy")) {
					other.send(actor, { key: "collide", params: [10] });
					other.health -= 10;
					collision_checked.add(actor.name);
				}
			}
		});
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
