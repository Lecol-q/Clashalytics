package Collin_Le.StatRoyale.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ViewController {

    @GetMapping({
            "/",ru
            "/leaderboard",
            "/players",
            "/players/{tag}"
    })
    public String pageIndex() {
        return "forward:/index.html";
    }
}
