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

/*
// @ts-ignore
import { default as T } from "terminal-kit";

import { world, actor } from "./struct" ;
//console.log(T)
//console.log(T.terminal)


import  fs  from  "fs"; 

function generateArrowSbuf() {
	const sourcePath = './data/arrow.txt' ;
	const targetPath = './data/arrow.sbuf' ;

	if (fs.existsSync(targetPath)) {
		console.log('Fichier arrow.sbuf déjà généré.');
		return;
	}

	const content = fs.readFileSync(sourcePath, 'utf8');

	const arrowBuffer = ScreenBuffer.createFromChars(
		{
			attr: { color: 'cyan', bold: true },
			transparencyChar: ' ',
			transparencyType: ScreenBuffer.TRANSPARENCY
		},
		content
	);

	arrowBuffer.saveSync(targetPath);
	console.log('✔ arrow.sbuf généré avec succès à partir de arrow.txt.');
}

function generateArrowSbuf1() {
	const sourcePath = './data/nebula.txt' ;
	const targetPath = './data/nebula.sbuf' ;

	if (fs.existsSync(targetPath)) {
		console.log('Fichier arrow.sbuf déjà généré.');
		return;
	}

	const content = fs.readFileSync(sourcePath, 'utf8');

	const arrowBuffer = ScreenBuffer.createFromChars(
		{
			attr: { color: 'cyan', bold: true },
			transparencyChar: ' ',
			transparencyType: ScreenBuffer.TRANSPARENCY
		},
		content
	);

	arrowBuffer.saveSync(targetPath);
	console.log('✔ arrow.sbuf généré avec succès à partir de arrow.txt.');
}
function generateArrowSbuf3() {
	const sourcePath = './data/spaceship.txt' ;
	const targetPath = './data/spaceship.sbuf' ;

	if (fs.existsSync(targetPath)) {
		console.log('Fichier arrow.sbuf déjà généré.');
		return;
	}

	const content = fs.readFileSync(sourcePath, 'utf8');

	const arrowBuffer = ScreenBuffer.createFromChars(
		{
			attr: { color: 'cyan', bold: true },
			transparencyChar: ' ',
			transparencyType: ScreenBuffer.TRANSPARENCY
		},
		content
	);

	arrowBuffer.saveSync(targetPath);
	console.log('✔ arrow.sbuf généré avec succès à partir de arrow.txt.');
}

function generateArrowSbuf2() {
	const sourcePath = './data/enemy.txt' ;
	const targetPath = './data/enemy.sbuf' ;

	if (fs.existsSync(targetPath)) {
		console.log('Fichier arrow.sbuf déjà généré.');
		return;
	}

	const content = fs.readFileSync(sourcePath, 'utf8');

	const arrowBuffer = ScreenBuffer.createFromChars(
		{
			attr: { color: 'cyan', bold: true },
			transparencyChar: ' ',
			transparencyType: ScreenBuffer.TRANSPARENCY
		},
		content
	);

	arrowBuffer.saveSync(targetPath);
	console.log('✔ arrow.sbuf généré avec succès à partir de arrow.txt.');
}


let term;
const ScreenBuffer = T.ScreenBuffer ;



// Buffers
let viewport;
const sprites = {};



function init( callback )
{
	T.getDetectedTerminal( function( error , detectedTerm ) {
		
		if ( error ) { throw new Error( 'Cannot detect terminal.' ) ; }
		
		term = detectedTerm ;
		
		viewport = new ScreenBuffer( {
			dst: term ,
			width: Math.min( term.width ) ,
			height: Math.min( term.height - 1 ) ,
			y: 2
		} ) ;
		
		createBackground() ;
		createSpaceship() ;
		createSpaceship1() ;
		
		//term.fullscreen() ;
		term.moveTo.eraseLine.bgWhite.green( 1 , 1 , 'Arrow keys: move the ship - Q/Ctrl-C: Quit\n' ) ;
		term.hideCursor() ;
		term.grabInput() ;
		term.on( 'key' , inputs ) ;
		callback() ;
	} ) ;
}



function terminate()
{
	//term.fullscreen( false ) ;
	term.hideCursor( false ) ;
	term.grabInput( false ) ;
	
	setTimeout( function() {
		term.moveTo( 1 , term.height , '\n\n' ) ;
		process.exit() ;
	} , 100 ) ;
}



function createBackground()
{
    console.log(sprites);
	sprites.background = new ScreenBuffer( {
		width: viewport.width * 4 ,
		height: viewport.height ,
		noFill: true
	} ) ;
	
	sprites.background.fill( { attr: { color: 'white' , bgColor: 'black' } } ) ;
	//sprites.background.fill( { attr: { defaultColor: true , bgDefaultColor: true } } ) ;
	
	/*
	sprites.planet = ScreenBuffer.createFromChars(
		{ attr: { color: 'yellow' , bold: false } , transparencyChar: ' ' } ,
		fs.readFileSync( __dirname + '/data/saturn.txt' )
	) ;
	//*//*
	
	sprites.planet = ScreenBuffer.loadSync( './data/saturn.sbuf' ) ;
	
	
	createBackgroundStars( sprites.background.width * sprites.background.height * 0.004 ) ;
	createBackgroundTrails( sprites.background.width * sprites.background.height * 0.008 ) ;
	createBackgroundPlanets( sprites.background.width * sprites.background.height * 0.0001 ) ;
	sprites.nebula = ScreenBuffer.loadSync('./data/nebula.sbuf');

// Tu peux ajuster ce nombre selon la densité que tu veux :
createBackgroundNebula(sprites.background.width * sprites.background.height * 0.0003);

}



function createBackgroundTrails( nTrails )
{
	let i , j , x , y , length ;
	
	for ( i = 0 ; i < nTrails ; i ++ )
	{
		x = Math.floor( Math.random() * sprites.background.width ) ;
		y = Math.floor( Math.random() * sprites.background.height ) ;
		length = 3 + Math.floor( Math.random() * 8 ) ;
		
		for ( j = 0 ; j < length ; j ++ )
		{
			sprites.background.put( {
				x: ( x + j ) % sprites.background.width ,
				y: y ,
				attr: { color: 'gray' , bgColor: 'black' }
			} , '-' ) ;
		}
	}
}



function createBackgroundStars( nStars )
{
	let i , x , y , c , char;
	const stars = [ '*' , '.' , 'o' , '+' , '°' ];
	
	for ( i = 0 ; i < nStars ; i ++ )
	{
		x = Math.floor( Math.random() * sprites.background.width ) ;
		y = Math.floor( Math.random() * sprites.background.height ) ;
		char = stars[ Math.floor( Math.random() * stars.length ) ] ;
		c = Math.floor( Math.random() * 16 ) ;
		
		sprites.background.put( {
			x: x ,
			y: y ,
			attr: { color: c , bgColor: 'black' }
		} , char ) ;
	}
}



function createBackgroundPlanets( nPlanets )
{
	let i , x , y ;
	
	for ( i = 0 ; i < nPlanets ; i ++ )
	{
		x = Math.floor( Math.random() * sprites.background.width ) ;
		y = Math.floor( Math.random() * sprites.background.height ) ;
		
		sprites.planet.draw( {
			dst: sprites.background ,
			x: Math.floor( x - sprites.planet.width / 2 ) ,
			y: Math.floor( y - sprites.planet.height / 2 ) ,
			blending: true ,
			wrap: 'x'
		} ) ;
	}
}

function createBackgroundNebula(nNebulas) {
	let x, y;

	for (let i = 0; i < nNebulas; i++) {
		x = Math.floor(Math.random() * sprites.background.width);
		y = Math.floor(Math.random() * sprites.background.height);

		sprites.nebula.draw({
			dst: sprites.background,
			x: Math.floor(x - sprites.nebula.width / 2),
			y: Math.floor(y - sprites.nebula.height / 2),
			blending: true,
			wrap: 'x'
		});
	}
}


function createSpaceship()
{*/
	/*
	sprites.spaceship = ScreenBuffer.createFromChars(
		{ attr: { color: 'cyan' , bold: true } , transparencyChar: '#' , transparencyType: ScreenBuffer.TRANSPARENCY } ,
		fs.readFileSync( __dirname + '/data/spaceship1.txt' )
	) ;
	*//*
	
	//sprites.spaceship = ScreenBuffer.loadSync( './data/spaceship1.sbuf' ) ;
	sprites.spaceship = ScreenBuffer.loadSync( './data/arrow.sbuf' ) ;
	
	sprites.spaceship.x = 3 ;
	sprites.spaceship.y = Math.floor( viewport.height / 2 - sprites.spaceship.height / 2 ) ;
}
/*
function createSpaceship1()
{
	/*
	sprites.spaceship = ScreenBuffer.createFromChars(
		{ attr: { color: 'cyan' , bold: true } , transparencyChar: '#' , transparencyType: ScreenBuffer.TRANSPARENCY } ,
		fs.readFileSync( __dirname + '/data/spaceship1.txt' )
	) ;
	*/
	/*
	//sprites.spaceship = ScreenBuffer.loadSync( './data/spaceship1.sbuf' ) ;
	sprites.spaceship1 = ScreenBuffer.loadSync( './data/enemy.sbuf' ) ;
	
	sprites.spaceship1.x = 45 ;
	sprites.spaceship1.y = Math.floor( viewport.height / 2 - sprites.spaceship.height / 2) ;
}

function inputs( key )
{
	switch ( key )
	{
		case 'UP' :
			sprites.spaceship.y -- ;
			break ;
		case 'DOWN' :
			sprites.spaceship.y ++ ;
			break ;
		case 'LEFT' :
			sprites.spaceship.x -- ;
			break ;
		case 'RIGHT' :
			sprites.spaceship.x ++ ;
			break ;
		case 'q':
		case 'CTRL_C':
			terminate() ;
			break ;
	}
}



function nextPosition()
{
	sprites.background.x -- ;
}



let frames = 0 ;

function draw()
{
	sprites.background.draw( { dst: viewport , tile: true } ) ;
	sprites.spaceship.draw( { dst: viewport , blending: true , wrap: 'both' } ) ;
	sprites.spaceship1.draw( { dst: viewport , blending: true , wrap: 'both' } ) ;
	const stats = viewport.draw( { delta: true } ) ;
	//var stats = viewport.draw() ;
	
	term.moveTo.eraseLine.bgWhite.green( 1 , 1 ,
		'Arrow keys: move the ship - Q/Ctrl-C: Quit - Redraw stats: %d cells, %d moves, %d attrs, %d writes\n' ,
		stats.cells , stats.moves , stats.attrs , stats.writes
	) ;
	
	frames ++ ;
}

function moveEnemyOpposite() {
		sprites.spaceship1.x--;  // L'ennemi se déplace vers la gauche
}

function animate()
{
	moveEnemyOpposite();
	draw() ;
	nextPosition() ;
	setTimeout( animate , 50 ) ;
}


generateArrowSbuf();
generateArrowSbuf1();
generateArrowSbuf2();

init(function () {
	animate();
});

*/