import {position, message, world, actor} from ./struct ;

function position_add_x(a:position, dx:number):position{
    let pos:position = {a.x+dx ; a.y};
    return position;
}

function position_add_y(a:position, dy:number):position{
    let pos:position = {a.x ; a.y+dy};
    return position;
}

console.log(position_add_x({1;1},2))
export {position_add_x};
export {position_add_y};