import {getLeagueById} from "./leagueLookUp.js";
import "./LeagueData.css"
function LeagueData({ id }) {
    const league = getLeagueById(id);

    if(!league) return null;

    return (
        <img
            className="leagueIcon"
            src={league.image}
            alt={league.name}
        />
    )

}

export default LeagueData
