import "./NavBar.css";
import {useState} from "react";
import {useNavigate} from "react-router-dom";

function Navbar({tag, setTag, searchPlayerDashboard, setIsSidebarOpen}) {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

    const navigate = useNavigate();

    return (
        <>
            <header className="toolBar">
                <button
                    className="brand"
                    onClick={() => window.location.href = "/"}
                    aria-label="Homepage"
                >
                    <svg
                        viewBox="0 0 24 24"
                        width="28"
                        height="28"
                        fill="none"
                        stroke="#f6c85f"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="m2 7 5 5 5-8 5 8 5-5-2 13H4L2 7Z"/>
                    </svg>
                    <span>Clashalytics</span>
                </button>

                <div className="navPages">
                    <button
                        className="navPageButton"
                        onClick={() => navigate("/leaderboard")}
                        aria-label="Leaderboard"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width="20"
                            height="20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M8 21h8" />
                            <path d="M12 17v4" />
                            <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
                            <path d="M7 6H4v2a4 4 0 0 0 4 4" />
                            <path d="M17 6h3v2a4 4 0 0 1-4 4" />
                        </svg>
                        <span className="navPageText">Leaderboard</span>
                    </button>

                    <button
                        className="navPageButton"
                        onClick={() => navigate("/cards")} // DO NOT FORGET TO UPDATE (Note to myself)
                        aria-label="Cards"
                        >
                        <svg
                            viewBox="0 0 24 24"
                            width="20"
                            height="20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            {/* Playing cards / rectangular layers icon */}
                            <rect x="3" y="5" width="13" height="16" rx="2" />
                            <path d="M8 3h11a2 2 0 0 1 2 2v13" />
                        </svg>
                        <span className="navPageText">Cards</span>
                    </button>
                </div>

                <nav className="navActions">
                    <div className={`searchBox ${isSearchOpen ? "expanded" : ""}`}>
                        <input
                            type="text"
                            placeholder="#PlayerTag"
                            aria-label="Player tag"
                            value={tag}
                            onChange={e => setTag(e.target.value)}
                        />

                        {/* This is the main toolbar*/}
                        <button
                            className="searchButton"
                            onClick={() => {
                                if (!isSearchOpen) {
                                    setIsSearchOpen(true);
                                } else {
                                    searchPlayerDashboard();
                                    setIsSearchOpen(false);
                                }
                            }}
                            aria-label="Search player"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                width="20"
                                height="20"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="11" cy="11" r="7"/>
                                <path d="m16 16 4 4"/>
                            </svg>
                        </button>
                    </div>
                    <button
                        className="mobileSearchButton"
                        onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
                        aria-label="Toggle search"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width="20"
                            height="20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="11" cy="11" r="7"/>
                            <path d="m16 16 4 4"/>
                        </svg>
                    </button>
                    <button
                        className="userButton"
                        onClick={() => setIsSidebarOpen(true)}
                        aria-label="Login"
                        title="Login"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width="26"
                            height="26"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="12" cy="8" r="4"/>
                            <path d="M5 21v-2a7 7 0 0 1 14 0v2"/>
                        </svg>
                    </button>
                </nav>
            </header>
            <div className={`mobileSearchDropdown ${isMobileSearchOpen ? "open" : ""}`}>
                <input
                    type="text"
                    placeholder="#PlayerTag"
                    value={tag}
                    onChange={e => setTag(e.target.value)}
                />
                <button onClick={() => {
                    searchPlayerDashboard();
                    setIsMobileSearchOpen(false);
                }}>
                    Search
                </button>
            </div>
        </>
    );
}

export default Navbar;