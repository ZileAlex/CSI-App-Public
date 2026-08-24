package com.nsa.generic.user;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateProfileRequest(
        @NotBlank @Size(max = 128) String displayName,
        @Size(max = 64) String status
) {
}
