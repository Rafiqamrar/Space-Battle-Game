import {position, message, world, actor} from "./struct.js" ;
import {viewport} from "./new_spaceship.js" ;

function position_add(a:position, dx:number, dy:number):position{
    const pos:position = {
        x: (a.x+dx) % viewport.width ,
        y: (a.y+dy) % viewport.height };
    return pos;
}
export {position_add};
