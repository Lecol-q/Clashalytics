
import { useState, useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import NavBar from "../components/NavBar.jsx";
import "./MainLayout.css";

function MainLayout() {
    const navigate = useNavigate();

    const [tag, setTag] = useState("");
    const [loggedInUser, setLoggedInUser] = useState(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [savedPlayers, setSavedPlayers] = useState([]);

    const location = useLocation();

    const searchPlayerDashboard = (playerTag = tag) => {
        if (!playerTag.trim()) {
            alert("Enter a valid player tag");
            return;
        }

        navigate(`/players/${encodeURIComponent(playerTag.trim())}`);
    };


    const loadSavedPlayers = () => {
        const url = `${import.meta.env.VITE_API_URL}/retrieve-saved-players`;

        fetch(url, {
            credentials: "include"
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`);
                }
                return response.json();
            })
            .then((data) => {
                setSavedPlayers(data);
            })
            .catch((err) => {
                console.error("Failed to fetch saved players:", err);
            });
    };

    const savePlayer = (playerTag) => {
        const url = `${import.meta.env.VITE_API_URL}/save-player?tag=${encodeURIComponent(playerTag)}`;

        fetch(url, {
            method: "POST",
            credentials: "include"
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`);
                }
            })
            .then(() => loadSavedPlayers())
            .catch((err) => {
                console.error("Failed to save player:", err);
            });
    };

    const removePlayer = (playerTag) => {
        const url = `${import.meta.env.VITE_API_URL}/remove-player?tag=${encodeURIComponent(playerTag)}`;

        fetch(url, {
            method: "POST",
            credentials: "include"
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`);
                }
            })
            .then(() => loadSavedPlayers())
            .catch((err) => {
                console.error("Failed to remove player:", err);
            });
    };

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/me`, {
            method: "GET",
            credentials: "include"
        })
            .then((response) => {
                if (response.status === 401) {
                    return null;
                }

                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`);
                }

                return response.json();
            })
            .then((user) => {
                setLoggedInUser(user);

                if (user != null) {
                    loadSavedPlayers();
                }
            })
            .catch((err) => {
                console.error("Failed to check login session:", err);
            });
    }, []);


    return (
        <div className="dashboard">
            <NavBar
                tag={tag}
                setTag={setTag}
                searchPlayerDashboard={searchPlayerDashboard}
                setIsSidebarOpen={setIsSidebarOpen}
            />

            {/* Move your existing sidebar JSX here */}

            <div
                className={`sidebarOverlay ${isSidebarOpen ? "open" : ""}`}
                onClick={() => setIsSidebarOpen(false)}
            />


            <aside className={`accountSidebar ${isSidebarOpen ? "open" : ""}`}>
                {loggedInUser ? (
                    <>
                        <div className="sidebarHeader">
                            <div className="accountIdentity">
                                <div className="accountAvatar">
                                    {loggedInUser?.username?.charAt(0).toUpperCase()}
                                </div>

                                <div className="accountDetails">
                                    <span className="accountLabel">SIGNED IN AS</span>
                                    <strong>{loggedInUser?.username}</strong>
                                </div>
                            </div>

                            <button
                                className="closeSidebar"
                                onClick={() => setIsSidebarOpen(false)}
                                aria-label="Close sidebar"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="savedPlayersHeader">
                            <h3>Saved Players</h3>
                            <span className="savedCount">{savedPlayers.length}</span>
                        </div>

                        <div className="savedPlayersList">
                            {savedPlayers.length === 0 ? (
                                <>
                                    <strong>Your roster is empty</strong>
                                    <p>Save a player to see them here.</p>
                                </>
                            ) : (
                                savedPlayers.map((player) => (
                                    <div className="savedPlayerCard" key={player.id}
                                         onClick={() => searchPlayerDashboard(player.savedTag)}>
                                        <strong className="savedPlayerName">
                                            {player.savedName}
                                        </strong>

                                        <span className="savedPlayerTag">
                                    {player.savedTag}
                                </span>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="sidebarBottom">
                            <button
                                className="signOutButton"
                                onClick={async () => {
                                    const response = await fetch("/logout", {
                                        method: "POST",
                                        credentials: "include"
                                    });

                                    if (response.ok) {
                                        setLoggedInUser(null);
                                        setSavedPlayers([]);
                                        setIsSidebarOpen(false);
                                        navigate("/");
                                    }
                                }}
                            >
                                <span className="signOutIcon">↪</span>
                                Sign Out
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="sidebarLoggedOut">
                        <h3>Welcome to Clashalytics!</h3>
                        <p>Log in to save and manage your players.</p>
                        <button onClick={() => navigate("/login")}>
                            Log In
                        </button>
                    </div>
                )}
            </aside>

            <Outlet
                context={{
                    loggedInUser,
                    savedPlayers,
                    isSidebarOpen,
                    setIsSidebarOpen,
                    savePlayer,
                    removePlayer,
                    searchPlayerDashboard,
                }}
            />
        </div>
    );
}

export default MainLayout;
