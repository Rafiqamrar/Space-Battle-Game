import { actor, message, position } from "./struct.js";


/**
 * Calcule une nouvelle position à partir d’une position initiale et d’un déplacement.
 *
 * @param a Position de départ.
 * @param dx Déplacement en X.
 * @param dy Déplacement en Y.
 * @returns Nouvelle position après déplacement.
 */
function position_add(a: position, dx: number, dy: number): position {
  const pos: position = {
    x: (a.x + dx),
    y: (a.y + dy)
  };
  return pos;
}


/**
 * Action de déplacement d’un acteur : retourne une copie avec une position mise à jour.
 *
 * @param act L’acteur à déplacer.
 * @param dx Déplacement horizontal.
 * @param dy Déplacement vertical.
 * @returns Un nouvel acteur déplacé.
 */
const move = (act: actor, dx: number, dy: number): actor => ({
  ...act,
  location: position_add(act.location, dx, dy)
});


/**
 * Augmente la santé d’un acteur sans dépasser 200.
 *
 * @param a L’acteur recevant des points de vie.
 * @param amount Le nombre de points de vie à ajouter.
 * @returns Un nouvel acteur avec santé mise à jour.
 */
function pickup(a: actor, amount: number): actor {
  const newHealth = Math.min(200, a.health + amount);
  return { ...a, health: newHealth };
}

/**
 * Vérifie si un acteur remplit les conditions pour recevoir un bonus de santé.
 *
 * @param a L’acteur à tester.
 * @returns Un acteur avec sa santé augmentée si conditions remplies.
 */
function checkPickupConditions(a: actor): actor {
  if (a.location.x % 7 === 0 && a.location.y % 4 === 0) {
    return pickup(a, 30);
  }
  if (a.health <= 5) {
    return pickup(a, 10);
  }
  return a;
}

/**
 * Applique des dégâts à un acteur.
 *
 * @param actor L’acteur ciblé.
 * @param damage Le nombre de points de vie à retirer.
 * @returns Un nouvel acteur avec la santé réduite.
 */
const collide = (actor: actor, damage: number): actor => ({
  ...actor,
  health: actor.health - damage
});

/**
 * Met à jour un acteur en traitant sa boîte aux lettres, son horloge et son historique.
 * Applique les actions associées à chaque message si elles existent.
 *
 * @param act L'acteur à mettre à jour.
 * @returns Un nouvel acteur mis à jour.
 */

function lazyFilterAliveActors(actors: actor[]): () => actor[] {
  return () =>
    actors.filter(actor => actor.health > 0);
}

function update_func(act: actor): actor {
  const initial: actor = {
    ...act,
    mailbox: [],
    history: { ...act.history, [act.clock]: act.mailbox },
    clock: act.clock + 1
  };

  const updatedAfterMessages = act.mailbox.reduce((acc, msg) => {
    const action = act.actions[msg.key];
    return typeof action === "function"
      ? action(acc, ...msg.params)
      : acc;
  }, initial);

  const updatedFinal = typeof updatedAfterMessages.actions.update === "function"
    ? updatedAfterMessages.actions.update(updatedAfterMessages)
    : updatedAfterMessages;

  return checkPickupConditions(updatedFinal);
}


/**
 * Ajoute un message à la boîte aux lettres d’un acteur.
 * Fonction impérative (non fonctionnelle) : modifie l’acteur en place.
 *
 * @param act1 L’acteur recevant le message.
 * @param msg Le message à ajouter.
 */

function send_func(act1: actor, msg: message): void {
  act1.mailbox.push(msg);
}

/** 
 * Calcule le déterminant d’une matrice 2x2.
 *
 * @param a Coefficient ligne 1 colonne 1.
 * @param b Coefficient ligne 1 colonne 2.
 * @param c Coefficient ligne 2 colonne 1.
 * @param d Coefficient ligne 2 colonne 2.
 * @returns Le déterminant ad - bc.
 */
function det(a: number, b: number, c: number, d: number): number {
  return a * d - b * c;
}


/**
 * Détermine si deux segments [p1,p2] et [p3,p4] s’intersectent.
 *
 * @param p1 Premier point du segment 1.
 * @param p2 Deuxième point du segment 1.
 * @param p3 Premier point du segment 2.
 * @param p4 Deuxième point du segment 2.
 * @returns Vrai si les segments s’intersectent, faux sinon.
 */

function doIntersect(p1: position, p2: position, p3: position, p4: position): boolean {
  // Calcul des coefficients du système
  const dx1 = p2.x - p1.x;
  const dx2 = p4.x - p3.x;
  const dy1 = p2.y - p1.y;
  const dy2 = p4.y - p3.y;
  const detA = det(dx1, -dx2, dy1, -dy2);
  const detT = det(p3.x - p1.x, -dx2, p3.y - p1.y, -dy2);
  const detS = det(dx1, p3.x - p1.x, dy1, p3.y - p1.y);
  if (detA === 0) return false;
  // Résolution pour t et s
  const t = detT / detA;
  const s = detS / detA;
  // Vérification si t et s sont dans [0, 1]
  return t >= 0 && t <= 1 && s >= 0 && s <= 1;
}

/**
 * Vérifie si deux segments définis par des tableaux de positions s’intersectent.
 *
 * @param p1 Tableau [début, fin] du premier segment.
 * @param p2 Tableau [début, fin] du deuxième segment.
 * @returns Vrai si les segments s’intersectent.
 */
function is_interssected(p1: position[], p2: position[]) {
  return doIntersect(p1[0], p1[1], p2[0], p2[1]);
}

/**
 * Transforme un tableau de coordonnées [x, y] en objet position.
 *
 * @param position Tableau de deux entiers [x, y].
 * @returns Un objet { x, y }.
 */
function transform(position: number[]) {
  return { x: position[0], y: position[1] };
}



/**
 * Détecte dynamiquement les collisions basées sur l'intersection des trajectoires de déplacement.
 * @param actors Liste des acteurs à analyser.
 * @returns Les noms des acteurs en collision potentielle.
 */
function detect_collisions_dynamicly(actors: actor[]): string[] {
  const pairs = actors.flatMap((a1, i) =>
    actors.slice(i + 1).map(a2 => [a1, a2] as [actor, actor])
  );

  const collided = pairs.filter(([a1, a2]) => {
    const move1 = a1.mailbox.find(item => item.key === "move");
    const move2 = a2.mailbox.find(item => item.key === "move");

    if (!move1 || !move2) return false;

    return is_interssected(
      [a1.location, transform(move1.params)],
      [a2.location, transform(move2.params)]
    );
  });

  const names = collided.flatMap(([a1, a2]) => [a1.name, a2.name]);
  return Array.from(new Set(names));
}

/**
 * Détecte les collisions d'acteurs partageant la même position.
 * @param actors Liste des acteurs.
 * @returns Tableau des noms d'acteurs en collision.
 */


function detect_collisions(actors: actor[]): string[] {
  const result = actors.reduce<{ positions: Record<string, string>, collided: Set<string> }>((acc, actor) => {
    const key = `${actor.location.x},${actor.location.y}`;
    if (acc.positions[key]) {
      acc.collided.add(actor.name);
      acc.collided.add(acc.positions[key]);
    } else {
      acc.positions[key] = actor.name;
    }
    return acc;
  }, { positions: {}, collided: new Set() });

  return Array.from(result.collided);
}




export { move, collide, update_func, send_func, detect_collisions, pickup, checkPickupConditions, lazyFilterAliveActors, position_add };


