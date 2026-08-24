package com.nsa.pocker.catalog;

import java.util.List;

public record CardSetDto(Long id, String name, List<CardValueDto> values) {
    public static CardSetDto from(CardSet cardSet) {
        return new CardSetDto(
                cardSet.getId(),
                cardSet.getName(),
                cardSet.getValues().stream().map(CardValueDto::from).toList()
        );
    }
}
