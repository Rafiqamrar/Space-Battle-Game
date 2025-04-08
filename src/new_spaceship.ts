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
	furnished to do so, subjec	t to the following conditions:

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

import { world, actor, position, message} from "./struct.js";
import { checkCollisions} from "./temp.js";
//console.log(T)
//console.log(T.terminal)



import fs from "fs";
import { make_actor } from "./actor_funcs.js";
import { initRuntime } from "./runtime.js";
const ScreenBuffer = T.ScreenBuffer;
let term: any;

// Buffers
let viewport: any;
const sprites: Record<string, any> = {};

const wld: world = initRuntime();


function fill_sprites(sprites: Record<string, any>, wld: world) {
	wld.actors.forEach(actor => {
		sprites[actor.name] = ScreenBuffer.loadSync('./data/actor.sbuf');
		sprites[actor.name].x = actor.location.x;
		sprites[actor.name].y = actor.location.y;
	});

}


function generateActorSbuf() {
	const sourcePath = './data/actor.txt';
	const targetPath = './data/actor.sbuf';

	if (fs.existsSync(targetPath)) {
		console.log('Fichier actor.sbuf déjà généré.');
		return;
	}

	const content = fs.readFileSync(sourcePath, 'utf8');

	const arrowBuffer = ScreenBuffer.createFromChars({
		attr: { color: 'red', bold: true },
		transparencyChar: ' ',
		transparencyType: ScreenBuffer.TRANSPARENCY
	}, content);

	arrowBuffer.saveSync(targetPath);
	console.log('✔ arrow.sbuf généré avec succès à partir de arrow.txt.');
}

function generateArrowSbuf() {
	const sourcePath = './data/arrow.txt';
	const targetPath = './data/arrow.sbuf';

	if (fs.existsSync(targetPath)) {
		console.log('Fichier arrow.sbuf déjà généré.');
		return;
	}

	const content = fs.readFileSync(sourcePath, 'utf8');

	const arrowBuffer = ScreenBuffer.createFromChars({
		attr: { color: 'cyan', bold: true },
		transparencyChar: ' ',
		transparencyType: ScreenBuffer.TRANSPARENCY
	}, content);

	arrowBuffer.saveSync(targetPath);
	console.log('✔ arrow.sbuf généré avec succès à partir de arrow.txt.');
}

function init(callback: () => void) {
	T.getDetectedTerminal((error: any, detectedTerm: any) => {
		if (error) { throw new Error('Cannot detect terminal.'); }
		term = detectedTerm;

		viewport = new ScreenBuffer({
			dst: term,
			width: Math.min(term.width),
			height: Math.min(term.height - 1),
			y: 2
		});

		createBackground();
		createMainActor();

		term.moveTo.eraseLine.bgWhite.green(1, 1, 'Arrow keys: move the ship - Q/Ctrl-C: Quit\n');
		term.hideCursor();
		term.grabInput();
		term.on('key', inputs2);
		callback();
	});
}

function terminate() {
	term.hideCursor(false);
	term.grabInput(false);
	setTimeout(() => {
		term.moveTo(1, term.height, '\n\n');
		process.exit();
	}, 100);
}

function createBackground() {
	sprites.background = new ScreenBuffer({
		width: viewport.width * 4,
		height: viewport.height,
		noFill: true
	});

	sprites.background.fill({ attr: { color: 'white', bgColor: 'black' } });
	//sprites.planet = ScreenBuffer.loadSync('./data/saturn.sbuf');
	//sprites.nebula = ScreenBuffer.loadSync('./data/nebula.sbuf');

	//createBackgroundStars(sprites.background.width * sprites.background.height * 0.004);
	createBackgroundTrails(sprites.background.width * sprites.background.height * 0.008);
	//createBackgroundPlanets(sprites.background.width * sprites.background.height * 0.0001);
	//createBackgroundNebula(sprites.background.width * sprites.background.height * 0.0003);
}

// apres
function createBackgroundTrails(nTrails: number) {
	for (let i = 0; i < nTrails; i++) {
		const x = Math.floor(Math.random() * sprites.background.width);
		const y = Math.floor(Math.random() * sprites.background.height);
		const length = 3 + Math.floor(Math.random() * 8);

		for (let j = 0; j < length; j++) {
			sprites.background.put({
				x: (x + j) % sprites.background.width,
				y,
				attr: { color: 'gray', bgColor: 'black' }
			}, '-');
		}
	}
}

function createMainActor() {
	sprites.main = ScreenBuffer.loadSync('./data/arrow.sbuf');
	sprites.main.x = 5;
	sprites.main.y = Math.floor(viewport.height / 2 - sprites.main.height / 2);
}

function inputs(key: string) {
	switch (key) {
		case 'UP': sprites.main.y--; break;
		case 'DOWN': sprites.main.y++; break;
		case 'LEFT': sprites.main.x--; break;
		case 'RIGHT': sprites.main.x++; break;
		case 'q':
		case 'CTRL_C': terminate(); break;
	}
}

function inputs2(key) {
    switch (key) {
    case 'UP':
	wld.actors[0].send(wld.actors[0],{ key: "move", params: [0,-2] });
	break;
    case 'DOWN':
	wld.actors[0].send(wld.actors[0], { key: "move", params: [0,2] });
	break;
    case 'LEFT':
	wld.actors[0].send(wld.actors[0], { key: "move", params: [-1,0] });
	break;
    case 'RIGHT':
	wld.actors[0].send(wld.actors[0], { key: "move", params: [1,0] });
	break;
    case 'q':
    case 'CTRL_C':
	terminate();
	break;
    }
}


function nextPosition() {
	sprites.background.x--;
}

function draw() {
	fill_sprites(sprites, wld);
	sprites.background.draw({ dst: viewport, tile: true });

	wld.actors.forEach(actor => {
		sprites[actor.name].draw({ dst: viewport, wrap: 'both'});
	});
	sprites.main.draw({ dst: viewport, blending: true, wrap: 'both' });
	const stats = viewport.draw({ delta: true });

	term.moveTo.eraseLine.bgWhite.green(1, 1,
		'Arrow keys: move the ship - Q/Ctrl-C: Quit - Redraw stats: %d cells, %d moves, %d attrs, %d writes\n',
		stats.cells, stats.moves, stats.attrs, stats.writes);
		
}

function animate() {
    draw();
    const message1 = { key: "move", params: [1,0] };
    checkCollisions(wld);
    wld.actors = wld.actors.filter(actor => actor.health > 0);
    wld.actors = wld.actors.map(actor => actor.update(actor));
    nextPosition();
    setTimeout(animate, 50);
}

generateActorSbuf();
generateArrowSbuf();

init(() => {
	animate();
});

export {viewport};
