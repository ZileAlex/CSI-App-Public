package com.nsa.pocker.room.ws;

import com.nsa.pocker.room.RoomParticipantRepository;
import com.nsa.pocker.room.RoomService;
import com.nsa.pocker.room.dto.VoteRequest;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.stereotype.Controller;

import java.security.Principal;

@Controller
public class RoomWebSocketController {

    private final RoomService roomService;
    private final RoomParticipantRepository participantRepository;
    private final RoomSessionRegistry sessionRegistry;

    public RoomWebSocketController(RoomService roomService,
                                    RoomParticipantRepository participantRepository,
                                    RoomSessionRegistry sessionRegistry) {
        this.roomService = roomService;
        this.participantRepository = participantRepository;
        this.sessionRegistry = sessionRegistry;
    }

    @MessageMapping("/rooms/{roomId}/enter")
    public void enter(Principal principal, @DestinationVariable Long roomId, SimpMessageHeaderAccessor accessor) {
        Long userId = userId(principal);
        participantRepository.findByRoomIdAndUserId(roomId, userId).ifPresent(participant ->
                sessionRegistry.register(accessor.getSessionId(), participant.getId()));
    }

    @MessageMapping("/rooms/{roomId}/vote")
    public void vote(Principal principal, @DestinationVariable Long roomId, @Payload VoteRequest request) {
        roomService.vote(userId(principal), roomId, request);
    }

    @MessageMapping("/rooms/{roomId}/reveal")
    public void reveal(Principal principal, @DestinationVariable Long roomId) {
        roomService.reveal(userId(principal), roomId);
    }

    @MessageMapping("/rooms/{roomId}/new-round")
    public void newRound(Principal principal, @DestinationVariable Long roomId) {
        roomService.newRound(userId(principal), roomId);
    }

    private Long userId(Principal principal) {
        return Long.parseLong(principal.getName());
    }
}
