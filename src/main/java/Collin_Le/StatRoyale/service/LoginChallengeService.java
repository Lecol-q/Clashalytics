package Collin_Le.StatRoyale.service;

import Collin_Le.StatRoyale.model.UserChallenge;
import Collin_Le.StatRoyale.model.Users;
import Collin_Le.StatRoyale.repository.UserChallengeRepository;
import Collin_Le.StatRoyale.type.ChallengeType;
import jakarta.servlet.http.HttpSession;
import org.apache.commons.codec.digest.HmacAlgorithms;
import org.apache.commons.codec.digest.HmacUtils;
import org.springframework.beans.factory.annotation.Value;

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
    public boolean verifyLoginChallenge(HttpSession session, String submittedCode) {
        // 1. Retrieve the challenge ID from the session

        // 2. Find the challenge in the database

        // 3. Check that the challenge exists

        // 4. Check that its type is LOGIN

        // 5. Check that it hasn't expired

        // 6. Check that it hasn't already been used

        // 7. Check that the attempt limit hasn't been reached

        // 8. Hash the submitted code

        // 9. Compare the submitted hash with the stored hash

        // 10. If incorrect:
        //     - Increment attempts
        //     - Save the challenge
        //     - Return false

        // 11. If correct:
        //     - Mark challenge as used
        //     - Save the challenge
        //     - Return true
    }

    // Invalidates a pending challenge
    public void invalidateChallenge(HttpSession session) {
        // 1. Retrieve the challenge ID from the session

        // 2. Find the challenge

        // 3. Mark it as used or otherwise invalid

        // 4. Save the changes

        // 5. Remove the challenge ID from the session
    }

}
