package com.nsa.pocker.room.dto;

import com.nsa.pocker.catalog.CardSetDto;
import com.nsa.pocker.catalog.RoleDto;

import java.util.List;

public record RoomStateDto(
        Long id,
        String name,
        String code,
        Long creatorUserId,
        int currentRound,
        boolean revealed,
        CardSetDto cardSet,
        List<RoleDto> allowedRoles,
        List<ParticipantDto> participants
) {
}
