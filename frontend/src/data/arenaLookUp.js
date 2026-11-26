import arenas from "./arenas.json";

const arenaMap = new Map(
    arenas.map(arena => [arena.id, arena]));

export function getArenaById(id) {
    return arenaMap.get(Number(id));
}