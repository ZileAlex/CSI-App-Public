package com.nsa.pocker.catalog;

public record CardValueDto(Long id, String value) {
    public static CardValueDto from(CardValue cardValue) {
        return new CardValueDto(cardValue.getId(), cardValue.getValue());
    }
}
