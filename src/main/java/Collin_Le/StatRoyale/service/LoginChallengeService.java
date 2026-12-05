package Collin_Le.StatRoyale.service;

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
        // Get your server-side HMAC secret
        SecretKeySpec secretKeySpec = new SecretKeySpec(hmacSecret.getBytes(), "HmacSHA256");

        // Create an HMAC-SHA256 instance
        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(secretKeySpec);

        // Hash the code using the secret
        byte[] codeBytes = code.getBytes(StandardCharsets.UTF_8);
        byte[] hashedCode = mac.doFinal(codeBytes);

        // Return the encoded hash
        return HexFormat.of().formatHex(hashedCode);
    }


    public void createLoginChallenge(Users user, HttpSession session) {
        // 1. Generate the code
        String code  = generateCode();

        // 2. Hash the code

        // 3. Create a UserChallenge entity


        // 4. Associate the user with the challenge

        // 5. Set the challenge type to LOGIN

        // 6. Set expiration time (e.g. 5 minutes)

        // 7. Save the challenge

        // 8. Store the challenge ID in the HTTP session

        // 9. Send the plaintext code through EmailService
    }

    // Checks whether the submitted code is valid
    public boolean verifyLoginChallenge(HttpSession session, String submittedCode) {
        // Your implementation
    }

    // Invalidates a pending challenge
    public void invalidateChallenge(HttpSession session) {
        // Your implementation
    }

}
