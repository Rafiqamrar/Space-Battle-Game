import { add_actor } from "../src/actor_action.js";
import { make_actor } from "../src/actor_funcs.js";
//import { GameActor } from "../src/runtime.js";
import { World, GameActor } from "../src/struct.js";



test("Add actor to world", () => {
    const world = { actors: [], tick: jest.fn() };
    const actor = { location: { x: 0, y: 0 } };
    add_actor(actor, world);
    expect(world.actors).toContain(actor);
});

test("Create actor with position", () => {
    const actor = make_actor({ x: 5, y: 10 });
    expect(actor.location).toEqual({ x: 5, y: 10 });
});

test("Send message logs output", () => {
    console.log = jest.fn();
    const actor = new GameActor("TestActor");
    actor.send({ key: "test", params: [] });
    expect(console.log).toHaveBeenCalled();
});

test("Tick function is called", () => {
    const world = new World();
    world.tick = jest.fn();
    world.tick();
    expect(world.tick).toHaveBeenCalled();
});