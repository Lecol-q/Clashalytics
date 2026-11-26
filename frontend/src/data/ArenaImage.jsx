import {getArenaById} from "./arenaLookUp.js";
import "./ArenaImage.css"

function ArenaImage({ id }) {
    const arena = getArenaById(id);

    if(!arena) return null;

    return (
        <img
            className="arenaIcon"
            src={`/arenas/${arena.arena}.png`}
            alt={arena.name}
        />
    );
}

export default ArenaImage;