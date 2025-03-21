const move = (actor: Actor, dx: number, dy: number): Actor => ({
   ...actor,
   location: { x: actor.location.x + dx, y: actor.location.y + dy }
});

