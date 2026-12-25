import { Routes, Route } from "react-router-dom";
import App from "./App";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Leaderboard from "./pages/Leaderboard";
import PlayerDashboard from "./pages/PlayerDashboard.jsx";
import MainLayout from "./layouts/MainLayout.jsx";
import CardsPage from "./pages/CardsPage.jsx";

function AppRouter() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<App />} />
                <Route path="/players/:tag" element={<PlayerDashboard />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/cards" element={<CardsPage />} />
            </Route>

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

        </Routes>
    );
}

export default AppRouter;