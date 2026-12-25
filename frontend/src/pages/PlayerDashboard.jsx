import {useEffect, useState} from "react";
import {useParams, useOutletContext} from "react-router-dom";
import PlayerStats from "../components/PlayerStats.jsx";
import CurrentDeck from "../components/CurrentDeck.jsx";
import BattleLog from "../components/BattleLog.jsx";
import PlayerBanner from "../components/PlayerBanner.jsx";
import "./PlayerDashboard.css"
import PlayerDashboardSkeleton from "../components/PlayerDashboardSkeleton.jsx";
import Collection from "../components/Collection.jsx";

function PlayerDashboard() {
    const {tag} = useParams();

    const {
        loggedInUser,
        savedPlayers,
        savePlayer,
        removePlayer
    } = useOutletContext();

    const [playerStats, setPlayerStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [View, setView] = useState("Overview")

    const getTrophyChartData = () => {
        const battles = playerStats?.battleLog?.battleLog || [];

        const recentBattles = [...battles]
            .reverse()
            .filter(battle => battle.gameMode?.id === 72000006);

        let totalTrophies = 0;

        return recentBattles.map((battle, index) => {
            totalTrophies += battle.team?.[0]?.trophyChange ?? 0;

            return {
                battle: index + 1,
                trophies: totalTrophies
            };
        });
    };

    const chartData = getTrophyChartData();

    const isPlayerSaved = savedPlayers.some(
        (player) => player.savedTag === playerStats?.tag
    );

    useEffect(() => {
        const fetchPlayerStats = async () => {
            try {
                setLoading(true);
                setError(null);

                const url = `${import.meta.env.VITE_API_URL}/stats?tag=${encodeURIComponent(tag)}`;

                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`);
                }

                const data = await response.json();
                setPlayerStats(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchPlayerStats();
    }, [tag]);

    if (loading) return <PlayerDashboardSkeleton/>;
    if (error) return <p>Error loading player: {error}</p>;
    if (!playerStats) return <p>No player data found.</p>;

    return (

        <div className="dashboardLayout">
            <div className="playerBannerArea">
                <PlayerBanner
                    player={playerStats}
                    loggedInUser={loggedInUser}
                    isPlayerSaved={isPlayerSaved}
                    savePlayer={savePlayer}
                    removePlayer={removePlayer}
                    chartData={chartData}
                />
            </div>
            <div className="ButtonContainer">
                <div className="ButtonView">
                    <button
                        className={`StatButton ${View === "Overview" ? "active" : ""}`}
                        onClick={() => setView("Overview")}
                    >
                        Overview
                    </button>

                    <button
                        className={`StatButton ${View === "Collection" ? "active" : ""}`}
                        onClick={() => setView("Collection")}
                    >
                        Collection
                    </button>
                </div>
            </div>

            {View === "Overview" && (
                <>
                    <div className="dashboardLeft">
                        <section className="PlayerStats">
                            <PlayerStats
                                player={playerStats}
                                loggedInUser={loggedInUser}
                                isPlayerSaved={isPlayerSaved}
                                savePlayer={savePlayer}
                                removePlayer={removePlayer}
                            />
                        </section>

                        <section className="deckPanel">
                            <CurrentDeck player={playerStats}/>
                        </section>
                    </div>

                    <section className="battleLogPanel">
                        <BattleLog battlelog={playerStats?.battleLog}/>
                    </section>
                </>
            )}

            {View === "Collection" && (
                <Collection player={playerStats}/>
            )}

        </div>
    );
}

export default PlayerDashboard;
