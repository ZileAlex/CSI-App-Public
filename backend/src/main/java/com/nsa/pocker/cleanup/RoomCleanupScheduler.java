package com.nsa.pocker.cleanup;

import com.nsa.generic.config.AppProperties;
import com.nsa.pocker.room.Room;
import com.nsa.pocker.room.RoomRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Component
@Slf4j
public class RoomCleanupScheduler {

    private final RoomRepository roomRepository;
    private final AppProperties properties;

    public RoomCleanupScheduler(RoomRepository roomRepository, AppProperties properties) {
        this.roomRepository = roomRepository;
        this.properties = properties;
    }

    @Scheduled(fixedDelay = 60_000, initialDelay = 30_000)
    @Transactional
    public void cleanupEmptyRooms() {
        Instant threshold = Instant.now().minusSeconds(properties.room().emptyTtlMinutes() * 60);
        List<Room> expired = roomRepository.findAllByEmptySinceNotNullAndEmptySinceBefore(threshold);
        if (!expired.isEmpty()) {
            log.info("Deleting {} empty room(s) past TTL", expired.size());
            roomRepository.deleteAll(expired);
        }
    }
}
