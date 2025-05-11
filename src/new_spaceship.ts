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

import { world, actor, position, message } from "./struct.js";
import { checkCollisions } from "./temp.js";
import { make_projectile, send_func, update_func } from "./moves.js";
import { generateWall } from "./terrain.js";

//console.log(T)
//console.log(T.terminal)



import * as fs from "fs";
import { make_actor, generate_wall } from "./actor_funcs.js";
import { initRuntime } from "./runtime.js";
import { move } from "./moves.js";
export const ScreenBuffer = T.ScreenBuffer;
let term: any;

// Buffers
let viewport: any;
const sprites: Record<string, any> = {};


function fill_sprites(sprites: Record<string, any>, wld: world) {
	wld.actors.forEach(actor => {
		let spritePath = './data/actor.sbuf';

		if (actor.name.includes("projectile")) {
			spritePath = './data/projectile.sbuf';
		} else if (actor.name.startsWith("enemy")) {
			spritePath = './data/enemy.sbuf';
		} else if (actor.name === "wall") {
			spritePath = './data/wall.sbuf';
		} else if (actor.name.includes("BONUS") || actor.name.includes("bonus") || actor.name === "pickup") {
			spritePath = './data/bonus.sbuf';
		}

		const buffer = ScreenBuffer.loadSync(spritePath);
		sprites[actor.name] = buffer;
		sprites[actor.name].x = actor.location.x;
		sprites[actor.name].y = actor.location.y;

		actor.affichage = buffer;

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

	const actorBuffer = ScreenBuffer.createFromChars({
		attr: { color: 'red', bold: true },
		transparencyChar: ' ',
		transparencyType: ScreenBuffer.TRANSPARENCY
	}, content);

	actorBuffer.saveSync(targetPath);
	console.log('✔ actor.sbuf généré avec succès à partir de actor.txt.');
}

function generateEnemySbuf() {
	const sourcePath = './data/enemy.txt';
	const targetPath = './data/enemy.sbuf';

	if (fs.existsSync(targetPath)) {
		console.log('Fichier enemy.sbuf déjà généré.');
		return;
	}

	const content = fs.readFileSync(sourcePath, 'utf8');

	const enemyBuffer = ScreenBuffer.createFromChars({
		attr: { color: 'yellow', bold: true },
		transparencyChar: ' ',
		transparencyType: ScreenBuffer.TRANSPARENCY
	}, content);

	enemyBuffer.saveSync(targetPath);
	console.log('✔ enemy.sbuf généré avec succès à partir de enemy.txt.');
}


function generateBonusSbuf() {
	const sourcePath = './data/bonus.txt';
	const targetPath = './data/bonus.sbuf';

	if (fs.existsSync(targetPath)) {
		console.log('Fichier bonus.sbuf déjà généré.');
		return;
	}

	const content = fs.readFileSync(sourcePath, 'utf8');

	const bonusBuffer = ScreenBuffer.createFromChars({
		attr: { color: 'green', bold: true },
		transparencyChar: ' ',
		transparencyType: ScreenBuffer.TRANSPARENCY
	}, content);

	bonusBuffer.saveSync(targetPath);
	console.log('✔ bonus.sbuf généré avec succès à partir de bonus.txt.');
}

function generateProjectileSbuf() {
	const sourcePath = './data/projectile.txt';
	const targetPath = './data/projectile.sbuf';

	if (fs.existsSync(targetPath)) return;

	const content = fs.readFileSync(sourcePath, 'utf8');
	const buffer = ScreenBuffer.createFromChars({
		attr: { color: 'red', bold: true },
		transparencyChar: ' ',
		transparencyType: ScreenBuffer.TRANSPARENCY
	}, content);

	buffer.saveSync(targetPath);
	console.log('✔ enemy_projectile.sbuf généré avec succès');
}

function generateProjectile2Sbuf() {
	const sourcePath = './data/projectile2.txt';
	const targetPath = './data/projectile2.sbuf';

	if (fs.existsSync(targetPath)) return;

	const content = fs.readFileSync(sourcePath, 'utf8');
	const buffer = ScreenBuffer.createFromChars({
		attr: { color: 'blue', bold: true },
		transparencyChar: ' ',
		transparencyType: ScreenBuffer.TRANSPARENCY
	}, content);

	buffer.saveSync(targetPath);
	console.log('✔ acteur_projectile.sbuf généré avec succès');
}


function generateWallSbuf() {
	const sourcePath = './data/wall.txt';
	const targetPath = './data/wall.sbuf';

	if (fs.existsSync(targetPath)) fs.unlinkSync(targetPath);

	const content = fs.readFileSync(sourcePath, 'utf8');

	const wallBuffer = ScreenBuffer.createFromChars({
		attr: { color: 'magenta', bold: true },
		transparencyChar: ' ',
		transparencyType: ScreenBuffer.TRANSPARENCY,
	}, content);

	wallBuffer.saveSync(targetPath);
	console.log('✔ wall.sbuf régénéré avec succès');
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
		//createMainActor();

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
	//createBackgroundTrails(sprites.background.width * sprites.background.height * 0.008);
	//createBackgroundTrails(sprites.background.width * sprites.background.height * 0.02);
}

function createBackgroundTrails(nTrails: number) {
	const starSymbols = ['.', '+', '*', '✦', '✧', '⋆', '•'];
	const starColors = ['gray', 'white', 'blue', 'magenta', 'cyan'];

	for (let i = 0; i < nTrails; i++) {
		const x = Math.floor(Math.random() * sprites.background.width);
		const y = Math.floor(Math.random() * sprites.background.height);
		const length = 1 + Math.floor(Math.random() * 3);
		const symbol = starSymbols[Math.floor(Math.random() * starSymbols.length)];
		const color = starColors[Math.floor(Math.random() * starColors.length)];

		for (let j = 0; j < length; j++) {
			const char = Math.random() < 0.5 ? symbol : ' ';
			sprites.background.put({
				x: (x + j) % sprites.background.width,
				y,
				attr: { color: color, bgColor: 'black' }
			}, char);
		}
	}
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

const shoot2 = (act: actor): actor => {
	const projectileAffichage = ScreenBuffer.loadSync('./data/enemy.sbuf');
	const projectile = make_actor(
		{ x: act.location.x + 2, y: act.location.y },
		"PROJECTILE_" + Date.now(),
		projectileAffichage

	);
	const LIFETIME = 250;
	projectile.actions = {
		move,
		/*update: (self) => {
			return self.send(self, { key: "move", params: [1, 0] }), self;
			}*/
		update: (self: actor) => {
			const updated = move(self, 1, 0); // avance vers la droite
			const nextClock = updated.clock + 1;

			// Auto-destruction si temps écoulé
			if (nextClock >= LIFETIME) {
				return { ...updated, clock: nextClock, health: -1 };
			}

			return { ...updated, clock: nextClock };
		}

	};
	return projectile;
};

const shoot_bonus = (n: number): actor => {
	const bonusAffichage = ScreenBuffer.loadSync('./data/bonus.sbuf');
	const bonus= make_actor(
		{ x: viewport.width, y: n },
		"BONUS_" + Date.now(),
		bonusAffichage

	);
	const LIFETIME = 350;
	bonus.actions = {
		move,
		/*update: (self) => {
			return self.send(self, { key: "move", params: [1, 0] }), self;
			}*/
		update: (self: actor) => {
			const updated = move(self, -1, 0); // avance vers la droite
			const nextClock = updated.clock + 1;

			// Auto-destruction si temps écoulé
			if (nextClock >= LIFETIME) {
				return { ...updated, clock: nextClock, health: -1 };
			}

			return { ...updated, clock: nextClock };
		}

	};
	return bonus;
};

const spawn_bonus = (world: world) => {
	const spriteHeight = 1; // adapte si besoin (ou: bonusAffichage.height)
	const maxY = viewport.height - spriteHeight;

	const randomY = Math.floor(Math.random() * maxY);

	const bonus = shoot_bonus(randomY);

	world.actors.push(bonus);
};



const shoot3 = (act: actor): actor => {
	const projectileAffichage = ScreenBuffer.loadSync('./data/enemy.sbuf');
	const projectile = make_actor(
		{ x: act.location.x - 2, y: act.location.y },
		"projectile_" + Date.now(),
		projectileAffichage

	);
	const LIFETIME = 40;
	projectile.actions = {
		move,
		/*update: (self) => {
			return self.send(self, { key: "move", params: [1, 0] }), self;
			}*/
		update: (self: actor) => {
			const updated = move(self, -1, 0); // avance vers la droite
			const nextClock = updated.clock + 1;

			// Auto-destruction si temps écoulé
			if (nextClock >= LIFETIME) {
				return { ...updated, clock: nextClock, health: -1 };
			}

			return { ...updated, clock: nextClock };
		}

	};
	return projectile;
};


type InputKey = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT' | 'v' | 'q' | 'CTRL_C' |
	'0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'b' | 'p';


const currentSnapshotIndex = -1;

function inputs2(key: InputKey) {
	switch (key) {
		case 'UP':
			wld.actors[0].send(wld.actors[0], { key: "move", params: [0, -1] });
			break;
		case 'DOWN':
			wld.actors[0].send(wld.actors[0], { key: "move", params: [0, 1] });
			break;
		case 'RIGHT':
			wld.actors[0].send(wld.actors[0], { key: "move", params: [1, 0] });
			break;
		case 'LEFT':
			wld.actors[0].send(wld.actors[0], { key: "move", params: [-1, 0] });
			break;
		case 'v':
			wld.actors.push(shoot2(wld.actors[0]));
			break;
		case 'q':
		case 'CTRL_C':
			terminate();
			break;
		case '0': case '1': case '2': case '3': case '4':
		case '5': case '6': case '7': case '8': case '9':	
			const stepIndex = parseInt(key, 10);
			if (stepIndex < stepSnapshots.length) {
				restoreStep(stepIndex);
			}
			break;
		case 'b': 
			if (currentStep - 1 >= 0) {
				restoreStep(currentStep - 1);
			}
			break;

		case 'p':
			paused = false;
			setTimeout(animate, 50);
			break;
			
	}
}
	


function nextPosition() {
	sprites.background.x--;
}

function nextPosition2() {
	wld.actors.forEach(actor => {
		//if (actor.name=="projectile")
		//actor.location.x++;
		//si la projectile sort de l'écran, on le supprime
		if (actor.location.x > viewport.width || actor.location.x < 0 || actor.location.y > viewport.height || actor.location.y < 0) {
			if ((actor.name === "projectile") || (actor.name.startsWith("projectile_"))) {
				actor.health = -1;
			}
			actor.location.x = actor.location.x % viewport.width;
			actor.location.y = actor.location.y % viewport.height;
		}
	});
}


function generateEnemyProjectile(x: number, y: number): actor {
	return make_projectile(
		{ x, y },
		[-1, 0],
		"projectile",
		40,
		ScreenBuffer.loadSync('./data/projectile.sbuf')
	);
}



function generateEnemy(x: number, y: number): actor {
	const affichage = ScreenBuffer.loadSync('./data/enemy.sbuf');
	const direction = 1;
	let lastDir = direction;

	const enemy: actor = {
		name: "enemy_" + Date.now(),
		location: { x, y },
		health: 10,
		mailbox: [],
		clock: 0,
		history: [],
		affichage,
		actions: {
			update: (self: actor) => {
				let newY = self.location.y + lastDir;
				if (newY < 2 || newY > 40) lastDir *= -1;
				newY = self.location.y + lastDir;
				if (self.clock % 10 === 0) {
					const arrow = generateEnemyProjectile(self.location.x - 1, self.location.y);
					wld.actors.push(arrow);
				}

				return {
					...self,
					location: { ...self.location, y: newY },
					clock: self.clock + 1
				};
			}
		},
		send: send_func,
		update: update_func,
	};
	return enemy;
}

function renderHealthBar(current: number, max: number, width: number): string {
	const ratio = Math.max(0, Math.min(current / max, 1));
	const filled = Math.round(width * ratio);
	const empty = width - filled;

	let color = 'green';
	if (ratio < 0.3) color = 'red';
	else if (ratio < 0.6) color = 'yellow';

	return T.terminal.str
		.bgBlack[color]('█'.repeat(filled)) +
		T.terminal.str.bgBlack(' '.repeat(empty));
}


function draw() {
	fill_sprites(sprites, wld);
	sprites.background.draw({ dst: viewport, tile: true });
	const comp = ScreenBuffer.loadSync('./data/enemy.sbuf');

	wld.actors.forEach(actor => {
		if (!actor.affichage) return;

		actor.affichage.x = actor.location.x;
		actor.affichage.y = actor.location.y;

		if (actor.affichage === comp) {
			actor.affichage.draw({ dst: viewport, blending: true });
		} else {
			actor.affichage.draw({ dst: viewport, wrap: 'both' });
		}
	});

	// sprites.main.draw({ dst: viewport, blending: true, wrap: 'both' });
	const stats = viewport.draw({ delta: true });

	/*term.moveTo.eraseLine.bgWhite.green(1, 1,
		'Arrow keys: move the ship - Q/Ctrl-C: Quit - Redraw stats: %d cells, %d moves, %d attrs, %d writes\n',
		stats.cells, stats.moves, stats.attrs, stats.writes);*/
	const player = wld.actors[0];
	const playerHealth = player.health;
	const gameLevel = 1; 

	const healthBar = renderHealthBar(playerHealth, 100, 20);
	term.moveTo(1, 1);
	term.eraseLine();
	term.bgBlack.white(`❤️ Health: ${playerHealth} `);
	term(healthBar); 
	term.bgBlack.white(`   🚀 Level: ${gameLevel}`);
}

let animationCounter = 0;
function checkNextLevel(world: world) {
	const hasEnemy = world.actors.some(actor => actor.name.startsWith('enemy'));

	if (!hasEnemy) {
		term.clear();
		term.bgBlack();
		term.white();
		term.bold();

		const message = '=== TOUT LES ENNEMIS SONT MORT,PASSAGE AU NIVEAU SUIVANT ===';
		const width = term.width;
		const x = Math.floor((width - message.length) / 2);

		term.moveTo(x, 5, message); 

		term.styleReset();
	}
}



//let animationCounter = 0;

let paused = false;
const stepSize = 37;
const stepSnapshots: actor[][] = [];
let currentStep = 0;



function restoreStep(index: number) {
	if (index >= 0 && index < stepSnapshots.length) {
		wld.actors = stepSnapshots[index].map(a => ({
			...a,
			mailbox: [...a.mailbox],
			history: Array.isArray(a.history) ? [...a.history] : { ...a.history },
			location: { ...a.location },
			send: a.send,
			update: a.update,
			actions: a.actions,
			affichage: a.affichage
		}));

		paused = true;
		currentStep = index;
		stepSnapshots.splice(index + 1);
		animationCounter = index * stepSize + 1;
	}
}




function animate() {
	const hasEnemy = wld.actors.some(actor => actor.name.startsWith('enemy'));

	if (hasEnemy) {

		draw();


		// Mouvement automatique de l’acteur 1 vers acteur 2
		if (wld.actors[1] && wld.actors[2]) {
			wld.actors[1].send(wld.actors[2], { key: "move", params: [0, 1] });
		}

		// Tir des ennemis
		if (animationCounter % 10 === 0) {
			wld.actors.forEach(actor => {
				if (actor.name.startsWith("enemy")) {
					wld.actors.push(shoot3(actor));
				}
			});
		}

		// Apparition bonus
		if (animationCounter % 105 === 0) {
			spawn_bonus(wld);
		}

		checkCollisions(wld);

		// Si le joueur est mort
		if (wld.actors[0].health < 0) {
			terminate();
			return;
		}

		// Mise à jour des acteurs
		wld.actors = wld.actors.filter(actor => actor.health > 0);
		wld.actors = wld.actors.map(actor => actor.update(actor));
		nextPosition();
		nextPosition2();



		for (let i = 0; i < stepSnapshots.length; i++) {
			term.moveTo(25 + i * 4, 2);
			if (i === currentStep) {
				term.bgWhite.black(` ${i} `);
			} else {
				term.bgBlack.green(` ${i} `);
			}
		}

		term.moveTo(1, 3);
		if (paused) {
			term.bgBlack.yellow(`Pause à l'étape ${currentStep} (tick ${animationCounter - 1}) – [p] pour reprendre`);
		} else {
			term.bgBlack.cyan(`Tick : ${animationCounter - 1} | Étape : ${currentStep}`);
		}


		// Fin si plus qu'un acteur
		if (wld.actors.length === 1) {
			terminate();
			return;
		}

		animationCounter++;

		if (animationCounter % stepSize === 1) { 
			const snapshot = wld.actors.map(a => ({
				...a,
				mailbox: [...a.mailbox],
				history: Array.isArray(a.history) ? [...a.history] : { ...a.history },
				location: { ...a.location },
				send: a.send,
				update: a.update,
				actions: a.actions,
				affichage: a.affichage
			}));
			stepSnapshots.push(snapshot);
			currentStep = stepSnapshots.length - 1;
		}


		if (!paused) {
			setTimeout(animate, 50);
		}
		
		//setTimeout(animate, 50);
	} else {
		// Affichage passage de niveau
		term.clear();
		term.bgBlack();
		term.white();
		term.bold();
		const message = '=== TOUS LES ENNEMIS SONT MORTS, PASSAGE AU NIVEAU SUIVANT ===';
		const width = term.width;
		const x = Math.floor((width - message.length) / 2);
		term.moveTo(x, 5, message);
		term.styleReset();
		terminate();
	}
}



generateActorSbuf();
//generateArrowSbuf();
generateEnemySbuf();
generateProjectileSbuf();
generateProjectile2Sbuf();
generateWallSbuf();
generateBonusSbuf();

const acteurAffichage = ScreenBuffer.loadSync('./data/actor.sbuf');


const wld: world = initRuntime();
/*wld.actors.forEach(actor => {
	actor.affichage = acteurAffichage;
});*/

/*const bottomY = 20; 
const wallBottom = generateWall(3, bottomY, 25);
wld.actors.push(...wallBottom);*/


const playerAffichage = ScreenBuffer.loadSync('./data/actor.sbuf');
playerAffichage.fill({ attr: { color: 'magenta', bgColor: 'black' } });

// const pos0: position = { x: 5, y: Math.floor(viewport.height / 2 - playerAffichage.height / 2) };
const pos0: position = { x: 5, y: 15 };
const actor0: actor = make_actor(pos0, "PLAYER");
actor0.affichage = playerAffichage;
wld.actors.unshift(actor0); // à mettre dans la position 0 du tableau, et arreter le jeu des qu'il est mort



init(() => {
	animate();
});

export { viewport, wld, generateEnemy, generateEnemyProjectile };
