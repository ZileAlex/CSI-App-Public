package com.nsa.pocker.room.dto;

public record JoinRoomRequest(
        String password,
        Long roleId
) {
}
