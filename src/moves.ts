import {actor} from "./struct.js"


function send(message: Message) {
   if (this.actions[message.key]) {
      this.actions[message.key](this, ...message.params);
   }
},

const move = (act: actor, dx: number, dy: number): actor => ({
   ...act,
   location: { x: act.location.x + dx, y: act.location.y + dy }
});
export {move,send}


