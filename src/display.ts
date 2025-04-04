// @ts-ignore
import { default as T } from "terminal-kit";
import { actor } from "./struct.js";

export function displayActors(actors: actor[]) {
    const width = 80;
    const height = 24;

    T.terminal.clear();

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const act = actors.find(a => a.location.x === x && a.location.y === y);
            if (act) {
                if (act.name.startsWith("🔫")) {
                    T.terminal.red("• ");
                } else {
                    T.terminal.green(act.name + " ");
                }
            } else {
                T.terminal.white(". ");
            }
        }
        T.terminal("\n");
    }
}
