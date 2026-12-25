package Collin_Le.StatRoyale.model;

import java.util.List;

public class CardCollection {
    List<Card> items;

    public CardCollection() {}

    public CardCollection(List<Card> items) {
        this.items = items;
    }

    public List<Card> getItems() {
        return items;
    }

    public void setItems(List<Card> items) {
        this.items = items;
    }
}
