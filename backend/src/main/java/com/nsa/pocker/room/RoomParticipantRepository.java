package com.nsa.pocker.room;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RoomParticipantRepository extends JpaRepository<RoomParticipant, Long> {

    Optional<RoomParticipant> findByRoomIdAndUserId(Long roomId, Long userId);

    List<RoomParticipant> findAllByRoomIdOrderByJoinedAtAsc(Long roomId);

    long countByRoomIdAndConnectedTrue(Long roomId);

    List<RoomParticipant> findAllByRoomId(Long roomId);
}
