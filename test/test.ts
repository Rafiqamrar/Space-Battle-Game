import * as A from "../src/actor_funcs";
import { world, actor, position } from "../src/struct";
import { visualize } from "../src/visualisation";
import {move, update_func, collide, send_func , pickup, checkPickupConditions} from "../src/moves";
/*const world1: world = {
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
test_add_actor();*/



test('make_actor crée un acteur avec les bonnes propriétés', () => {
    const pos = { x: 5, y: 3 };
    const name = 'lola 1';
    const aff = { sprite: '*' };
  
    const actor = A.make_actor(pos, name, aff);
  
    expect(actor.name).toBe('lola 1');
    expect(actor.location).toEqual(pos);
    expect(actor.mailbox).toEqual([]);
    expect(actor.clock).toBe(0);
    expect(actor.health).toBe(100);
    expect(actor.affichage).toBe(aff);
    expect(typeof actor.send).toBe('function');
    expect(typeof actor.update).toBe('function');
    expect(typeof actor.actions.move).toBe('function');
    expect(typeof actor.actions.collide).toBe('function');
  });

  test('pickup augmente la santé sans dépasser 200', () => {
    const pos = { x: 5, y: 3 };
    const name = 'lola 1';
    const aff = { sprite: '*' };
    const act = A.make_actor(pos, name, aff);
    act.health = 180;
  
    const act1 = pickup(act, 10);
    expect(act1.health).toBe(190);
  
    const act2 = pickup(act, 50);
    expect(act2.health).toBe(200); // Ne dépasse pas le maximum
  
    const act3 = pickup(act, 0);
    expect(act3.health).toBe(180);
  });



test('move actor by dx and dy', () => {
    const pos: position = { x: 5, y: 3 };
    const actor = A.make_actor(pos, "lola 1");
  
    const movedActor = move(actor, 3, 4);  // Déplace l'acteur de (3, 4)
  
    // Vérifie que la position a été mise à jour correctement
    expect(movedActor.location.x).toBe(8);
    expect(movedActor.location.y).toBe(7);
  });
  



test('actor health decreases after collision', () => {
    const pos: position = { x: 5, y: 3 };
    const actor = A.make_actor(pos, "lola 1");
  
    const damagedActor = collide(actor, 30);  // L'acteur subit 30 points de dégâts
  
    // Vérifie que la santé a été réduite
    expect(damagedActor.health).toBe(70);  // La santé initiale était 100, donc 100 - 30 = 70
  });



  test('pickup condition based on position and health', () => {
    // Test 1: Acteur avec position (7, 4) et santé 100 (devrait ramasser 30 points de vie)
    const actor1: actor = {
        name: "actor1",
        location: { x: 7, y: 4 }, // Position qui satisfait la condition (x % 7 === 0 && y % 4 === 0)
        mailbox: [],
        actions: {},
        clock: 0,
        history: {},
        send: () => {},
        health: 100,
        update: (a) => a,
        affichage: null
    };
    const updatedActor1 = checkPickupConditions(actor1);
    expect(updatedActor1.health).toBe(130); // Devrait être 130 (100 + 30)
    const actor2: actor = {
        name: "actor2",
        location: { x: 8, y: 4 }, 
        mailbox: [],
        actions: {},
        clock: 0,
        history: {},
        send: () => {},
        health: 4,
        update: (a) => a,
        affichage: null
    };
    const updatedActor2 = checkPickupConditions(actor2);
    expect(updatedActor2.health).toBe(14); // Devrait être 14 (4 + 10)
    const actor3: actor = {
        name: "actor3",
        location: { x: 1, y: 1 },
        mailbox: [],
        actions: {},
        clock: 0,
        history: {},
        send: () => {},
        health: 6,
        update: (a) => a,
        affichage: null
    };
    const updatedActor3 = checkPickupConditions(actor3);
    expect(updatedActor3.health).toBe(6); // La santé reste la même
});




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


/*test('shoot creates a projectile', () => {
    const pos: position = { x: 5, y: 3 };
    const actor = make_actor(pos, "lola 1");
  
    const initialActorsCount = world1.actors.length;
  
    // Appelle la fonction shoot
    shoot(actor, 1, 0);  // Crée un projectile
  
    // Vérifie si le projectile a été ajouté au monde (vérifie que la fonction spawn a bien été appelée)
    expect(world1.actors.length).toBe(initialActorsCount + 1); // On s'attend à ce qu'il y ait un projectile en plus
  });*/