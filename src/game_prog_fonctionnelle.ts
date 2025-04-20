import { position, message, world, actor } from "./struct.js";
import { make_actor } from "./actor_funcs.js";
import { move, make_projectile, collide, update_func, send_func, detect_collisions, pickup, checkPickupConditions, position_add } from "./moves.js";
import { checkCollisions } from "./temp.js";
import { shoot } from "./runtime.js";

console.log("commented code "); 
/*
function renderWorld(world: world): void {
    const worldDiv = document.getElementById("world");

    if (!worldDiv) {
        console.error("Element with ID 'world' not found in the DOM.");
        return;
    }

    worldDiv.innerHTML = ""; // Nettoyer la scène à chaque mise à jour

    console.log("Rendering actors:", world.actors); // Log pour vérifier les acteurs

    for (const actor of world.actors) {
        if (!actor.location || actor.location.x === undefined || actor.location.y === undefined) {
            console.warn("Actor has invalid location:", actor);
            continue;
        }

        const actorDiv = document.createElement("div");
        actorDiv.className = "actor";
        actorDiv.style.position = "absolute"; // Positionnement absolu pour placer les acteurs
        actorDiv.style.left = `${actor.location.x * 40}px`; // Mise à l'échelle des coordonnées
        actorDiv.style.top = `${actor.location.y * 40}px`;
        actorDiv.textContent = actor.name ? actor.name[0] : "?"; // Afficher la première lettre du nom ou "?" si le nom est manquant
        worldDiv.appendChild(actorDiv);
    }
}*/
/*
// Fonction pour créer et afficher les acteurs dans le DOM
function renderWorld(world: world) {
    const worldElement = document.getElementById('world');
    if (worldElement) {
        worldElement.innerHTML = ''; // Réinitialiser le conteneur
        
        // Log des acteurs pour débogage
        console.log("Actors in world:", world.actors);
        
        world.actors.forEach(actor => {
            if (!actor.location || actor.location.x === undefined || actor.location.y === undefined) {
                console.warn("Actor has invalid location:", actor);
                return;
            }

            const actorElement = document.createElement('div');
            actorElement.classList.add('actor');
            actorElement.id = `actor-${actor.name}`;
            actorElement.style.left = `${actor.location.x * 40}px`; // Positionnement avec mise à l'échelle
            actorElement.style.top = `${actor.location.y * 40}px`;  // Positionnement avec mise à l'échelle
            actorElement.textContent = actor.name[0] || '?'; // Afficher la première lettre du nom
            worldElement.appendChild(actorElement);
        });
    }
}

// Simuler un tick (mise à jour du monde)
function simulateTick(world: world): void {
    world.tick(); // Simuler un tick du monde
    checkCollisions(world); // Vérifier les collisions
    world.actors = world.actors.filter(actor => actor.health > 0); // Supprimer les acteurs morts
    renderWorld(world); // Réafficher le monde après le tick
}

// Fonction récursive pour simuler plusieurs ticks (par exemple pour les tests)
function runtime(world: world, ticks: number) {
    if (ticks === 0) {    
        return;
    }
    console.log(`Tick ${world.actors[0].clock + 1} :`);
    simulateTick(world); // Simuler un tick
    runtime(world, ticks - 1); // Appel récursif pour simuler le prochain tick
}

// Initialiser le monde
const world: world = {
    actors: [],
    tick: () => {
        world.actors.forEach(actor => {
            const message = { key: "tick", params: [] };
            actor.mailbox.push(message); // Ajouter un message "tick" à chaque acteur
        });
        world.actors = world.actors.map(actor => actor.update(actor)); // Mettre à jour les acteurs
    }
};

// Créer les acteurs
const actor1: actor = make_actor({ x: 2, y: 2 }, "Actor 1", 100); // Déplacer actor1 à une position visible
const actor2: actor = make_actor({ x: 5, y: 5 }, "Actor 2", 100);
const actor3: actor = make_actor({ x: 10, y: 10 }, "Actor 3", 100);

// Ajouter les acteurs au monde
world.actors.push(actor1, actor2, actor3);

// Fonction pour gérer les mouvements via les touches fléchées
document.addEventListener("keydown", (e) => {
    let dx = 0, dy = 0;

    switch (e.key) {
        case "ArrowUp": dy = -1; break;
        case "ArrowDown": dy = 1; break;
        case "ArrowLeft": dx = -1; break;
        case "ArrowRight": dx = 1; break;
    }

    if (dx !== 0 || dy !== 0) {
        // Déplacer l'acteur principal (actor1) avec la direction appropriée
        actor1.location.x += dx;
        actor1.location.y += dy;
        simulateTick(world); // Simuler un tick et réafficher le monde
    }
});
window.onload = () => {
    console.log("DOM chargé !");
    renderWorld(world); // si 'world' est bien dans le scope ici
  };

// Afficher le monde pour la première fois
//renderWorld(world);
//simulateTick(world); // Simulate a tick to display the actors in the game container
*/