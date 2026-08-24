package com.nsa.pocker.room;

import com.nsa.pocker.catalog.CardValue;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Entity
@Table(name = "vote", uniqueConstraints = @UniqueConstraint(columnNames = {"participant_id", "round_number"}))
@Getter
@Setter
@NoArgsConstructor
public class Vote {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "participant_id", nullable = false)
    private RoomParticipant participant;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "card_value_id", nullable = false)
    private CardValue cardValue;

    @Column(name = "round_number", nullable = false)
    private int roundNumber;

    @Column(name = "voted_at", nullable = false)
    private Instant votedAt = Instant.now();
}
