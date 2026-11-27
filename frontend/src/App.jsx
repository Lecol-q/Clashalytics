
import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import "./App.css";
import TopThree from "./components/TopThree.jsx";

function App() {
    const [tag, setTag] = useState("");
    const [topThreePlayers, setTopThreePlayers] = useState([]);

    const { searchPlayerDashboard } = useOutletContext();

    const getTopThreePlayers = () => {
        const url = `${import.meta.env.VITE_API_URL}/topthree`;

        fetch(url)
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`);
                }
                return response.json();
            })
            .then((data) => {
                setTopThreePlayers(data.items);
            })
            .catch((err) => {
                console.error(`Fetch problem: ${err.message}`);
            });
    };

    useEffect(() => {
        getTopThreePlayers();
    }, []);

    return (
        <div className="landingPage">
            <main className="mainLayout landing">
                <section className="heroSection">
                    <div className="heroContent">
                        <span className="heroEyebrow">
                            YOUR CLASH ROYALE DASHBOARD
                        </span>

                        <h2>All your stats in one place!</h2>

                        <p>
                            Search your player tag to explore your
                            trophies, battles, wins, and performance.
                        </p>

                        <div className="heroSearch">
                            <input
                                type="text"
                                placeholder="#PlayerTag"
                                aria-label="Search player tag"
                                value={tag}
                                onChange={(e) => setTag(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        searchPlayerDashboard(tag);
                                    }
                                }}
                            />

                            <button onClick={() => searchPlayerDashboard(tag)}>
                                Search
                            </button>
                        </div>
                    </div>
                </section>

                <a href="#top-players" className="scrollArrow">
                    ↓
                </a>
            </main>

            <section className="topThree" id="top-players">
                <TopThree
                    topThreePlayers={topThreePlayers}
                    onPlayerClick={searchPlayerDashboard}
                />
            </section>
        </div>
    );
}

export default App;
