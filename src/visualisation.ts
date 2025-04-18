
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

/*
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
*/
function visualize(wrd: world, width: number, height: number): void {
    // Nettoie le terminal à chaque tick
    T.terminal.clear();

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const act = wrd.actors.find(a => a.location.x === x && a.location.y === y);

            if (act) {
                let symbol = "👾";
                if (act.health <= 0) symbol = "💀";

                // Couleur selon la santé
                let colorFn = T.terminal.bold.green;
                if (act.health <= 50) colorFn = T.terminal.bold.yellow;
                if (act.health <= 0) colorFn = T.terminal.gray;

                colorFn.moveTo(x * 2 + 1, y + 1)(symbol + " ");
            } else {
                T.terminal.moveTo(x * 2 + 1, y + 1).white(". ");
            }
        }
    }

    // Infos des acteurs en bas
    T.terminal.moveTo(1, height + 2);
    wrd.actors.forEach((a, i) => {
        T.terminal(`Actor ${i + 1} (${a.name}) → Pos: (${a.location.x},${a.location.y}) | Health: ${a.health}\n`);
    });
}

// Génère un déplacement aléatoire
function randomMove(actor: actor, width: number, height: number): actor {
    const dx = Math.floor(Math.random() * 3) - 1; // -1, 0 ou 1
    const dy = Math.floor(Math.random() * 3) - 1;

    const newX = Math.max(0, Math.min(actor.location.x + dx, width - 1));
    const newY = Math.max(0, Math.min(actor.location.y + dy, height - 1));

    return { ...actor, location: { x: newX, y: newY } };
}

// Initialisation du monde
const width = 10;
const height = 10;

const wrd: world = {
    actors: [],
    tick: () => {
        wrd.actors = wrd.actors.map(act => {
            if (act.health > 0) {
                return randomMove(act, width, height);
            }
            return act;
        });
        visualize(wrd, width, height);
    }
};

// Acteurs
/*wrd.actors.push(
    {
        name: "DINA",
        location: { x: 2, y: 3 },
        send: () => {},
        actions: {},
        mailbox: [],
        health: 100,
        update: a => a,
    },
    {
        name: "KHAOULA",
        location: { x: 6, y: 7 },
        send: () => {},
        actions: {},
        mailbox: [],
        health: 40,
        update: a => a,
    }
);*/

// Boucle en temps réel
setInterval(() => {
    wrd.tick();
}, 400);



export {visualize};