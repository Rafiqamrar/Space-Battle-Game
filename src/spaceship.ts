#!/usr/bin/env node
/*
	The Cedric's Swiss Knife (CSK) - CSK terminal demo
	
	Copyright (c) 2009 - 2014 Cédric Ronvel 
	
	The MIT License (MIT)
	
	Permission is hereby granted, free of charge, to any person obtaining a copy
	of this software and associated documentation files (the "Software"), to deal
	in the Software without restriction, including without limitation the rights
	to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
	copies of the Software, and to permit persons to whom the Software is
	furnished to do so, subject to the following conditions:

	The above copyright notice and this permission notice shall be included in all
	copies or substantial portions of the Software.

	THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
	IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
	FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
	AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
	LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
	OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
	SOFTWARE.
*/


// @ts-ignore
import { default as T } from "terminal-kit";

import { world, actor, position } from './struct';
import { make_actor, generate_enemy } from './actor_funcs';
import { checkCollisions } from './temp';
import { runtime, initRuntime } from './runtime';
import { make_projectile, shoot } from './moves';
//console.log(T)
//console.log(T.terminal)


import * as fs from "fs";
let viewport: any;
const sprites: any = {};
const new_actors_buffer: actor[] = [];
let term :any;
const ScreenBuffer = T.ScreenBuffer ;



// Fonction d'initialisation de l'écran du terminal
function init(callback: () => void) {
        viewport = new ScreenBuffer({
            dst: term,
            width: Math.min(term.width),
            height: Math.min(term.height - 1),
            y: 2
        });

        createBackground();
        createSpaceship();
        createEnemySpaceship();
        createWall();
        createNebula();

        term.moveTo.eraseLine.bgWhite.green(1, 1, 'Arrow keys: move the ship - Q/Ctrl-C: Quit\n');
        term.hideCursor();
        term.grabInput();
        term.on('key', inputs); // Capter les touches du clavier

        callback();
}

// Fonction pour quitter le jeu
function terminate() {
    term.hideCursor(false);
    term.grabInput(false);
    setTimeout(function () {
        term.moveTo(1, term.height, '\n\n');
        process.exit();
    }, 100);
}

// Création de l'arrière-plan
function createBackground() {
    sprites.background = new ScreenBuffer({
        width: viewport.width * 4,
        height: viewport.height,
        noFill: true
    });

    sprites.background.fill({ attr: { color: 'white', bgColor: 'black' } });
    sprites.planet = loadScreenBuffer('./data/saturn.txt');  // Charger le fichier Saturn
    createBackgroundStars(sprites.background.width * sprites.background.height * 0.004);
}

// Fonction pour charger un ScreenBuffer à partir d'un fichier .txt
function loadScreenBuffer(filePath: string): T.ScreenBuffer {
    const content = fs.readFileSync(filePath, 'utf8');
    return ScreenBuffer.createFromChars({
        attr: { color: 'cyan', bold: true },
        transparencyChar: ' ',
        transparencyType: ScreenBuffer.TRANSPARENCY
    }, content);
}

// Création des étoiles
function createBackgroundStars(nStars: number) {
    const stars = ['*', '.', 'o', '+', '°'];
    for (let i = 0; i < nStars; i++) {
        const x = Math.floor(Math.random() * sprites.background.width);
        const y = Math.floor(Math.random() * sprites.background.height);
        const char = stars[Math.floor(Math.random() * stars.length)];
        const c = Math.floor(Math.random() * 16);
        sprites.background.put({ x, y, attr: { color: c, bgColor: 'black' } }, char);
    }
}

// Création du vaisseau du joueur
function createSpaceship() {
    sprites.spaceship = loadScreenBuffer('./data/player.txt'); // Charger le fichier player.txt
    sprites.spaceship.x = 3;
    sprites.spaceship.y = Math.floor(viewport.height / 2 - sprites.spaceship.height / 2);
}

// Création du vaisseau ennemi
function createEnemySpaceship() {
    sprites.spaceship1 = loadScreenBuffer('./data/enemy.txt'); // Charger le fichier enemy.txt
    sprites.spaceship1.x = 45;
    sprites.spaceship1.y = Math.floor(viewport.height / 2 - sprites.spaceship.height / 2);
}

// Création des murs
function createWall() {
    sprites.wall = loadScreenBuffer('./data/wall.txt'); // Charger le fichier wall.txt
    sprites.wall.x = 20;
    sprites.wall.y = Math.floor(viewport.height / 2 - sprites.wall.height / 2);
}

// Création de la nébuleuse
function createNebula() {
    sprites.nebula = loadScreenBuffer('./data/nebula.txt'); // Charger le fichier nebula.txt
    sprites.nebula.x = 60;
    sprites.nebula.y = Math.floor(viewport.height / 2 - sprites.nebula.height / 2);
}

function shootHandler() {
    const player = world.actors[0];  // Le joueur est l'acteur à l'index 0
    shoot(player, 1, 0);  // Appeler la fonction shoot pour tirer
}

// Gestion des entrées clavier pour déplacer le vaisseau
function inputs(key: string) {
    const player = world.actors[0];  // Le joueur est l'acteur à l'index 0
    switch (key) {
        case 'UP':
            player.send(player, { key: "move", params: [0, -1] });
            break;
        case 'DOWN':
            player.send(player, { key: "move", params: [0, 1] });
            break;
        case 'LEFT':
            player.send(player, { key: "move", params: [-1, 0] });
            break;
        case 'RIGHT':
            player.send(player, { key: "move", params: [1, 0] });
            break;
		case ' ':
			shootHandler();  // Appeler la fonction shoot pour tirer
            break;
        case 'q':
        case 'CTRL_C':
            terminate();
            break;
    }
}


// Mise à jour de l'affichage
function draw() {
    sprites.background.draw({ dst: viewport, tile: true });
    sprites.spaceship.draw({ dst: viewport, blending: true, wrap: 'both' });
    sprites.spaceship1.draw({ dst: viewport, blending: true, wrap: 'both' });
    sprites.wall.draw({ dst: viewport, blending: true, wrap: 'both' });
    sprites.nebula.draw({ dst: viewport, blending: true, wrap: 'both' });

    const stats = viewport.draw({ delta: true });
    term.moveTo.eraseLine.bgWhite.green(1, 1, 'Arrow keys: move the ship - Q/Ctrl-C: Quit\n');
}

// Fonction pour gérer l'animation des ennemis et du joueur
function animate() {
    moveEnemy(); // Déplace l'ennemi
    draw();  // Redessine l'arrière-plan et les acteurs
    nextPosition();  // Gère le défilement du fond
    setTimeout(animate, 100);  // Répète chaque 100ms
}

// Déplacement de l'ennemi
function moveEnemy() {
    sprites.spaceship1.x--;  // L'ennemi se déplace à gauche
}

// Gérer le défilement du fond
function nextPosition() {
    sprites.background.x--;
}

// Initialisation du monde et exécution du jeu
const world = initRuntime();
init(() => {
    animate();
    runtime(world, 10);  // Lancer le `runtime` sur 10 ticks
});