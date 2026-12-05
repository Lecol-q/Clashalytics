package Collin_Le.StatRoyale.model;

import Collin_Le.StatRoyale.type.ChallengeType;
import jakarta.persistence.*;

import javax.annotation.processing.Generated;
import java.time.Instant;


@Entity
@Table(name = "user_challenge")
public class UserChallenge {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private Users user;

    @Column(nullable = false)
    private String codeHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ChallengeType type;

    @Column(nullable = false)
    private boolean used = false;

    @Column(nullable = false)
    private int attempts = 0;

    @Column(nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    @Column(nullable = false)
    private Instant expiresAt;

    public UserChallenge() { }


    public Long getId() { return id; }
    public Users getUser() { return user; }
    public String codeHash() { return codeHash; }
    public ChallengeType getType() { return type; }
    public boolean getUsed() { return used; }
    public int getAttempts() { return attempts; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getExpiresAt() { return expiresAt; }
    public String getCodeHash() { return codeHash; }

    public void setId(Long id) { this.id = id; }
    public void setUser(Users user) { this.user = user; }
    public void setCodeHash(String codeHash) { this.codeHash = codeHash; }
    public void setType(ChallengeType type) { this.type = type; }
    public void setUsed(boolean used) { this.used = used; }
    public void setAttempts(int attempts) { this.attempts = attempts; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public void setExpiresAt(Instant expiresAt) { this.expiresAt = expiresAt; }
}
