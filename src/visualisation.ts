import { terminal } from 'terminal-kit';
import { world, actor } from "./struct" ;


function visualize(wrd: world, width: number, height: number): void {
    terminal.clear();
    for (const y = 0; y < height; y++) {
        for (const x = 0; x < width; x++) {
            const act = world.actors.find(a => a.location.x === x && a.location.y === y);
            if (act) {
                terminal.bold.red('X'); 
            } else {
                terminal.white('. '); 
            }
        }
        terminal('\n'); 
    }
}