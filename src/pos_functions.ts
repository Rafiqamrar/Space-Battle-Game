import {position, message, world, actor} from "./struct" ;

function position_add_x(a:position, dx:number):position{
    let pos:position = {
        x:a.x+dx ,
        y: a.y };
    return pos;
}

function position_add_y(a:position, dy:number):position{
    let pos:position = {
        x:a.x , 
        y:a.y+dy };
    return pos;
}

console.log(position_add_x({x:1,y:1},2))
export {position_add_x, position_add_y};
