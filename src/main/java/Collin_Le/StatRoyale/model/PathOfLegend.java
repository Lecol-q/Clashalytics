package Collin_Le.StatRoyale.model;

public class PathOfLegend {
    private Integer leagueNumber;
    private Integer rank;

    public PathOfLegend() { }

    public PathOfLegend(Integer leagueNumber, Integer rank) {
        this.leagueNumber = leagueNumber;
        this.rank = rank;
    }

    public Integer getLeagueNumber() { return leagueNumber; }
    public Integer getRank() { return rank; }

    public void setLeagueNumber(Integer leagueNumber) { this.leagueNumber = leagueNumber; }
    public void setRank(Integer rank) { this.rank = rank; }
}
