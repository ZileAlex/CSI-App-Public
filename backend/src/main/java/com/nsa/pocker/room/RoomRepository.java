package com.nsa.pocker.room;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface RoomRepository extends JpaRepository<Room, Long> {

    Optional<Room> findByCode(String code);

    boolean existsByCode(String code);

    List<Room> findAllByOrderByCreatedAtDesc();

    List<Room> findAllByEmptySinceNotNullAndEmptySinceBefore(Instant threshold);
}
