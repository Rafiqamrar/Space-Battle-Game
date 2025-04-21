import {position, actor, world,message} from "./struct.js";
import {make_actor} from "./actor_funcs.js";
import {update_func, detect_collisions} from "./moves.js";

function checkCollisions(world: world): void {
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
}



export {checkCollisions};
