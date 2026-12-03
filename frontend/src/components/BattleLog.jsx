import "./BattleLog.css";
import React from "react";
import trophyIcon from "../assets/trophy.png";
import blueCrown from "../assets/blue_crown.png";
import redCrown from "../assets/red_crown.png";
import KingScared from "../assets/KingScared.png"
import BadgeImage from "../data/BadgeImage.jsx";
import GameModes from "../data/gamemodes.json"

function BattleLog({battlelog}) {
    const battles = battlelog?.battleLog || [];

    if (battles.length === 0) {
        return (
            <div className="battleLog emptyBattleLog">
                <img
                    src={KingScared}
                    alt="Clash Royale King"
                    className="emptyBattleImage"
                />
                <h2>No Matches Played</h2>
                <p>There are no recent battles to display.</p>
            </div>
        );
    }

    function battleResult(userTeam, opponent) {
        if (userTeam.crowns > opponent.crowns) {
            return "Victory";
        } else if (userTeam.crowns < opponent.crowns) {
            return "Defeat";
        } else {
            return "Draw";
        }
    }

    function trophySign(userTeam, opponent) {
        if (battleResult(userTeam, opponent) === "Victory" || battleResult(userTeam, opponent) === "Draw") {
            return "+";
        }
    }

    function gameModeType(type) {
        return GameModes[type] ?? "Unknown Mode"
    }

    return (
        <div className="battleLog">
            {battles.map((battle, index) => {
                const userTeam = battle.team?.[0];
                const opponent = battle.opponent?.[0];
                const type = battle.type;
                return (
                    <div className={`battleCard ${battleResult(userTeam, opponent).toLowerCase()}`} key={index}>

                        {/* battle heading */}
                        <div className="gameHeading">
                            <span>{gameModeType(type)}</span>

                            <span className="battleScore">
                                <img className="blueCrown" src={blueCrown}/>

                                <span>{userTeam.crowns} {battleResult(userTeam, opponent)} {opponent.crowns}</span>

                                <img className="redCrown" src={redCrown}/>
                            </span>

                            {battle.gameMode?.id === 72000006 && (
                            <span className="trophies">
                                <img className="trophyIcon" src={trophyIcon}/>
                                {trophySign(userTeam, opponent)}
                                {userTeam.trophyChange}
                            </span>
                            )}
                        </div>
                        {/* player information*/}
                        <div className="battlePlayers">
                            <div className="battleUser">
                                <h3>{userTeam?.name}</h3>

                                <div className="battleClanInfo">
                                    <BadgeImage id={userTeam.clan?.badgeId}/>
                                    <span>{userTeam?.clan?.name ?? "No Clan"}</span>
                                </div>
                                <div className="deck-grid">
                                    {userTeam.cards.map((card) => (
                                        <div className="battleDeckCard" key={card.id}>
                                            <img
                                                src={card.iconUrls?.medium}
                                                alt={card.name}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="battleOpponent">
                                <h3>{opponent?.name}</h3>
                                <div className="battleClanInfo">
                                    <BadgeImage id={opponent.clan?.badgeId}/>
                                    <span>{opponent?.clan?.name ?? "No Clan"}</span>
                                </div>
                                <div className="deck-grid">
                                    {opponent.cards.map((card) => (
                                        <div className="battleDeckCard" key={card.id}>
                                            <img
                                                src={card.iconUrls?.medium}
                                                alt={card.name}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default BattleLog;