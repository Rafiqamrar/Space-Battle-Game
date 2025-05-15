import * as A from "../src/actor_funcs";
import * as B from "../src/moves";
import * as C from "../src/temp";
import * as D from "../src/terrain";

import { world, actor, position } from "../src/struct";

import { visualize } from "../src/visualisation";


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
  
    const act1 = B.pickup(act, 10);
    expect(act1.health).toBe(190);
  
    const act2 = B.pickup(act, 50);
    expect(act2.health).toBe(200); // Ne dépasse pas le maximum
  
    const act3 = B.pickup(act, 0);
    expect(act3.health).toBe(180);
  });



test('move actor by dx and dy', () => {
    const pos: position = { x: 5, y: 3 };
    const actor = A.make_actor(pos, "lola 1");
  
    const movedActor = B.move(actor, 3, 4);  // Déplace l'acteur de (3, 4)
  
    // Vérifie que la position a été mise à jour correctement
    expect(movedActor.location.x).toBe(8);
    expect(movedActor.location.y).toBe(7);
  });
  



test('actor health decreases after collision', () => {
    const pos: position = { x: 5, y: 3 };
    const actor = A.make_actor(pos, "lola 1");
  
    const damagedActor = B.collide(actor, 30);  // L'acteur subit 30 points de dégâts
  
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
    const updatedActor1 = B.checkPickupConditions(actor1);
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
    const updatedActor2 = B.checkPickupConditions(actor2);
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
    const updatedActor3 = B.checkPickupConditions(actor3);
    expect(updatedActor3.health).toBe(6); // La santé reste la même
});
test('update_func traite les messages move et collide', () => {
    const pos = { x: 0, y: 0 };
  
    const act = {
      name: 'hero',
      location: pos,
      mailbox: [
        { key: 'move', params: [2, 3] },
        { key: 'collide', params: [20] }
      ],
      actions: {
        move: B.move,
        collide: B.collide
      },
      clock: 0,
      history: {},
      send: () => {},
      health: 100,
      update: B.update_func,
      affichage: null
    };
  
    const updated = B.update_func(act);
  
    expect(updated.location).toEqual({ x: 2, y: 3 }); // move appliqué
    expect(updated.health).toBe(80);                  // collide appliqué
    expect(updated.clock).toBe(1);                    // horloge +1
    expect(updated.mailbox).toEqual([]);              // mailbox vidée
    expect(updated.history[0]).toEqual(act.mailbox);  // historique correct
  });

  test('send_func ajoute un message à la mailbox de l’acteur', () => {
    const act = {
      name: 'test',
      location: { x: 0, y: 0 },
      mailbox: [],
      actions: {},
      clock: 0,
      history: {},
      send: B.send_func,
      health: 100,
      update: B.update_func,
      affichage: null
    };
  
    const msg = { key: 'move', params: [1, 2] };
  
    B.send_func(act, msg);
  
    expect(act.mailbox).toEqual([msg]); // Le message a bien été ajouté
  });


