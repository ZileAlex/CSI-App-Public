package com.nsa.generic.auth;

import jakarta.validation.constraints.NotBlank;

public record TelegramLoginRequest(
        @NotBlank String initData
) {
}
