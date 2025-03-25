
// @ts-ignore
import { default as T } from "terminal-kit";

import { world, actor } from "./struct" ;
//console.log(T)
//console.log(T.terminal)


/*function visualize(wrd: world, width: number, height: number): void {
    T.terminal.clear();
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            let act = wrd.actors.find(a => a.location.x === x && a.location.y === y);
            if (act) {
                T.terminal.bold.red('X'); 
            } else {
                T.terminal.white('. '); 
            }
        }
        T.terminal('\n'); 
    }
}*/


function visualize(wrd: world, width: number, height: number): void {
    T.terminal.clear();

    const printRow = (y: number, x: number): void => {
        if (x >= width) {
            T.terminal('\n');
            return;
        }

        const actor = wrd.actors.find(a => a.location.x === x && a.location.y === y);
        if (actor) {
            T.terminal.bold.red('X');
        } else {
            T.terminal.white('. ');
        }

        printRow(y, x + 1);
    };

    const printGrid = (y: number): void => {
        if (y >= height) return;

        printRow(y, 0);
        printGrid(y + 1);
    };

    printGrid(0);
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
visualize(wrd,5,5);
export {visualize};