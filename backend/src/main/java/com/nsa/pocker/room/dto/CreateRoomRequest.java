package com.nsa.pocker.room.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.Set;

public record CreateRoomRequest(
        @NotBlank @Size(max = 64) String name,
        @NotBlank @Size(min = 5, max = 64) String password,
        @NotNull Long cardSetId,
        @NotEmpty Set<Long> allowedRoleIds,
        @NotNull Long creatorRoleId
) {
}
