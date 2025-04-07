import { add_actor } from "../src/actor_action" ;
import { make_actor } from "../src/actor_funcs";
import { world, actor, position } from "../src/struct";
import { visualize } from "../src/visualisation";

const world1: world = {
    actors: [],
    tick: () => {
        console.log('World tick simulated.');
        world1.actors.forEach(actor => {
            const message = { key: "tick", params: [] }; 
           // actor.mailbox.push(message); 
        });
    }
};
function test_make_actor(){
    const pos3: position = {x: 5, y: 3};
    const actor3: actor = make_actor(pos3, "lola 1");
    const pos4: position = {x: 12, y: 11};
    const actor4: actor = make_actor(pos4, "lola 2");
    const pos5: position = {x: 25, y: 39};
    const actor5: actor = make_actor(pos5, "lola 3 ");
    console.log(actor3);
    console.log(actor4);
    console.log(actor5);
}

function test_add_actor(){
    const pos3: position = {x: 5, y: 3};
    const actor3: actor = make_actor(pos3, "lola 1");
    add_actor(actor3 , world1);
    visualize(world1,15,15);
}

test_make_actor();
test_add_actor();
