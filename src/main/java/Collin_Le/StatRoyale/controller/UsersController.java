package Collin_Le.StatRoyale.controller;

import Collin_Le.StatRoyale.model.AuthRequest;
import Collin_Le.StatRoyale.model.UserResponse;
import Collin_Le.StatRoyale.model.Users;
import Collin_Le.StatRoyale.service.LoginChallengeService;
import Collin_Le.StatRoyale.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.authentication.AnonymousAuthenticationToken;

import java.security.InvalidKeyException;
import java.security.NoSuchAlgorithmException;
import java.security.Security;
import java.util.Map;

@RestController
public class UsersController {
    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final LoginChallengeService loginChallengeService;
    private final SecurityContextRepository securityContextRepository = new HttpSessionSecurityContextRepository();
    private final UserDetailsService userDetailsService;

    public record LoginVerificationRequest(String code) {}

    public UsersController(UserService userService, AuthenticationManager authenticationManager, LoginChallengeService loginChallengeService, UserDetailsService userDetailsService) {
        this.userService = userService;
        this.authenticationManager = authenticationManager;
        this.loginChallengeService = loginChallengeService;
        this.userDetailsService = userDetailsService;
    }

    @CrossOrigin(
            origins = "https://clashalytics.onrender.com",
            allowCredentials = "true"
    )
    @PostMapping("/register")
    public ResponseEntity<Void> createNewUser(@RequestBody AuthRequest authRequest) {
        if(!userService.createUser(authRequest.username(), authRequest.password())) {
            return ResponseEntity.status(409).build();
        }

        return ResponseEntity.status(201).build();
    }

    @CrossOrigin(
            origins = "https://clashalytics.onrender.com",
            allowCredentials = "true"
    )
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody AuthRequest authRequest, HttpServletRequest request, HttpServletResponse response) {

        SecurityContextHolder.clearContext();
        HttpSession oldSession = request.getSession(false);

        if(oldSession != null) {
            oldSession.invalidate();
        }

        try {
            Authentication authPassword = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(authRequest.username(), authRequest.password()));
            Users user = userService.lookUpUser(authPassword.getName());
            HttpSession newSession = request.getSession(true);

            if(user.isTwoFactorEnabled()) {
                if(user.getEmail() == null || !user.isEmailVerified()) {
                    // if not, invalidate the session and return
                    newSession.invalidate();
                    return ResponseEntity.status(403).build();
                }

                // if user emails is good, we can move on to sending the code
                loginChallengeService.createLoginChallenge(user, newSession);

                return ResponseEntity.ok(Map.of("status", "SECOND_FACTOR_REQUIRED"));
            }
            request.changeSessionId();

            SecurityContext context = SecurityContextHolder.createEmptyContext();
            context.setAuthentication(authPassword);

            SecurityContextHolder.setContext(context);
            securityContextRepository.saveContext(context, request, response);

            UserResponse userResponse = new UserResponse(user.getId(), user.getUsername());
            return ResponseEntity.ok(userResponse);

        } catch (AuthenticationException e) {
            SecurityContextHolder.clearContext();
            return ResponseEntity.status(401).build();
        } catch (Exception e) {
            SecurityContextHolder.clearContext();

            HttpSession session = request.getSession(false);
            if(session != null) {
                session.invalidate();
            }
            return ResponseEntity.internalServerError().build();
        }
    }

    @CrossOrigin(
            origins = "https://clashalytics.onrender.com",
            allowCredentials = "true"
    )
    @PostMapping("/login/verify")
    public ResponseEntity<?> verify(@RequestBody LoginVerificationRequest verificationRequest, HttpServletRequest request, HttpServletResponse response) throws NoSuchAlgorithmException, InvalidKeyException {
        HttpSession session = request.getSession(false);
        if(session == null) {
            return ResponseEntity.status(401).build();
        }

        Users user = loginChallengeService.verifyLoginChallenge(session, verificationRequest.code());

        if(user == null) {
            return ResponseEntity.status(401).build();
        }

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getUsername());
        Authentication authentication = UsernamePasswordAuthenticationToken.authenticated(userDetails, null, userDetails.getAuthorities());
        request.changeSessionId();

        SecurityContext context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(authentication);
        securityContextRepository.saveContext(context, request, response);

        UserResponse userResponse = new UserResponse(user.getId(), user.getUsername());

        return ResponseEntity.ok(userResponse);
    }


    @CrossOrigin(
            origins = "https://clashalytics.onrender.com",
            allowCredentials = "true"
    )
    @GetMapping("/me")
    public ResponseEntity<UserResponse> persistLogin() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if(authentication == null || !authentication.isAuthenticated() || authentication instanceof  AnonymousAuthenticationToken) {
            return ResponseEntity.status(401).build();
        }

        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Users user = userService.lookUpUser(username);

        return ResponseEntity.ok(new UserResponse(user.getId(), user.getUsername()));
    }
}
