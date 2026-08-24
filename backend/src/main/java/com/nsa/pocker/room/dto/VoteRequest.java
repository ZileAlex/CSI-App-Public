package com.nsa.pocker.room.dto;

import jakarta.validation.constraints.NotNull;

public record VoteRequest(
        @NotNull Long cardValueId
) {
}
