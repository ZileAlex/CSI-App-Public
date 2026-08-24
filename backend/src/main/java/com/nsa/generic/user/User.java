package com.nsa.generic.user;

import com.nsa.generic.guest.GuestAccount;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Entity
@Table(name = "app_user")
@Getter
@Setter
@NoArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "telegram_id", unique = true)
    private Long telegramId;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "guest_account_id", unique = true)
    private GuestAccount guestAccount;

    @Column(name = "display_name", nullable = false)
    private String displayName;

    @Column(name = "status")
    private String status;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt = Instant.now();

    public User(Long telegramId, String displayName) {
        this.telegramId = telegramId;
        this.displayName = displayName;
    }

    public boolean isGuest() {
        return telegramId == null;
    }
}
