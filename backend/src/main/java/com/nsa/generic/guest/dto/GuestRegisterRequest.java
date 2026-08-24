package com.nsa.generic.guest.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record GuestRegisterRequest(
        @NotBlank @Size(max = 128) String displayName,
        @NotBlank @Size(min = 3, max = 64) String login,
        @NotBlank @Size(min = 5, max = 72) String password
) {
}
