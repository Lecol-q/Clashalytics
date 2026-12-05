package Collin_Le.StatRoyale.service;

import Collin_Le.StatRoyale.model.UserChallenge;
import Collin_Le.StatRoyale.model.Users;
import Collin_Le.StatRoyale.repository.UserChallengeRepository;
import Collin_Le.StatRoyale.type.ChallengeType;
import jakarta.servlet.http.HttpSession;
import org.apache.commons.codec.digest.HmacAlgorithms;
import org.apache.commons.codec.digest.HmacUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.InvalidKeyException;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.*;

@Service
public class LoginChallengeService {
    private final UserChallengeRepository challengeRepository;
    private final EmailService emailService;
    private final SecureRandom random;

    @Value("${app.security.hmac-secret")
    private String hmacSecret;

    public LoginChallengeService(UserChallengeRepository challengeRepository, EmailService emailService) {
        this.challengeRepository = challengeRepository;
        this.emailService = emailService;
        this.random = new SecureRandom();
    }

    public String generateCode() {
        int code = random.nextInt(1_000_000);
        return String.format("%06d", code);
    }

    private String hashCode(String code) throws NoSuchAlgorithmException, InvalidKeyException {
        SecretKeySpec secretKeySpec = new SecretKeySpec(hmacSecret.getBytes(), "HmacSHA256");

        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(secretKeySpec);

        byte[] codeBytes = code.getBytes(StandardCharsets.UTF_8);
        byte[] hashedCode = mac.doFinal(codeBytes);

        return HexFormat.of().formatHex(hashedCode);
    }


    public void createLoginChallenge(Users user, HttpSession session) throws NoSuchAlgorithmException, InvalidKeyException {
        String code  = generateCode();
        String hashedCode = hashCode(code);

        UserChallenge userChallenge = new UserChallenge();
        userChallenge.setUser(user);
        userChallenge.setType(ChallengeType.LOGIN);

        Instant expiration = Instant.now().plus(Duration.ofMinutes(5));
        userChallenge.setExpiresAt(expiration);

        userChallenge.setCodeHash(hashedCode);
        challengeRepository.save(userChallenge);

        session.setAttribute("pendingChallengeId", userChallenge.getId());

        emailService.sendVerificationCode(user.getEmail(), code);
    }

    // Checks whether the submitted code is valid
    public Users verifyLoginChallenge(HttpSession session, String submittedCode) throws NoSuchAlgorithmException, InvalidKeyException {
        UserChallenge userChallenge;
        Long challengeId = (Long) session.getAttribute("pendingChallengeId");

        if(challengeId == null) {
            return null;
        }

        Optional<UserChallenge> challenge = challengeRepository.findById(challengeId);
        if(challenge.isEmpty()) {
            return null;
        }

        userChallenge = challenge.get();

        if(userChallenge.getType() != ChallengeType.LOGIN) {
            return null;
        }

        if(!Instant.now().isBefore(userChallenge.getExpiresAt())) {
            return null;
        }

        if(userChallenge.getUsed()) {
            return null;
        }

        if(userChallenge.getAttempts() >= 5) {
            return null;
        }

        String hashSubmittedCode = hashCode(submittedCode);

        if(!Objects.equals(hashSubmittedCode, userChallenge.getCodeHash())) {
            userChallenge.setAttempts(userChallenge.getAttempts() + 1);
            challengeRepository.save(userChallenge);
            return null;
        }

        userChallenge.setUsed(true);
        challengeRepository.save(userChallenge);
        return userChallenge.getUser();
    }

    // Invalidates a pending challenge
    public void invalidateChallenge(HttpSession session) {
        UserChallenge userChallenge;

        Long challengeId = (Long) session.getAttribute("pendingChallengeId");
        if(challengeId == null) {
            return;
        }

        Optional<UserChallenge> challenge = challengeRepository.findById(challengeId);
        if(challenge.isEmpty()) {
            session.removeAttribute("pendingChallengeId");
            return;
        }
        userChallenge = challenge.get();
        userChallenge.setUsed(true);

        challengeRepository.save(userChallenge);

        session.removeAttribute("pendingChallengeId");
    }
}
