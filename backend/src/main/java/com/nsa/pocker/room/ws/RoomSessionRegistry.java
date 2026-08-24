package com.nsa.pocker.room.ws;

import org.springframework.stereotype.Component;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class RoomSessionRegistry {

    private final Map<String, Long> sessionToParticipant = new ConcurrentHashMap<>();

    public void register(String sessionId, Long participantId) {
        sessionToParticipant.put(sessionId, participantId);
    }

    public Long remove(String sessionId) {
        return sessionToParticipant.remove(sessionId);
    }
}
