package Collin_Le.StatRoyale.model;

import jakarta.persistence.*;

import java.util.List;

@Entity
@Table(name = "users")
public class Users {

    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;
    private String password;

    @Column(unique = true)
    private String email;

    @Column(nullable = false)
    private boolean twoFactorEnabled = false;
    private boolean emailVerificationStatus = false;
    public Users(String username, String password) {
        this.username = username;
        this.password = password;
    }

    // no args constructor
    public Users() {

    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public void setTwoFactorEnabled(boolean twoFactorEnabled) { this.twoFactorEnabled = twoFactorEnabled; }

    public void setEmail(String email) { this.email = email; }

    public void setEmailVerificationStatus(boolean emailVerificationStatus) { this.emailVerificationStatus = emailVerificationStatus; }

    public Long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public String getPassword() {
        return password;
    }

    public boolean isTwoFactorEnabled() { return twoFactorEnabled; }

    public String getEmail() { return email; }

    public boolean isEmailVerified() { return emailVerificationStatus; }

}
