package com.nsa.booking.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record BookDeskRequest(
        @NotNull LocalDate date,
        @Size(max = 128) String guestName
) {
}
