// @ts-ignore
import { default as T } from "terminal-kit";
import { actor, position } from "./struct.js";  

// Coordonnées des cœurs ❤️
const healthPickups: position[] = [
    { x: 49, y: 5 },
    { x: 28, y: 20 },
    { x: 7, y: 10 }, 
];

export function displayGame(actors: actor[]) {
    const width = 80;
    const height = 24;

    T.terminal.clear();

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const act = actors.find(a => a.location.x === x && a.location.y === y);

            const isHeart = healthPickups.some(h => h.x === x && h.y === y);

            if (act) {
                if (act.name.startsWith("🔫")) {
                    T.terminal.red("• ");
                } else {
                    T.terminal.green(act.name);
                }
            } else if (isHeart) {
                T.terminal.red("❤️");
            } else {
                T.terminal.white(". ");
            }
        }
        T.terminal("\n");
    }
}
