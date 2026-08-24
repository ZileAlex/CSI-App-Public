package com.nsa.pocker.room;

import com.nsa.pocker.catalog.CardSet;
import com.nsa.pocker.catalog.Role;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "room")
@Getter
@Setter
@NoArgsConstructor
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String code;

    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Column(name = "creator_user_id", nullable = false)
    private Long creatorUserId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "card_set_id", nullable = false)
    private CardSet cardSet;

    @ManyToMany
    @JoinTable(
            name = "room_allowed_role",
            joinColumns = @JoinColumn(name = "room_id"),
            inverseJoinColumns = @JoinColumn(name = "role_id")
    )
    private Set<Role> allowedRoles = new HashSet<>();

    @Column(name = "current_round", nullable = false)
    private int currentRound = 1;

    @Column(nullable = false)
    private boolean revealed = false;

    @Column(name = "empty_since")
    private Instant emptySince;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt = Instant.now();
}
