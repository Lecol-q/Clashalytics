package Collin_Le.StatRoyale.controller;

import Collin_Le.StatRoyale.model.CardCollection;
import Collin_Le.StatRoyale.service.API;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CardController {
    private final API api;

    public CardController(API api) {
        this.api = api;
    }

    @CrossOrigin(origins = {"https://clashalytics.onrender.com", "http://localhost:5173/"})
    @GetMapping("/cards")
    public CardCollection getCards() {
        return api.requestCards();
    }
}
