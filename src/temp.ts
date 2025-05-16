import {position, actor, world,message} from "./struct.js";
import {make_actor} from "./actor_funcs.js";
import {update_func, detect_collisions} from "./moves.js";

function checkCollisions(world: world): world {
  const collisions = detect_collisions(world.actors);
  const collisionSet = new Set(collisions);
  const collision_checked = new Set<string>();

  let updatedActors = world.actors.map(actor => ({ ...actor }));

  const actorMap = new Map<string, actor>();
  for (const a of updatedActors) {
    actorMap.set(a.name, a);
  }

  for (const actor of updatedActors) {
    if (!collisionSet.has(actor.name)) continue;
    if (collision_checked.has(actor.name)) continue;

    for (const other of updatedActors) {
      if (
        other.name !== actor.name &&
        other.location.x === actor.location.x &&
        other.location.y === actor.location.y
      ) {
        const updatedOther = { ...actorMap.get(other.name)! };
        const updatedActor = { ...actorMap.get(actor.name)! };

        if (other.name.startsWith("wall")) {
          updatedActor.location = { ...updatedActor.location, x: updatedActor.location.x - 1 };
          if (updatedActor.name.includes("projectile") || updatedActor.name.includes("bonus")) {
            updatedActor.health = 0;
          }
          actorMap.set(updatedActor.name, updatedActor);
          collision_checked.add(updatedActor.name);
        } else if (other.name.includes("projectile")) {
          updatedOther.send(updatedActor, { key: "collide", params: [10] });
          updatedOther.health = -1;
          actorMap.set(updatedOther.name, updatedOther);
          collision_checked.add(updatedActor.name);
        } else if (other.name.includes("BONUS")) {
          updatedOther.send(updatedActor, { key: "collide", params: [-20] });
          updatedOther.health = -1;
          actorMap.set(updatedOther.name, updatedOther);
          collision_checked.add(updatedActor.name);
        } else if (other.name.includes("enemy")) {
          updatedOther.send(updatedActor, { key: "collide", params: [10] });
          updatedOther.health -= 10;
          actorMap.set(updatedOther.name, updatedOther);
          collision_checked.add(updatedActor.name);
        }
      }
    }
  }

  const finalActors = [...actorMap.values()];

  return {
    ...world,
    actors: finalActors
  };
}



export {checkCollisions};
