import {actor, message} from "./struct.js"

const move = (act: actor, dx: number, dy: number): actor => ({
   ...act,
   location: { x: act.location.x + dx, y: act.location.y + dy }
});
export {move,send}


