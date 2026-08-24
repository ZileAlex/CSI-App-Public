package com.nsa.pocker.room;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface VoteRepository extends JpaRepository<Vote, Long> {

    Optional<Vote> findByParticipantIdAndRoundNumber(Long participantId, int roundNumber);

    @org.springframework.data.jpa.repository.Query(
            "select v from Vote v where v.participant.room.id = :roomId and v.roundNumber = :round")
    List<Vote> findAllByRoomIdAndRound(Long roomId, int round);
}
