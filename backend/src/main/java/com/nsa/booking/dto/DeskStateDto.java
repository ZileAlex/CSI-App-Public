package com.nsa.booking.dto;

import java.math.BigDecimal;

public record DeskStateDto(
        Long id,
        String code,
        BigDecimal x,
        BigDecimal y,
        BigDecimal width,
        BigDecimal height,
        DeskState state,
        String occupantName,
        String occupantStatus,
        String bookedByName,
        String guestName
) {
}
