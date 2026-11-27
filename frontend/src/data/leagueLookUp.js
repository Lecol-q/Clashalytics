import leagues from "./leagues.json";

const leagueMap = new Map(
    leagues.map(league => [league.leagueNumber, league]));

export function getLeagueById(id) {
    return leagueMap.get(Number(id));
}