package com.nsa.pocker.room;

import com.nsa.generic.auth.AuthenticatedUser;
import com.nsa.pocker.room.dto.CreateRoomRequest;
import com.nsa.pocker.room.dto.JoinRoomRequest;
import com.nsa.pocker.room.dto.RoomStateDto;
import com.nsa.pocker.room.dto.RoomSummaryDto;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rooms")
public class RoomController {

    private final RoomService roomService;

    public RoomController(RoomService roomService) {
        this.roomService = roomService;
    }

    @GetMapping
    public List<RoomSummaryDto> list(@AuthenticationPrincipal AuthenticatedUser principal) {
        return roomService.listRooms(principal.userId());
    }

    @PostMapping
    public RoomStateDto create(@AuthenticationPrincipal AuthenticatedUser principal,
                                @Valid @RequestBody CreateRoomRequest request) {
        return roomService.createRoom(principal.userId(), request);
    }

    @GetMapping("/code/{code}")
    public RoomSummaryDto lookupByCode(@AuthenticationPrincipal AuthenticatedUser principal,
                                        @PathVariable String code) {
        return roomService.lookupByCode(principal.userId(), code);
    }

    @GetMapping("/{roomId}")
    public RoomStateDto getState(@PathVariable Long roomId) {
        return roomService.getState(roomId);
    }

    @PostMapping("/{roomId}/join")
    public RoomStateDto join(@AuthenticationPrincipal AuthenticatedUser principal,
                              @PathVariable Long roomId,
                              @Valid @RequestBody JoinRoomRequest request) {
        return roomService.join(principal.userId(), roomId, request);
    }

    @PostMapping("/{roomId}/leave")
    public void leave(@AuthenticationPrincipal AuthenticatedUser principal,
                       @PathVariable Long roomId) {
        roomService.leave(principal.userId(), roomId);
    }
}
