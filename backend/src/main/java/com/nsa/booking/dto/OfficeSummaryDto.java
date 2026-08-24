package com.nsa.booking.dto;

import com.nsa.booking.Office;

public record OfficeSummaryDto(
        Long id,
        String name
) {
    public static OfficeSummaryDto from(Office office) {
        return new OfficeSummaryDto(office.getId(), office.getName());
    }
}
