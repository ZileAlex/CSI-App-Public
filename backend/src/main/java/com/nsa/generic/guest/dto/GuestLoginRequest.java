package com.nsa.generic.guest.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record GuestLoginRequest(
        @NotBlank @Size(max = 64) String login,
        @NotBlank @Size(max = 72) String password
) {
}
