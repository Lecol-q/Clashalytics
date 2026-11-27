import "./PlayerDashboardSkeleton.css";
import "../pages/PlayerDashboard.css"

function PlayerDashboardSkeleton() {
    return (
        <div className="dashboardLayout">
            <div className="playerBannerArea">
                <div className="skeletonBlockBannerSkeleton" />
            </div>

            <div className="dashboardLeft">
                <div className="skeletonBlockStatsSkeleton" />
                <div className="skeletonBlockDeckSkeleton" />
            </div>

            <div className="battleLogPanel">
                <div className="skeletonBlockBattleLogSkeleton" />
            </div>
        </div>
    );
}

export default PlayerDashboardSkeleton;