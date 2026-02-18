import {position, actor, world,message} from "./struct.js";
//import {make_actor} from "./actor_funcs.js";
import {update_func, detect_collisions} from "./moves.js";

/**
 * Met à jour les acteurs du monde après détection et traitement des collisions.
 *
 * Cette fonction applique la logique du jeu en fonction des types d'acteurs en collision :
 * - Collision avec un mur : déplacement de l'acteur vers la gauche. Si l'acteur est un projectile ou un bonus, il est détruit.
 * - Collision avec un projectile : le projectile est détruit, un message "collide" est envoyé.
 * - Collision avec un BONUS : le bonus est détruit, un message "collide" est envoyé avec un effet positif.
 * - Collision avec un ennemi : l'ennemi perd 10 points de vie, un message "collide" est envoyé.
 *
 * @param world Le monde contenant tous les acteurs.
 * @returns Une nouvelle version du monde avec les acteurs mis à jour après collisions.
 */


function checkCollisions(world: world): world {
	const collisions: string[] = detect_collisions(world.actors);
	const collision_checked: Set<string> = new Set();

	const newActors = world.actors.map(actor => {
		if (!collisions.includes(actor.name) || collision_checked.has(actor.name)) {
			return { ...actor, mailbox: [...actor.mailbox] };
		}

		const base = { ...actor, location: { ...actor.location }, mailbox: [...actor.mailbox] };

		const updated = world.actors.reduce((acc, other) => {
			if (
				other.name !== actor.name &&
				other.location.x === actor.location.x &&
				other.location.y === actor.location.y
			) {
				if (other.name.startsWith("wall")) {
					collision_checked.add(actor.name);
					const newHealth = actor.name.includes("projectile") || actor.name.includes("bonus") ? 0 : acc.health;
					return {
						...acc,
						location: { ...acc.location, x: acc.location.x - 1 },
						health: newHealth
					};
				} else if (other.name.includes("projectile")) {
					collision_checked.add(actor.name);
					return {
						...acc,
						mailbox: [...acc.mailbox, { key: "collide", params: [10] }]
					};
				} else if (other.name.includes("BONUS")) {
					collision_checked.add(actor.name);
					return {
						...acc,
						mailbox: [...acc.mailbox, { key: "collide", params: [-10] }]
					};
				} else if (other.name.includes("enemy")) {
					collision_checked.add(actor.name);
					return {
						...acc,
						mailbox: [...acc.mailbox, { key: "collide", params: [10] }]
					};
				}
			}
			return acc;
		}, base);

		return updated;
	});

	return {
		...world,
		actors: newActors
	};
}

export {checkCollisions};
