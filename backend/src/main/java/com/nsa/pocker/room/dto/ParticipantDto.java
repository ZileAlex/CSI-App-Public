package com.nsa.pocker.room.dto;

public record ParticipantDto(
        Long participantId,
        Long userId,
        String displayName,
        String status,
        Long roleId,
        String roleName,
        boolean connected,
        boolean isCreator,
        VoteStatus voteStatus,
        String revealedValue,
        Double revealedWeight
) {
}