test('detect_collisions retourne les noms des acteurs en collision', () => {
    const actors = [
      { name: 'A', location: { x: 1, y: 2 }, mailbox: [], actions: {}, clock: 0, history: {}, send: B.send_func, health: 100, update: B.update_func, affichage: null },
      { name: 'B', location: { x: 3, y: 4 }, mailbox: [], actions: {}, clock: 0, history: {}, send: B.send_func, health: 100, update: B.update_func, affichage: null },
      { name: 'C', location: { x: 1, y: 2 }, mailbox: [], actions: {}, clock: 0, history: {}, send: B.send_func, health: 100, update: B.update_func, affichage: null }
    ];
  
    const result = B.detect_collisions(actors);
  
    expect(result.sort()).toEqual(['A', 'C'].sort()); // Collision entre A et C
  });

  test('make_projectile crée un projectile qui se déplace et meurt après expiration', () => {
    const proj = B.make_projectile({ x: 0, y: 0 }, [1, 0], "p", 2);
  
    const p1 = proj.actions.tick(proj);
    expect(p1.location).toEqual({ x: 1, y: 0 });
    expect(p1.clock).toBe(1);
    expect(p1.health).toBe(1);
  
    const p2 = proj.actions.tick(p1);
    expect(p2.location).toEqual({ x: 2, y: 0 });
    expect(p2.clock).toBe(2);
    expect(p2.health).toBe(1);
  
    const p3 = proj.actions.tick(p2);
    expect(p3.health).toBe(-1); // mort après dépassement du lifetime
  });

  test('generate_wall crée un mur avec les bonnes propriétés', () => {
    const pos = { x: 5, y: 5 };
    const wall = A.generate_wall(pos);
  
    expect(wall.name).toBe("wall");
    expect(wall.location).toEqual(pos);
    expect(wall.health).toBe(10000);
    expect(wall.mailbox).toEqual([]);
    expect(wall.actions).toEqual({});
    expect(typeof wall.update).toBe("function");
    expect(typeof wall.send).toBe("function");
  });

  test('checkCollisions applique les effets d’un projectile sur un acteur touché', () => {
    const pos = { x: 5, y: 5 };
  
    // Crée un joueur à la position (5, 5)
    const player = A.make_actor(pos, "player");
  
    // Crée un projectile à la même position
    const projectile = A.make_actor(pos, "projectile_1");
    projectile.mailbox = [];
    projectile.health = 1;
  
    // Remplace la fonction send pour qu’elle ajoute dans la mailbox du destinataire
    projectile.send = (target, msg) => {
      target.mailbox.push(msg);
    };
  
    const world = {
      actors: [player, projectile],
      tick: () => {}
    };
  
    C.checkCollisions(world);
  
    // Le projectile est détruit
    expect(projectile.health).toBe(-1);
  
    // Le joueur a reçu le message de collision
    expect(player.mailbox).toEqual([
      { key: 'collide', params: [10] }
    ]);
  });
  
  test('generateWall génère la bonne quantité de murs aux bonnes positions', () => {
    const walls = D.generateWall(5, 2, 4);
  
    expect(walls).toHaveLength(4);
    expect(walls[0].location).toEqual({ x: 5, y: 2 });
    expect(walls[3].location).toEqual({ x: 8, y: 2 });
    expect(walls[0].name).toBe('wall_5_2');
    expect(walls[3].name).toBe('wall_8_2');
  });
////////////////////////
  /*test('generateEnemies génère le bon nombre d’ennemis avec des positions croissantes', () => {
    const enemies = D.generateEnemies(10, 3);
  
    expect(enemies).toHaveLength(3);
    expect(enemies[0].name).toBe('enemy0');
    expect(enemies[1].location).toEqual({ x: 15, y: 6 });
    expect(enemies[2].location).toEqual({ x: 20, y: 7 });
  });

  test('generateHealthPickups place les bonus santé aux bonnes coordonnées', () => {
    const pickups = D.generateHealthPickups();
  
    expect(pickups).toHaveLength(3);
    expect(pickups[0].location).toEqual({ x: 15, y: 4 });
    expect(pickups[1].location).toEqual({ x: 25, y: 10 });
    expect(pickups[2].location).toEqual({ x: 40, y: 20 });
  
    pickups.forEach(p => {
      expect(p.name).toBe('pickup');
      expect(typeof p.actions.collide).toBe('function');
    });
  });

  test('generateLevel combine murs, ennemis et pickups dans une seule liste', () => {
    const level = D.generateLevel();
  
    const numWalls = level.filter(a => a.name.startsWith('wall')).length;
    const numEnemies = level.filter(a => a.name.startsWith('enemy')).length;
    const numPickups = level.filter(a => a.name === 'pickup').length;
  
    expect(numWalls).toBe(10 + 20);   // 2 murs : 10 + 20
    expect(numEnemies).toBe(3 + 2);   // 2 groupes d’ennemis
    expect(numPickups).toBe(3);       // 3 bonus santé
  });
  */