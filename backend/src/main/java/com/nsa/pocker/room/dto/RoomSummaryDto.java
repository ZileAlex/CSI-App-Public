package com.nsa.pocker.room.dto;

import com.nsa.pocker.catalog.RoleDto;
import com.nsa.pocker.room.Room;

import java.util.Comparator;
import java.util.List;

public record RoomSummaryDto(
        Long id,
        String name,
        int participantCount,
        boolean isMember,
        List<RoleDto> allowedRoles
) {
    public static RoomSummaryDto of(Room room, int participantCount, boolean isMember) {
        List<RoleDto> roles = room.getAllowedRoles().stream()
                .sorted(Comparator.comparing(r -> r.getSortOrder()))
                .map(RoleDto::from)
                .toList();
        return new RoomSummaryDto(room.getId(), room.getName(), participantCount, isMember, roles);
    }
}
