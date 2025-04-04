import {position, message, world, actor} from "./struct.js" ;

function position_add(a:position, dx:number, dy:number):position{
    const pos:position = {
        x: a.x+dx ,
        y: a.y+dy };
    return pos;
}
export {position_add};
