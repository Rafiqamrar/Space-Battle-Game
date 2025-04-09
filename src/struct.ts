type position = {
    x : number ; 
    y : number ; 
}


type message = {
    key : string ; 
    params : number[] ; 
}


type world ={
    actors : actor[] ; 
    tick : ()=>void ; 
}

type actor = {
    name: string;
    location: position;                                  // Returns the actor location (x,y)
    send: (target: actor,message : message ) => void;                             // Send a message to an actor
    actions: {
      [key: string]: (a: actor, ...rest: any) => actor;  // The actions that the actor will respond to
    };
    mailbox: message[];
    history : { [key: number]: message[] } ;

    health: number;
    clock : number; // what time is it ? (the number of ticks played so far)
    update: (actor : actor) => actor;                            // Handles the actor list of messages                                                    // and returns a new updated actor with an empty mailbox
    affichage: any;
}




// La classe World représente l'ensemble du monde du jeu contenant les acteurs et la logique du jeu(par exemple : l'ajout des acteurs et l'envoie du message tick aux autres acteurs)
/*export class World {
    actors: GameActor[] = [];
    addActor(actor: GameActor) {
        this.actors.push(actor);
    }
  //  this.actors.push(new GameActor('Actor1', { x: 1, y: 2 }));
    tick() {
        console.log('World tick simulated.');
        this.actors.forEach(actor => {
            const message = { key: "tick", params: [] };
            actor.mailbox.push(message); 
        });
    }
}

export class GameActor {
    location: position;
    mailbox: message[] = [];
    health: number;
    actions: { [key: string]: (actor: actor, ...rest: any) => actor };
    update: (actor : actor) => actor; 

    constructor(public name: string, x: number, y: number, health: number) {
        this.location = { x, y };
        this.health = health;
        this.actions = {};
        this.update = (actor) => {
            processMessages(actor); // fonction dans le fichier runtime.ts
            actor.mailbox = []; 
            return actor;
        };
    }
    send(target: GameActor, message: message) {
        target.mailbox.push(message);
        console.log(`Message sent from ${this.name} to ${target.name}: ${message.key}`);
    }
    
}*/


export {position , message , world , actor};

/*const actor1 = new GameActor("Actor 1", 0, 0, 100);
const actor2 = new GameActor("Actor 2", 10, 10, 80);

const message = { key: "msg1", content: "Hello!" };

actor1.send(message);*/
