package Collin_Le.StatRoyale.model;

public class IconUrls {
    String medium;
    String evolutionMedium;
    String heroMedium;

    public IconUrls() {}

    public IconUrls(String medium, String evolutionMedium, String heroMedium) {
        this.medium = medium;
        this.evolutionMedium = evolutionMedium;
        this.heroMedium = heroMedium;
    }

    public String getMedium() {
        return medium;
    }
    public void setMedium(String medium) {
        this.medium = medium;
    }

    public String getEvolutionMedium() { return evolutionMedium; }
    public void setEvolutionMedium(String evolutionMedium) { this.evolutionMedium = evolutionMedium; }

    public String getHeroMedium() { return heroMedium; }
    public void setHeroMedium(String heroMedium) { this.heroMedium = heroMedium; }
}
