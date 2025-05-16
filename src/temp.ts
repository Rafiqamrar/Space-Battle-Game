import {position, actor, world,message} from "./struct.js";
import {make_actor} from "./actor_funcs.js";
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
			return actor;
		}

		let updatedActor = { ...actor };

		world.actors.forEach(other => {
			if (
				other.name !== actor.name &&
				other.location.x === actor.location.x &&
				other.location.y === actor.location.y
			) {
				if (other.name.startsWith("wall")) {
					updatedActor = {
						...updatedActor,
						location: {
							...updatedActor.location,
							x: updatedActor.location.x - 1
						}
					};
					if (updatedActor.name.includes("projectile") || updatedActor.name.includes("bonus")) {
						updatedActor = { ...updatedActor, health: 0 };
					}
					collision_checked.add(updatedActor.name);
				}
				else if (other.name.includes("projectile")) {
					updatedActor = other.actions?.collide
						? other.actions.collide(updatedActor, 10)
						: updatedActor;
					collision_checked.add(updatedActor.name);
				}
				else if (other.name.includes("BONUS")) {
					updatedActor = other.actions?.collide
						? other.actions.collide(updatedActor, -20)
						: updatedActor;
					collision_checked.add(updatedActor.name);
				}
				else if (other.name.includes("enemy")) {
					updatedActor = other.actions?.collide
						? other.actions.collide(updatedActor, 10)
						: updatedActor;
					collision_checked.add(updatedActor.name);
				}
			}
		});

		return updatedActor;
	});

	return {
		...world,
		actors: newActors
	};
}



export {checkCollisions};
