package Collin_Le.StatRoyale.model;

import javax.swing.*;

public class Card {
    private int id;
    private String name;
    private Integer elixirCost;
    private String rarity;
    private IconUrls iconUrls;
    private Integer evolutionLevel;
    private Integer maxEvolutionLevel;

    // Empty constructor
    public Card(){}

    public Card(int id, String name, Integer elixirCost, String rarity, IconUrls iconUrls, Integer evolutionLevel, Integer maxEvolutionLevel){
        this.id = id;
        this.name = name;
        this.elixirCost = elixirCost;
        this.rarity = rarity;
        this.iconUrls = iconUrls;
        this.evolutionLevel = evolutionLevel;
        this.maxEvolutionLevel = maxEvolutionLevel;
    }

    public void displayCardStats() {
        System.out.println("Card Name: " + name + "\nElixir Cost: " + elixirCost + "\nRarity: " + rarity);
    }

    // getters
    public Integer getId() { return id; }
    public String getName(){
        return name;
    }
    public Integer getElixirCost(){
        return elixirCost;
    }
    public String getRarity(){
        return rarity;
    }
    public IconUrls getIconUrls() { return iconUrls; }
    public Integer getEvolutionLevel() { return evolutionLevel; }
    public Integer getMaxEvolutionLevel() { return maxEvolutionLevel; }

    // setters
    public void setId(int id) { this.id = id; }
    public void setName(String name){
        this.name = name;
    }
    public void setElixirCost(int elixirCost){
        this.elixirCost = elixirCost;
    }
    public void setRarity(String rarity){
        this.rarity = rarity;
    }
    public String toString(){
        return name + " : " + elixirCost + " : " + rarity;
    }
    public void setIconUrls(IconUrls iconUrls) { this.iconUrls = iconUrls; }
    public String cardToString() {
        return iconUrls.getMedium();
    }

    public void setEvolutionLevel(Integer evolutionLevel) { this.evolutionLevel = evolutionLevel; }
    public void setMaxEvolutionLevel(Integer maxEvolutionLevel) { this.maxEvolutionLevel = maxEvolutionLevel; }
}
