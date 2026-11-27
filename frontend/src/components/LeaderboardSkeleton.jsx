import "./LeaderboardSkeleton.css";

function LeaderboardSkeleton() {
    return (
        <div className="dashboard">
            <div className="leaderboardSkeletonHeader">
                <div className="skeletonBlock leaderboardSkeletonTitle" />
            </div>

            <div className="leaderboardSkeletonList">
                {Array.from({ length: 10 }).map((_, index) => (
                    <div className="leaderboardSkeletonCard" key={index}>
                        <div className="skeletonBlock leaderboardSkeletonRank" />

                        <div className="skeletonBlock leaderboardSkeletonAvatar" />

                        <div className="leaderboardSkeletonInfo">
                            <div className="skeletonBlock leaderboardSkeletonName" />
                            <div className="skeletonBlock leaderboardSkeletonTag" />
                            <div className="skeletonBlock leaderboardSkeletonClan" />
                        </div>

                        <div className="skeletonBlock leaderboardSkeletonElo" />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default LeaderboardSkeleton;
