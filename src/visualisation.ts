var term = require( 'terminal-kit' ).terminal ;
import { world, actor } from "./struct" ;



function visualize(wrd: world, width: number, height: number): void {
    term.clear();
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            let act = wrd.actors.find(a => a.location.x === x && a.location.y === y);
            if (act) {
                term.bold.red('X'); 
            } else {
                term.white('. '); 
            }
        }
        term('\n'); 
    }
}
const wrd: world = {
    actors: [],
    tick: () => {
        console.log('World tick simulated.');
        wrd.actors.forEach(actor => {
            const message = { key: "tick", params: [] }; 
           // actor.mailbox.push(message); 
        });
    }
};
const actor1: actor = {
    name: "Actor 1",
    location: { x: 1, y: 2 },
    send: (target, message) => {
        target.mailbox.push(message); 
        console.log(`Message sent from ${actor1.name} to ${target.name}: ${message.key}`);
    },
    actions: {},
    mailbox: [],
    health: 100,
    update: (actor) => {
        return actor; 
    }
};

const actor2: actor = {
    name: "Actor 2",
    location: { x: 3, y: 4 },
    send: (target, message) => {
        target.mailbox.push(message);
        console.log(`Message sent from ${actor2.name} to ${target.name}: ${message.key}`);
    },
    actions: {},
    mailbox: [],
    health: 80,
    update: (actor) => {
        actor.mailbox = [];
        return actor;
    }
};


wrd.actors.push(actor1, actor2);
visualize(wrd,5,5)