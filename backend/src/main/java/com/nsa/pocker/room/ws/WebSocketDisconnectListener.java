package com.nsa.pocker.room.ws;

import com.nsa.pocker.room.RoomService;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

@Component
public class WebSocketDisconnectListener {

    private final RoomSessionRegistry sessionRegistry;
    private final RoomService roomService;

    public WebSocketDisconnectListener(RoomSessionRegistry sessionRegistry, RoomService roomService) {
        this.sessionRegistry = sessionRegistry;
        this.roomService = roomService;
    }

    @EventListener
    public void onDisconnect(SessionDisconnectEvent event) {
        Long participantId = sessionRegistry.remove(event.getSessionId());
        if (participantId != null) {
            roomService.removeOnDisconnect(participantId);
        }
    }
}
