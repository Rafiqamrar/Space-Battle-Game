import { actor, position, message } from "./struct.js";
// import { position_add } from "./pos_functions.js";
import { move, update_func, collide, send_func, pickup } from "./moves.js";




////// make_projectile({x: 10, y: 5}, [1, 0], "bullet")
function make_actor(p: position, name: string, aff?: any): actor {
    //À chaque tick, l’acteur crée un projectile juste à côté de lui (à droite), qui avance automatiquement. Ce projectile est ajouté au monde(world) et sera visible au tick suivant.
    const act: actor = {
        name: `${name}`,
        location: p,
        mailbox: [],
        actions: { move, collide },
        /*send: function (target: actor, msg: message) {
            if (this.actions[msg.key]) {
               this.actions[msg.key](this, ...msg.params);
            }
            },*/
        clock: 0,
        history: {},
        send: send_func,
        health: 100,
        update: update_func,
        affichage: aff
    };
    return act;
}
//function add_to_mailbox(a: actor, msg: message): actor;

function generate_wall(p: position, aff?: any):actor {
    const wall: actor = {
        name: "wall",
        location: p,
        mailbox: [],
        actions: {},
        clock: 0,
        history: {},
        send: send_func,
        health: -1,
        update: update_func,
        affichage: aff
    };
    return wall;
}

// kayna fct f new_spaceship 7ssn mn hadi
/*function generate_enemy(p: position, aff?: any):actor {
    const enemy: actor = {
        name: "enemy",
        location: p,
        mailbox: [],
        actions: { collide },
        clock: 0,
        history: {},
        send: send_func,
        health: 10,
        update: update_func,
        affichage: aff
    };
    return enemy;
}*/ 

function generateBonus(x: number, y: number): actor {
    const bonus: actor = {
		name: "❤️ bonus",
		location: { x, y },
		health: 1,
		mailbox: [],
		actions : {
            move,
            /*update: (self) => {
                return self.send(self, { key: "move", params: [1, 0] }), self;
                }*/
            update: (self:actor) => {
                const updated = move(self, -1, 0); // avance vers la droite
                const nextClock = updated.clock + 1;
    
                // Auto-destruction si temps écoulé
    
                return { ...updated, clock: nextClock };
            }
        },
		send: send_func,
		update: update_func,
		clock: 0,
		history: [],
		affichage: null
      };
	return bonus;
}

/*function generateBonus(x: number, y: number): actor {
	const bonus = {} as actor; 

	bonus.name = "❤️ bonus";
	bonus.location = { x, y };
	bonus.health = 1;
	bonus.mailbox = [];
	bonus.clock = 0;
	bonus.history = [];
	bonus.affichage = null;

	bonus.actions = {
		collide: (a: actor, self: actor) => {
			self.health = -1;  
			return { ...a, health: a.health + 5 };
		}
	};

	bonus.send = (target: actor, msg: message) => {
		if (msg.key === "collide") {
			const result = bonus.actions.collide(target, bonus);
			if (result) Object.assign(target, result);
		}
	};

	bonus.update = (a: actor) => a;

	return bonus;
}*/



function update_actor_position(a: actor, p: position): actor {
    const new_actor: actor = a;
    new_actor.location = p;
    return new_actor;
}


export { make_actor, update_actor_position, generate_wall, generateBonus};


