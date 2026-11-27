import {getBadgeById} from "./clanBadgeLookUp.js";
import "./BadgeImage.css"

function BadgeImage({ id }) {
    const badge = getBadgeById(id);

    if(!badge) {
        return <img className="clanBadge" src="/badges/no_clan.png" alt="No Clan"/>
    }

    return (
        <img
            className="clanBadge"
            src={`/badges/${badge.name}.png`}
            alt={badge.name}
        />
    );
}

export default BadgeImage;