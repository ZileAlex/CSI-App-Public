package com.nsa.booking.dto;

import com.nsa.booking.OfficeLayoutElement;

import java.math.BigDecimal;

public record LayoutElementDto(
        Long id,
        String type,
        BigDecimal x,
        BigDecimal y,
        BigDecimal width,
        BigDecimal height,
        String label,
        BigDecimal rotation
) {
    public static LayoutElementDto from(OfficeLayoutElement element) {
        return new LayoutElementDto(
                element.getId(),
                element.getType().name(),
                element.getX(),
                element.getY(),
                element.getWidth(),
                element.getHeight(),
                element.getLabel(),
                element.getRotation()
        );
    }
}
