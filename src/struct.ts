// Structure de position 
type position = {
    x : number ; 
    y : number ; 
}


// Structure de message 
type message = {
    key : string ; 
    params : number[] ; 
}


// Structure du monde (liste d’acteurs et horloge)
type world ={
    actors : actor[] ; 
    tick : ()=>void ; 
}


// Structure d’un acteur
type actor = {
    name: string;
    location: position;                                 
    send: (target: actor,message : message ) => void;  // Send a message to an actor
    actions: {
      [key: string]: (a: actor, ...rest: any) => actor;  // The actions that the actor will respond to
    };
    mailbox: message[];
    history : { [key: number]: message[] } ;

    health: number;
    clock : number; // (the number of ticks played so far)
    update: (actor : actor) => actor;  // Handles the actor list of messages                                                    // and returns a new updated actor with an empty mailbox
    affichage: any;
}


export {position , message , world , actor};

