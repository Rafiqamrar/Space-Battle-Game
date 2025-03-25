import * as terminalKit from 'terminal-kit';
const terminal = terminalKit.terminal;
import { world, actor } from "./struct" ;


function visualize(wrd: world, width: number, height: number): void {
    terminal.clear();
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            let act = wrd.actors.find(a => a.location.x === x && a.location.y === y);
            if (act) {
                terminal.bold.red('X'); 
            } else {
                terminal.white('. '); 
            }
        }
        terminal('\n'); 
    }
}