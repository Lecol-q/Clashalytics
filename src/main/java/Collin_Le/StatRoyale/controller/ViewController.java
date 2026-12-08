package Collin_Le.StatRoyale.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ViewController {

    @GetMapping({
            "/",
            "/leaderboard",
            "/players",
            "/players/{tag}",
            "/login",
            "/register"
    })
    public String pageIndex() {
        return "forward:/index.html";
    }
}
