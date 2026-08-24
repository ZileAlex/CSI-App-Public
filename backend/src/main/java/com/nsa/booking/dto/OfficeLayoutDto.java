package com.nsa.booking.dto;

import java.util.List;

public record OfficeLayoutDto(
        Long id,
        String name,
        int aspectWidth,
        int aspectHeight,
        List<LayoutElementDto> elements,
        List<DeskStateDto> desks
) {
}
