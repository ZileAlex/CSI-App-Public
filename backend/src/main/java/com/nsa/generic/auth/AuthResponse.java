package com.nsa.generic.auth;

import com.nsa.generic.user.UserDto;

public record AuthResponse(
        String token,
        UserDto user
) {
}
