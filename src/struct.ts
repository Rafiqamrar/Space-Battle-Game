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
    location: position;                                  // Returns the actor location (x,y)
    send: (message : message ) => void;                             // Send a message to an actor
    actions: {
      [key: string]: (a: actor, ...rest: any) => actor;  // The actions that the actor will respond to
    };
    mailbox: message[];
    health: number;
    update: (actor : actor) => actor;                            // Handles the actor list of messages
                                                         // and returns a new updated actor with an empty mailbox
}
export class World {
    actors: GameActor[] = [];
    
    tick() {
        console.log('World tick simulated.');
    }
}

export class GameActor {
    location: position;
    actions: { [key: string]: (a: actor, ...rest: any) => actor; } = {};
    
    constructor(name: string) {
        this.location = { x: 0, y: 0 }; 
    }

    send(message: message) {
        console.log(`Message sent: ${message.key}`);
    }

    update(actor: actor): actor {
        return actor; 
    }
}


export {position , message , world , actor}