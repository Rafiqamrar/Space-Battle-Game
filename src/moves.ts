// import { checkPickupConditions, make_actor } from "./actor_funcs.js";
// import { position_add } from "./pos_functions.js";
import { actor, message, position } from "./struct.js";
// import { runtime_spawn, world } from "./runtime.js";
// import { ScreenBuffer } from "./new_spaceship.js";



function position_add(a:position, dx:number, dy:number):position{
  const pos:position = {
      x: (a.x+dx),
      y: (a.y+dy)};
  return pos;
}

const move = (act: actor, dx: number, dy: number): actor => ({
  ...act,
  location: position_add(act.location, dx, dy)
});

function pickup(a: actor, amount: number): actor {
  const newHealth = Math.min(200, a.health + amount);
  return { ...a, health: newHealth };
}

function checkPickupConditions(a: actor): actor {
  //if (a.name.includes("projectile")) {
  if (a.location.x % 7 === 0 && a.location.y % 4 === 0) {
      return pickup(a, 30);
  }
  if (a.health <= 5) {
      return pickup(a, 10);
  }
  return a;
//}
  //else {
  //  return a;
  //}
}


const collide = (actor: actor, damage: number) => {
  const newAct: actor = actor;
  newAct.health -= damage;
  if (newAct.health <= 0) {
    console.log("Actor has died.");
  }
  return newAct;
};

function update_func(act: actor): actor {
  let newActor: actor = { ...act, mailbox: [] };
  newActor.history = act.history;
  newActor.history[act.clock] = act.mailbox;
  newActor.clock = act.clock + 1;
  // Process all messages in the mailbox
  act.mailbox.forEach(msg => {
    if (msg.key in act.actions) {
      newActor = act.actions[msg.key](newActor, ...msg.params);
    }
  });
  if (newActor.actions.update) {
    newActor = newActor.actions.update(newActor);
  }
  newActor = checkPickupConditions(newActor);
  return newActor;
}

function send_func(act1: actor, msg: message): void {
  act1.mailbox.push(msg);
}


function det(a: number, b: number, c: number, d: number): number {
  return a * d - b * c;
}

// Fonction pour résoudre les équations
function doIntersect(p1: position, p2: position, p3: position, p4: position): boolean {
  // Calcul des coefficients du système
  const dx1 = p2.x - p1.x;
  const dx2 = p4.x - p3.x;
  const dy1 = p2.y - p1.y;
  const dy2 = p4.y - p3.y;

  const detA = det(dx1, -dx2, dy1, -dy2);
  const detT = det(p3.x - p1.x, -dx2, p3.y - p1.y, -dy2);
  const detS = det(dx1, p3.x - p1.x, dy1, p3.y - p1.y);
  if (detA === 0) return false;
  // Résolution pour t et s
  const t = detT / detA;
  const s = detS / detA;

  // Vérification si t et s sont dans [0, 1]
  return t >= 0 && t <= 1 && s >= 0 && s <= 1;
}



function is_interssected(p1: position[], p2: position[]) {
  return doIntersect(p1[0], p1[1], p2[0], p2[1]);
}
function transform(position: number[]) {
  return { x: position[0], y: position[1] };
}

function detect_collisions_dynamicly(actors: actor[]): string[] {
  const list: actor[] = [];
  for (let i = 0; i < actors.length; i++) {
    for (let j = i + 1; j < actors.length; j++) {
      if (is_interssected([actors[i].location, transform(actors[i].mailbox.filter(item => item.key === "move")[0].params)], [actors[j].location, transform(actors[j].mailbox.filter(item => item.key === "move")[0].params)])) {
        list.push(actors[i]);
        list.push(actors[j]);
      }


    }
  }
  return list.map(actor => actor.name);
}

function detect_collisions(actors: actor[]): string[] {
  const positions: { [key: string]: string } = {};
  // positions : associe une position "x,y" => au nom de l'acteur qui y est déjà

  const collided: Set<string> = new Set();
  // collided : contiendra les noms des acteurs en collision (sans doublons)

  actors.forEach(actor => {
    const key = `${actor.location.x},${actor.location.y}`;
    if (positions[key]) {
      collided.add(actor.name);
      collided.add(positions[key]);
    } else {
      positions[key] = actor.name;
    }
    function pickup(a: actor, amount: number): actor {
      const newHealth = Math.min(200, a.health + amount);
      return { ...a, health: newHealth };
    }
  });

  return Array.from(collided); // on retourne la liste des acteurs en collision
}


export function make_projectile(pos: position, velocity: [number, number], name = "projectile", lifetime = 10, aff?: any): actor {
  const proj: actor = {
    name: `${name}`,
    location: pos,
    health: 1,
    mailbox: [],
    actions: { collide },
    clock: 0,
    history: {},
    send: send_func,
    update: update_func,
    affichage: aff
  };

  /*const tick = (a: actor): actor => {
    const newPos = position_add(a.location, velocity[0], velocity[1]);
    return make_projectile(newPos, velocity, name);
  };*/
  const tick = (a: actor): actor => {
    const newClock = a.clock + 1;
    const newPos = position_add(a.location, velocity[0], velocity[1]);
  
    if (newClock > lifetime || newPos.x < 0 || newPos.y < 0) {
      return { ...a, health: -1 }; 
    }
  
    return {
      ...a,
      location: newPos,
      clock: newClock
    };
  };
  

  proj.actions.tick = tick;

  return proj;
}



export { move, collide, update_func, send_func, detect_collisions, pickup,checkPickupConditions, position_add };


